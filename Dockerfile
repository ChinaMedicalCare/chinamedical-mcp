FROM node:20-alpine

WORKDIR /app

COPY package.json LICENSE ./
COPY bin/cli.js /app/bin/cli.js

ENV CHINAMEDICAL_MCP_ENDPOINT=https://www.chinamedical.care/mcp

ENTRYPOINT ["node", "/app/bin/cli.js"]
