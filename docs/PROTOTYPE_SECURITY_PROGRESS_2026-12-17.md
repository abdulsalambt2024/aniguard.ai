# AniGuard web prototype security report — 17 December 2026

## Scope and safety
Inspected branch `security/prototype-demo-guard` and its latest available PR CI before updating this report. No web application source code was changed in this run. No PR was merged, no production deployment was promoted, no project/domain transfer or change occurred, and no secrets were accessed or disclosed.

## GitHub verification
- Repository: `abdulsalambt2024/aniguard.ai`
- Branch: `security/prototype-demo-guard` (confirmed present).
- Audited commit: `4b16323405c275e1450d4422fae1c3d39e29b704`.
- Latest PR workflow run: `49710180455`, completed successfully.
- This is CI evidence for the audited commit, not a new application-code test run.

## Cross-system security context
The connected AniGuard Supabase project remains separate from this web prototype:
- Live project `stwxthnlnldmogwzmada` has 22 public tables with RLS enabled.
- Security advisor reports leaked-password protection disabled and two authenticated-callable SECURITY DEFINER functions requiring owner review.
- Performance advisor reports a farm_members overlapping SELECT-policy warning and 25 unindexed foreign keys.
- The notification delivery ledger is documented service-role-only and has no client policies; do not expose it to clients.
No Supabase changes were made.

## Deployment and limitations
No new web deployment was initiated or promoted in this run. The web PR CI success does not establish production readiness or end-to-end farmer workflow acceptance.

## Next steps
1. Keep the request guard tests in CI and add negative cases only after inspecting the current source and test fixtures.
2. Verify authenticated routes and synthetic-demo labelling in a disposable test environment.
3. Do not imply image disease classification is validated.
4. Keep risk output non-diagnostic and do not prescribe medicines or antibiotics.
