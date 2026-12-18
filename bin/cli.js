#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio-to-Streamable-HTTP bridge for China Medical Care.
 *
 * Bridges newline-delimited JSON-RPC 2.0 messages on stdin/stdout to the stateless
 * read-only Streamable HTTP MCP server at https://www.chinamedical.care/mcp.
 *
 * Options:
 *   --endpoint <url>   Override remote MCP URL (or set CHINAMEDICAL_MCP_ENDPOINT)
 *   --help, -h         Print usage and exit
 *   --version, -v      Print version and exit
 */

import readline from 'node:readline'

const DEFAULT_ENDPOINT = 'https://www.chinamedical.care/mcp'
const VERSION = '1.0.0'

const argv = process.argv.slice(2)
if (argv.includes('--help') || argv.includes('-h')) {
  process.stdout.write(
    `chinamedical-mcp v${VERSION}\n\n` +
      `Zero-dependency stdio bridge to ${DEFAULT_ENDPOINT}\n\n` +
      `Usage:\n` +
      `  npx @chinamedical/mcp [--endpoint <url>]\n\n` +
      `Environment:\n` +
      `  CHINAMEDICAL_MCP_ENDPOINT   Override target Streamable HTTP MCP endpoint\n`,
  )
  process.exit(0)
}

if (argv.includes('--version') || argv.includes('-v')) {
  process.stdout.write(`${VERSION}\n`)
  process.exit(0)
}

const endpointFlagIndex = argv.indexOf('--endpoint')
const endpoint =
  (endpointFlagIndex !== -1 && argv[endpointFlagIndex + 1]) ||
  process.env.CHINAMEDICAL_MCP_ENDPOINT ||
  DEFAULT_ENDPOINT

let sessionId = null

function writeJsonRpc(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`)
}

function sendError(id, code, message, data) {
  if (id === undefined || id === null) return
  writeJsonRpc({
    jsonrpc: '2.0',
    id,
    error: {
      code,
      message,
      ...(data !== undefined ? { data } : {}),
    },
  })
}

function emitSsePayloads(sseText) {
  const events = sseText.replace(/\r\n/g, '\n').split('\n\n')
  for (const block of events) {
    if (!block.trim()) continue
    const dataLines = []
    for (const line of block.split('\n')) {
      if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).trimStart())
      }
    }
    const joined = dataLines.join('\n').trim()
    if (!joined) continue
    try {
      const parsed = JSON.parse(joined)
      writeJsonRpc(parsed)
    } catch {
      // Ignore non-JSON SSE control/keepalive events
    }
  }
}

async function forwardMessage(rawLine) {
  let rpc
  try {
    rpc = JSON.parse(rawLine)
  } catch (err) {
    process.stderr.write(`[chinamedical-mcp] Invalid JSON from stdin: ${err.message}\n`)
    return
  }

  const requestId = Object.prototype.hasOwnProperty.call(rpc, 'id') ? rpc.id : undefined
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  }
  if (sessionId) {
    headers['Mcp-Session-Id'] = sessionId
  }

  let res
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(rpc),
      signal: AbortSignal.timeout(30_000),
    })
  } catch (err) {
    sendError(requestId, -32000, `Network error calling ${endpoint}: ${err.message}`)
    return
  }

  const nextSession = res.headers.get('mcp-session-id')
  if (nextSession) sessionId = nextSession

  if (res.status === 202 || res.status === 204) {
    return
  }

  const contentType = (res.headers.get('content-type') || '').toLowerCase()
  const bodyText = await res.text()

  if (!res.ok) {
    sendError(
      requestId,
      -32000,
      `Remote MCP endpoint returned HTTP ${res.status}`,
      bodyText.slice(0, 500),
    )
    return
  }

  if (!bodyText.trim()) return

  if (contentType.includes('text/event-stream')) {
    emitSsePayloads(bodyText)
    return
  }

  try {
    const payload = JSON.parse(bodyText)
    if (Array.isArray(payload)) {
      for (const item of payload) writeJsonRpc(item)
    } else {
      writeJsonRpc(payload)
    }
  } catch (err) {
    sendError(requestId, -32603, `Malformed response from ${endpoint}: ${err.message}`)
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
})

const inflight = new Set()

rl.on('line', (line) => {
  const trimmed = line.trim()
  if (!trimmed) return
  const task = forwardMessage(trimmed).finally(() => inflight.delete(task))
  inflight.add(task)
})

rl.on('close', async () => {
  if (inflight.size > 0) {
    await Promise.allSettled([...inflight])
  }
  process.exit(0)
})
