# AniGuard web prototype security report — 19 December 2026

## Scope and change boundary
Inspected the requested branch head and exact-commit CI before writing this documentation-only report. No web source/test code changed, no PR merged, no deployment promoted, no Supabase mutation made, and no secrets accessed.

## GitHub verification
- Repository: `abdulsalambt2024/aniguard.ai`
- Branch: `security/prototype-demo-guard`
- Head: `2a60247e0728daac4bffba1ed13383bbf329c0ac`.
- Branch protection is disabled; no settings were changed.
- Exact-head PR workflow `50215894632` completed successfully.
- Combined commit-status endpoint returned no status contexts; report the workflow result only.

## Cross-system security context
The connected Supabase project `stwxthnlnldmogwzmada` is ACTIVE_HEALTHY in Mumbai. Read-only inspection on 19 Dec found 22 public tables with RLS enabled and 13 recorded migrations. The financial-ledger migration is absent from live migration history; `farm_financial_entries` and `user_roles` are absent from the live table inventory. No database changes were made.

## Vercel context
The main API preview deployment `dpl_6JWz8qKJ3di6E5CpCuMvvuMvr7be` is READY for source commit `a0dc090d0113bd158a4d7322b99d7bdd277769f6`. A separate Vercel status context named `Vercel – ani-guard-2-0` is failed while `Vercel – aniguard-2-0-api` is successful. No web deployment was initiated or promoted in this run.

## Next steps
1. Keep request-guard negative tests and authenticated-route tests in CI.
2. Validate demo-data labelling in a disposable environment.
3. Coordinate two-account isolation acceptance with the main API.
4. Do not imply animal-image disease classification is validated.
5. Keep risk results non-diagnostic; do not prescribe medicines or antibiotics.

## Test summary
- Exact-head PR workflow: `50215894632`, success.
- Combined status contexts: none returned.
- New source tests: none; documentation-only commit.
- Live Supabase: read-only audit; no migrations/RLS changes.
