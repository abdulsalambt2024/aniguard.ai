# AniGuard web prototype security report — 18 December 2026

## Scope and change boundary
Inspected the requested branch and exact-commit GitHub Actions results before recording this report. This is documentation-only; no web application source or test code changed. No PR merge, production promotion, project/domain transfer or change, Supabase mutation, or secret access occurred.

## GitHub verification
- Repository: `abdulsalambt2024/aniguard.ai`
- Requested branch exists: `security/prototype-demo-guard`.
- Audited commit: `6efc4c644640e37534d3fc5d78f08ef8ba65e9e4`.
- Exact-commit push run: `49960689714`, completed successfully.
- Exact-commit pull_request run: `49960699440`, completed successfully.
- Both runs are web prototype checks. These results do not establish end-to-end farmer workflow acceptance.

## Cross-system security context
The connected AniGuard Supabase project `stwxthnlnldmogwzmada` remains ACTIVE_HEALTHY in Mumbai. The 18 Dec read-only audit found:
- 13 recorded live migrations; the checked-in financial ledger migration is not in live migration history.
- Leaked-password protection disabled.
- Authenticated execution of two SECURITY DEFINER functions requires owner review.
- An overlapping authenticated SELECT-policy warning on `farm_members`.
No Supabase changes were made. Preserve the service-role-only notification-delivery ledger; do not add broad client policies.

## Deployment and limitations
No new web deployment was initiated or promoted in this run. Web CI success is not production readiness or proof of authenticated farmer-flow behavior.

## Next steps
1. Continue request-guard negative tests only after reviewing source and fixtures.
2. Verify authenticated routes and synthetic-demo labelling in a disposable environment.
3. Coordinate two-account isolation testing with the main AniGuard API.
4. Do not imply image disease classification is validated.
5. Keep risk output non-diagnostic; do not prescribe medicines or antibiotics.

## Test summary
- Push CI: `49960689714`, success.
- PR CI: `49960699440`, success.
- New source tests: none; this report is documentation-only.
