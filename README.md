# China Medical Care MCP (`chinamedical-mcp`)

Read-only, zero-auth MCP server and stdio bridge giving AI assistants verified, source-linked access to **139 Grade 3A partner hospitals across China** (including **7 joint precision tumour wards**), **2026 4-tier public vs. VIP/international/private fee benchmarks**, **oncology dossier checklists**, **precision oncology tumour-model platforms**, and the complete 62-chapter field manual ***Treating in China***.

Operated by **China Medical Care (中国医疗关怀)** · 深圳市临研科技有限公司 (Unified Social Credit Code: `91440300MA5HFBU8XB`) · `care@chinamedical.care` · WhatsApp `+86 185 8952 6173`.

---

## 1. Quick Connect (Zero API Key)

### Remote Streamable HTTP (Recommended)

Works natively in **Claude Desktop**, **Claude Code**, **Cursor**, **Windsurf**, and **Gemini CLI**:

```json
{
  "mcpServers": {
    "chinamedical": {
      "url": "https://www.chinamedical.care/mcp"
    }
  }
}
```

Or via Claude Code CLI:

```bash
claude mcp add --transport http chinamedical https://www.chinamedical.care/mcp
```

### Stdio Bridge (No External Dependencies, Node 18+)

For clients requiring a local stdio MCP process:

```json
{
  "mcpServers": {
    "chinamedical": {
      "command": "npx",
      "args": ["-y", "@chinamedical/mcp"]
    }
  }
}
```

Run directly with Node 18+:

```bash
node bin/cli.js
```

---

## 2. Verified Website URL Matrix (Single-Hop HTTP 200)

| Resource | Canonical URL | Purpose |
| :--- | :--- | :--- |
| Home | https://www.chinamedical.care/ | Overview of cross-border coordination services & workflow |
| Precision Medicine | https://www.chinamedical.care/precision-medicine | Ex-vivo/in-vivo tumour models, MDT review & CAR-T pathways |
| Medical Tourism | https://www.chinamedical.care/health-check-tour | Screening, orthopaedics, dental, rehabilitation & travel coordination |
| TCM Wellness | https://www.chinamedical.care/tcm-wellness | Acupuncture, herbal formulas & supportive conditioning |
| Partner Hospitals (139) | https://www.chinamedical.care/hospitals | Verified directory of 139 Grade 3A hospitals (7 joint precision wards) |
| Treatment Guides Hub | https://www.chinamedical.care/guide | Patient preparation guides across EN / ZH / AR / RU |
| Official Insurance Prices 2026 | https://www.chinamedical.care/guide/china-medical-insurance-prices | NHC/NHSA/municipal Grade 3 standard fee ceilings (BJ/SH/GZ/SZ) |
| 4-Tier Hospital Costs Guide | https://www.chinamedical.care/guide/hospital-costs-china | Public standard vs. VIP, international wings & private hospitals |
| CAR-T Therapy Guide | https://www.chinamedical.care/guide/car-t-therapy-china | NMPA regulation, manufacturing schedule & inpatient workflow |
| China Medical Visa Guide | https://www.chinamedical.care/guide/china-medical-visa | S1/S2 visa requirements, invitation letters & USD 10,000 proof of funds |
| Medical Records Guide | https://www.chinamedical.care/guide/medical-records-preparation | DICOM imaging, pathology reports & FFPE slide workflow |
| PET-CT Imaging Guide | https://www.chinamedical.care/guide/pet-ct-imaging-china | Scope, radiotracer prep & hospital booking process |
| Pediatric Rare Diseases Guide | https://www.chinamedical.care/guide/pediatric-rare-diseases-china | 207 listed diseases & 419-hospital national referral network |
| Colorectal Cancer Case Records | https://www.chinamedical.care/guide/colorectal-cancer-liver-lung-metastases | De-identified Shenzhen inpatient MDT surgical records |
| *Treating in China* (Book Overview) | https://www.chinamedical.care/guide/treating-in-china-book | 62-chapter, 7-part practical guide (published on Amazon) |
| Patient Tools Hub | https://www.chinamedical.care/tools | Interactive pre-travel preparation utilities |
| Dossier Readiness Checker | https://www.chinamedical.care/tools/dossier-checklist | Pathology/DICOM/tissue readiness checklists |
| 4-Tier Medical Cost Estimator | https://www.chinamedical.care/tools/cost-estimator | Multi-currency 2026 benchmark cost comparison |
| Hospital Taxi & Triage Cards | https://www.chinamedical.care/tools/taxi-cards | Offline bilingual cards for 139+ hospitals & inpatient communication |
| Open Data & Provenance | https://www.chinamedical.care/open-data | CC-BY-4.0 datasets, primary gov.cn sources & errata SLA |
| MCP Developer Documentation | https://www.chinamedical.care/developers | Endpoint schema, client setup & rate-limit details |
| About & Fee Transparency | https://www.chinamedical.care/about | Coordination role boundaries & dual-sided fee disclosures |
| Academic Advisors | https://www.chinamedical.care/advisors | Verifiable academic advisor directory |
| Free Case Review / Contact | https://www.chinamedical.care/contact | Non-clinical intake form, WhatsApp & email |
| OpenAPI 3.1 Specification | https://www.chinamedical.care/openapi.json | Read-only REST API schema (`/api/public/*`) |
| `llms.txt` Index | https://www.chinamedical.care/llms.txt | Machine-readable AI index |
| `llms-full.txt` Corpus | https://www.chinamedical.care/llms-full.txt | Single-fetch English guide text corpus |
| MCP Server Card | https://www.chinamedical.care/.well-known/mcp.json | Unauthenticated discovery metadata |
| AI Resource Catalog | https://www.chinamedical.care/.well-known/ai-catalog.json | ARD v0.9 discovery manifest |
| Sitemap | https://www.chinamedical.care/sitemap.xml | Canonical multilingual sitemap |

---

## 3. Verified Reference Summary Tables

### 2026 China 4-Tier Medical Cost Benchmarks (CNY, Indicative Scale: 1 USD ≈ 6.7 RMB)

| Procedure | Public Standard (Gov Ceiling) | Public VIP Wing | Public International (IMC) | Private International |
| :--- | :--- | :--- | :--- | :--- |
| Whole-Body PET-CT Scan (incl. radiotracer) | RMB 5,500–10,000 | RMB 10,000–18,000 | RMB 12,000–22,000 | RMB 15,000–28,000 |
| MRI Scan (1.5T–3.0T, single region w/ contrast) | RMB 500–1,500 | RMB 900–2,500 | RMB 1,500–3,800 | RMB 2,500–6,000 |
| CT Scan (single region w/ contrast) | RMB 305–1,500 | RMB 800–2,400 | RMB 1,200–3,500 | RMB 2,000–5,000 |
| Gastroscopy / Colonoscopy (with sedation) | RMB 800–2,500 | RMB 2,000–5,000 | RMB 3,500–8,000 | RMB 6,000–15,000 |
| Senior Specialist Outpatient Consultation | RMB 50–300 | RMB 300–1,000 | RMB 800–1,800 | RMB 1,200–3,000 |
| Inpatient General Bed & Routine Care (per day) | RMB 600–2,200 | RMB 1,800–4,500 | RMB 4,000–10,000 | RMB 8,000–20,000 |
| Laparoscopic Cholecystectomy (episode) | RMB 12,000–25,000 | RMB 22,000–45,000 | RMB 35,000–75,000 | RMB 60,000–130,000 |
| Major Cancer Resection Surgery (hospitalisation) | RMB 50,000–120,000 | RMB 80,000–180,000 | RMB 120,000–280,000 | RMB 180,000–420,000 |
| Radiotherapy Course (IMRT/IGRT/SBRT, full course) | RMB 30,000–70,000 | RMB 50,000–110,000 | RMB 80,000–160,000 | RMB 120,000–260,000 |
| Systemic Chemotherapy Administration Cycle (excl. originators) | RMB 8,000–22,000 | RMB 14,000–35,000 | RMB 22,000–55,000 | RMB 35,000–85,000 |

### Precision Oncology Tumour Model Platforms

| Platform | Model Type | Key Characteristics | Applicable Scope | Pricing |
| :--- | :--- | :--- | :--- | :--- |
| **SZC mini Tumour Model** (`szc-mini`) | In-vitro | High throughput, fast model build-out, low cost per assay | Chemotherapy & targeted agents | Contact to confirm |
| **3D-Bioprinted Tumour Organoid (PDO)** (`pdo-3d`) | In-vitro | Fast build-out across all solid tumour types | Chemotherapy & targeted agents | Contact to confirm |
| **3D-Bioprinted PDX Mouse Model** (`pdx-3d`) | In-vivo | Fast in-vivo validation platform | Chemotherapy, targeted agents & immunosuppressants | Contact to confirm |
| **Humanised Immune PDX Mouse Model** (`hu-pdx`) | In-vivo | Evaluates immunotherapy & immune cell therapies | Immunotherapy, cellular immunotherapy & combinations | Contact to confirm |

> **Compliance & Pricing Disclaimer**: Figures above are indicative 2026 planning benchmarks synced from `https://www.chinamedical.care/tools/cost-estimator` — **not a clinical quotation**. China Medical Care does not diagnose, prescribe, or practise medicine. Obtain an itemised written estimate directly from the treating hospital before travel.

---

## 4. Exposed Read-Only MCP Tools (15 Tools)

- **`lookup_partner_hospitals`**: Filter 139 verified Grade 3A partner hospitals (and 7 joint precision tumour wards) by `city`, `specialty`, `has_precision_ward`, `region`, `limit`.
- **`estimate_china_4tier_medical_cost`**: Query 2026 4-tier public/VIP/IMC/private fee benchmarks by `procedure`, `category`, `city`.
- **`get_oncology_dossier_checklist`**: Fetch preparation checklists for `precision_oncology`, `mdt` (`mdt_second_opinion`), `cart` (`cart_therapy`), `medical_tourism`.
- **`get_precision_oncology_platforms`**: Inspect the 4 ex-vivo / in-vivo precision tumour model platforms.
- **`list_guide_sections`**: Full table of contents of *"Treating in China"* (7 parts, 62 chapters, 283 sections).
- **`get_guide_section`**: Full section or chapter text with citations and review dates (`section_id`).
- **`search_guide`**: Multilingual semantic search across *"Treating in China"* (`query`, `top_k`, `exclude_volatile`).
- **`search_hospitals`**: Category-level hospital typology & city medical profiles (`city`, `hospital_type`, `need`).
- **`get_hospital_detail`**: Detailed city medical profile or hospital category guidance.
- **`estimate_cost`**: Broad episode budget templates & 7 core cost lines from *"Treating in China"*.
- **`search_services`**: Interpreter, translation, carer, accommodation, and ambulance logistics ranges.
- **`check_visa_requirement`**: S1 / S2 / L / visa-free rules, hospital invitation letter & USD 10,000 proof of funds (`duration_days`, `companions`, `has_invitation`).
- **`check_medication_rules`**: Personal medication customs carrying guidance & declaration thresholds.
- **`plan_medical_visit`**: Structured pre-visit timeline, risk warnings & checklist synthesizer.
- **`get_content_freshness`**: Last verification timestamp and review status across every module.

Per-IP rate limit on `/mcp`: `120 requests/min`, `5,000 requests/day` (unauthenticated, stateless, zero PII stored).

---

## 5. Open Datasets & Regulatory Bibliography (CC-BY-4.0)

- Open Data Hub & Errata Policy: https://www.chinamedical.care/open-data
- Dataset Repository (`CC-BY-4.0`): `https://github.com/ChinaMedicalCare/china-medical-benchmarks-2026`
- Zenodo DOI: [10.5281/zenodo.25366919](https://doi.org/10.5281/zenodo.25366919)
- Figshare DOI: [10.6084/m9.figshare.35384425](https://doi.org/10.6084/m9.figshare.35384425)
- Hugging Face Dataset: [ChinaMedicalCare/china-medical-benchmarks-2026](https://huggingface.co/datasets/ChinaMedicalCare/china-medical-benchmarks-2026)
- Zotero Public Regulatory Group: [ChinaMedicalCare Public Bibliography (#6803720)](https://www.zotero.org/groups/6803720/chinamedicalcare)
- Glama MCP Listing: [ChinaMedicalCare/chinamedical-mcp](https://glama.ai/mcp/servers/ChinaMedicalCare/chinamedical-mcp)
- Official MCP Registry: [care.chinamedical/mcp v1.0.0](https://registry.modelcontextprotocol.io/v0.1/servers/care.chinamedical%2Fmcp/versions/latest)

## License

Code in this bridge repository is released under the **MIT License** ([LICENSE](./LICENSE)). Referenced datasets are published under **CC-BY-4.0**.
