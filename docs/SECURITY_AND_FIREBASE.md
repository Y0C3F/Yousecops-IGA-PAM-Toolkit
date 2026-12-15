# Security Architecture, Firebase Blueprint & Known Limitations

## 1. Multi-Tenant Data Model & RBAC
Production Firestore rules are provided in `firebase/firestore.rules` with tenant isolation keyed by `orgId` and composite membership documents (`memberships/{uid}_{orgId}`).

Supported roles:
- `super_admin` (custom claim)
- `org_admin`
- `project_manager`
- `consultant`
- `auditor` (strict read-only; write operations denied by rules and UI)

`activity_logs` are append-only (`allow update, delete: if false`) to preserve audit trail integrity.

## 2. Storage Security
`firebase/storage.rules` restricts evidence uploads to authenticated users, caps file size at `15 MB`, and enforces an allowlist of content types (`image/*`, `application/pdf`, `text/csv`, `.xlsx`).

## 3. Spreadsheet Formula Injection Protection
`ToolkitEngine.sanitizeCell()` prefixes any cell value beginning with `=`, `+`, `-`, or `@` with a single quote (`'`) before exporting CSV or XLSX files.

## 4. Known Client-Side Mode Limitations
- The standalone zero-build distribution persists workspace state locally in browser **IndexedDB** (`YousecopsIGAPAMToolkitDB`) so consultants can run it offline with zero external data leakage.
- When running in local-only mode without a Firebase project configured, the RBAC role switcher in **Settings & RBAC** operates as a local simulation. Deploying with `firebase deploy` and wiring Firebase Auth enforces server-side RBAC via `firestore.rules`.
