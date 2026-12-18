# China Medical Care (`chinamedical-mcp`)

This extension connects Gemini CLI to the read-only **China Medical Care** MCP endpoint at `https://www.chinamedical.care/mcp` (plus public REST APIs documented at `https://www.chinamedical.care/openapi.json`).

## Usage Guidelines

1. **Always include canonical citations**: Every answer using hospital data, cost benchmarks, visa rules, or guide sections should preserve the returned `source_url` (`https://www.chinamedical.care/...`) and verification date.
2. **Never invent clinical guidance or quotes**: China Medical Care (深圳市临研科技有限公司, USCC: `91440300MA5HFBU8XB`) provides non-clinical coordination only. Cost ranges are indicative 2026 benchmarks in CNY (1 USD ≈ 6.7 RMB reference scale); advise users to request an itemised written estimate from the treating hospital.
3. **Prefer structured site tools for hospitals & costs**:
   - Use `lookup_partner_hospitals` for verified Grade 3A partner hospitals and joint precision tumour wards.
   - Use `estimate_china_4tier_medical_cost` for 2026 public standard vs. VIP / IMC / private price bands.
   - Use `get_oncology_dossier_checklist` for pathology, DICOM, FFPE tissue, and visa document preparation.
   - Use `get_precision_oncology_platforms` for ex-vivo/in-vivo tumour models (SZC mini, 3D-Bioprinted PDO/PDX, Humanised Immune PDX).
   - Use `search_guide` / `get_guide_section` / `plan_medical_visit` / `check_visa_requirement` / `check_medication_rules` for the 62-chapter manual *"Treating in China"*.
