# AniGuard Web Prototype Security Progress — 7 December 2026

**Audit time:** 7 December 2026, 08:49 IST  
**Repository:** abdulsalambt2024/aniguard.ai  
**Branch:** security/prototype-demo-guard  
**Latest documented branch head:** cb6bf703944f6b97b1fe59afd1ceb0bb47f50a7e  
**PR #1:** remains open, draft and unmerged.

## Repository and CI evidence

- The 6 December progress record identifies cb6bf703944f6b97b1fe59afd1ceb0bb47f50a7e as the audited web branch head.
- Exact-head push workflow run 47468755628 completed successfully.
- A later run 47599977048 also completed successfully, but this audit does not attribute it to the current branch head without matching commit metadata.
- Verified checks on the exact-head run: request-guard tests, TypeScript, targeted ESLint and Vite production build.
- No web application source code changed in this audit.

## Vercel linkage and deployment audit

The primary Vercel account's `aniguard.ai` project is still connected to `beinghayat/aniguard.ai`, not the requested `abdulsalambt2024/aniguard.ai` security branch. The recorded deployment is production-targeted and sourced from that other repository's main branch. It was not modified. Owner approval is required before any project linkage or transfer.

The current web branch has no newly verified deployment in this audit. Do not treat the unrelated production deployment as a preview of this branch.

## Security controls and limitations

- Strict Bearer-token parsing and malformed/duplicate Authorization rejection.
- Supabase Auth JWT verification before server-side Gemini invocation.
- Gemini key remains server-side.
- Per-instance rate limiting is bounded but not a durable shared production limiter.
- Fixed-label error logging avoids serializing provider exception details.
- Demo/admin UI is not authorization; trusted server-side RBAC remains required.
- Sample/local-data banner remains; do not enter real farmer or animal-health records.
- Separate web app is not fully integrated with the farmer API/database.
- Authenticated AI route requires server-only Gemini and Supabase configuration.

## Blockers

1. Owner approval before new/changed Vercel linkage.
2. Approved server-only credentials and authenticated preview-session test.
3. Durable shared rate limiting before production.
4. Trusted server-side RBAC before admin operations.
5. Separately reviewed farmer API integration contract.
6. Disease-image classification remains disabled and unvalidated.

No PR merge, production deployment, project transfer, domain change, live Supabase migration/RLS change, or secret exposure occurred. This progress record is documentation-only.
