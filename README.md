# Yousecops-IGA-PAM-Toolkit

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Bilingual: FR / EN](https://img.shields.io/badge/Language-FR%20%7C%20EN-2563eb.svg)
![Zero-Build](https://img.shields.io/badge/Stack-React%2018%20%2B%20IndexedDB-10b981.svg)

**Bilingual (FR / EN) IGA & PAM Consultant Workspace** — A clean, zero-fake-data, 100% browser-based toolkit for IAM/IGA/PAM consultants to run scoping workshops, estimate integration effort, build RACI & deployment waves, validate Go-Live readiness, and compare IGA/PAM vendors.

- **Live App (GitHub Pages):** `https://y0c3f.github.io/Yousecops-IGA-PAM-Toolkit/`
- **Operating Procedure:** [MODE_OPERATOIRE.md](MODE_OPERATOIRE.md)
- **Firebase & Security Blueprint:** [docs/SECURITY_AND_FIREBASE.md](docs/SECURITY_AND_FIREBASE.md)

---

## Screenshots

| Executive Dashboard (FR/EN) | Multi-Client Scoping & Reports | Docs & ModOp |
| :---: | :---: | :---: |
| ![Dashboard](docs/screenshots/dashboard.png) | ![Clients & Reports](docs/screenshots/scoping-clients.png) | ![Docs & ModOp](docs/screenshots/docs-modop.png) |

---

## Core Consultant Tools

1. **Dashboard** — Real-time KPIs (Scoping %, Applications, Estimated Effort, Go-Live Readiness %), per-tool progress bars, and readiness donut chart. Starts completely clean with zero fake/demo data.
2. **Scoping Questionnaire Generator (53 Questions / 6 Sections)** — Covers *Scope & Governance*, *Identity Sources & Directory*, *Applications & Volumetry (incl. NHI & Shadow IT)*, *IGA (Birthright, SoD, Firefighter)*, *PAM (EPM, Remote Vendor PAM, Break-Glass)*, and *Infrastructure & Security (HSM/BYOK, Immutable Backups)*. Includes **Multi-Client Save/Edit**, **Statistics**, **PDF & XLSX Reports (per client or all clients)**, and **Delete/Reset**.
3. **Integration Effort Estimator** — Transparent formula (`Base Connector × Complexity × Environments`), 10 connector types, CSV/XLSX bulk import, Best/Most-Likely/Worst-Case scenarios, and configurable daily rate & contingency.
4. **RACI Matrix & Wave Deployment Planner** — Interactive RACI (`R/A/C/I` click cycling + automatic `1 A` & `≥1 R` governance validation) + pastel Kanban columns for Deployment Waves 1–3.
5. **Component Testing & Go-Live Checklist** — Grouped by component with strict **Go-Live Blocked** enforcement until all mandatory gates pass and zero items are blocked.
6. **IGA / PAM Vendor Comparator** — 6 IGA + 7 PAM solutions, customizable weights (`1–5`), `0–5` scoring with strict provenance (`Unknown` never penalizes a vendor).
7. **Docs & ModOp** — Built-in bilingual consultant guide, 10-connector reference table, and 1-click CSV import template download.

---

## Quick Start (Zero-Build)

```bash
python -m http.server 8776 --bind 127.0.0.1
```
Open `http://127.0.0.1:8776/` in any modern browser.

## Automated Tests

```bash
node tests/engine.test.js
```

## Security & Data Hygiene
- **100% Client-Side Privacy:** All project and client data stays in your browser (`IndexedDB`: `YousecopsIGAPAMToolkitDB_v2`).
- **Formula-Injection Protection:** CSV/XLSX exports neutralize cells starting with `=`, `+`, `-`, or `@`.
- **Production Firebase Blueprint:** Multi-tenant `firestore.rules` & `storage.rules` are included under `firebase/`.
