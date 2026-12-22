# AniGuard web prototype security report — 20 December 2026

## Scope and change boundary
Inspected the requested branch context, exact-commit GitHub Actions and Supabase/Vercel context before writing this documentation-only report. No web source/test code changed, no PR merged, no deployment promoted, no database mutation made, and no secrets accessed.

## GitHub verification
- Repository: `abdulsalambt2024/aniguard.ai`
- Branch: `security/prototype-demo-guard`
- Latest branch commit evidenced by the 19 Dec report: `e58419be6006b6c45be409642dbee2439a10a374`.
- Exact-head PR workflow `50436380365`: completed successfully.
- Exact-head push workflow `50436374839`: completed successfully.
- Combined commit-status endpoint returned no additional contexts.

## Cross-system security context
Connected Supabase project `stwxthnlnldmogwzmada` is ACTIVE_HEALTHY in Mumbai (PostgreSQL 17.11). Read-only inspection on 20 Dec found 22 public tables with RLS enabled and 13 recorded migrations. The checked-in financial-ledger migration is still absent from live migration history; `farm_financial_entries` and `user_roles` remain absent from the live table inventory. No database changes were made.

## Vercel context
The API preview `dpl_BtLaXk1nrc8VYqTc2GDmSfCh13gA` is READY for main-repository source commit `11a0e1fc44333f49d3190e444242d00be4592949`. A separate Vercel status context named `Vercel – ani-guard-2-0` is failed while `Vercel – aniguard-2-0-api` is successful. No web deployment was initiated or promoted.

## Next steps
1. Keep request-guard negative tests and authenticated-route tests in CI.
2. Validate demo-data labelling in a disposable environment.
3. Coordinate two-account isolation acceptance with the main API.
4. Preserve the service-role-only notification delivery boundary.
5. Do not imply animal-image disease classification is validated.
6. Keep risk results non-diagnostic; do not prescribe medicines or antibiotics.

## Test summary
- Exact-head PR workflow: `50436380365`, success.
- Exact-head push workflow: `50436374839`, success.
- Combined status contexts: none returned.
- New source tests: none; documentation-only update.
- Live Supabase: read-only audit; no migrations/RLS changes.
