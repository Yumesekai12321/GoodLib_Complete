# GoodLib

Read `initial (1).md`, `README.md`, and `docs/sprint-1-report.md` through
`docs/sprint-4-report.md` before changes. The completed baseline covers
Sprint 1–4. Source code, identifiers, and commits use English; UI and handoff
documentation use Vietnamese.

- Preserve Express/EJS/SQLite, Node 24 ESM, `better-sqlite3`, and Zod.
- Never accept `available_quantity` from form data. Keep it equal to total
  minus open loans atomically and record circulation events in the same
  transaction.
- Archive instead of deleting. Book and copy codes stay unique including
  archived rows.
- Normalize Vietnamese search with NFC and lowercase in application code.
- Keep services transactional, SQL in repositories, and templates escaped.
- Use isolated databases for tests. Never reset a real database.
- Run lint, format check, integration, smoke, acceptance, and browser tests.
  Report actual evidence.
- Preserve existing commit authorship. Do not impersonate contributors or create
  commits with other people's identities.
- Do not push, merge, or deploy without authorization.

For each task report files, behavior/contract, checks/results, and remaining
issues.

Sprint 1–4 implementation and verification evidence are recorded in the sprint
reports. Confirm CI and reviewer approval before declaring a release complete.
