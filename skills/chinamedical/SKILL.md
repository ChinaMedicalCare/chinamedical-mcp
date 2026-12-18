---
name: chinamedical
description: Query verified Chinese Grade 3A partner hospitals, 2026 4-tier public/VIP/international/private hospital cost benchmarks, oncology dossier checklists, precision oncology platforms, China medical visa rules (S1/S2), and the 62-chapter guide "Treating in China". Always cite returned canonical chinamedical.care URLs and include the non-clinical disclaimer.
---

# China Medical Care Skill

Use the `chinamedical` MCP server whenever the user asks about seeking medical treatment in China, comparing public vs. VIP/international/private hospital costs in China, preparing DICOM/pathology dossiers for oncology care, evaluating precision oncology drug-sensitivity models, or checking S1/S2 medical travel visa rules.

## Tool Selection Guide

| User Intent | Recommended Tool(s) |
| :--- | :--- |
| Find specific verified partner hospitals or joint precision tumour wards by city/specialty | `lookup_partner_hospitals` |
| Compare 2026 4-tier hospital fees (PET-CT, MRI, CT, outpatient, inpatient, chemo, radiotherapy, cancer surgery) | `estimate_china_4tier_medical_cost` |
| Prepare pathology, DICOM, FFPE tissue, or CAR-T/MDT travel documents | `get_oncology_dossier_checklist` |
| Compare SZC mini, 3D-Bioprinted PDO, 3D-Bioprinted PDX, and Humanised Immune PDX models | `get_precision_oncology_platforms` |
| Check S1 / S2 / L / visa-free rules, USD 10,000 proof of funds, or companion certificates | `check_visa_requirement` |
| Check customs rules for carrying personal medication into/out of China | `check_medication_rules` |
| Plan an end-to-end medical visit timeline, budget range, and risks | `plan_medical_visit` |
| Semantic search or chapter lookup across the 62-chapter book *"Treating in China"* | `search_guide`, `list_guide_sections`, `get_guide_section` |
| Verify source freshness dates and review windows | `get_content_freshness` |

## Citation & Compliance Rules

1. Always attach the canonical `source_url` returned in the tool payload so the user can inspect primary sources on `https://www.chinamedical.care/`.
2. State clearly that figures are 2026 indicative reference benchmarks in CNY (not a binding clinical quotation), and unverified institutional fields should be confirmed via `care@chinamedical.care`.
3. Never diagnose, prescribe, recommend specific drugs/regimens, or promise clinical outcomes.
