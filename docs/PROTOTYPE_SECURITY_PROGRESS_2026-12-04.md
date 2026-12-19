# AniGuard Web Prototype Security Progress — 4 December 2026

**Audit time:** 4 December 2026, 08:21 IST  
**Repository:** abdulsalambt2024/aniguard.ai  
**Branch:** security/prototype-demo-guard  
**Audited head:** `12e265e9e387bbe1fdf5a1e794556d8a4101f073`  
**PR #1:** open, draft, unmerged.

## Latest CI verification

Two latest workflow runs for this exact branch head both completed successfully:
- Push run [47026992594](https://github.com/abdulsalambt2024/aniguard.ai/actions/runs/47026992594) — all steps passed.
- Pull-request run [47027001140](https://github.com/abdulsalambt2024/aniguard.ai/actions/runs/47027001140) — all steps passed.

Verified steps: assistant request-guard tests, TypeScript check for the Vercel assistant route, targeted ESLint, and Vite production build.

## Security controls retained

- Strict Bearer-token parsing and rejection of malformed/duplicate Authorization headers.
- Supabase Auth JWT verification before server-side Gemini invocation.
- Gemini key remains server-only.
- Per-instance rate limiter is bounded but not a globally shared production limiter.
- Fixed-label error logging avoids serializing provider exception details.
- Demo/admin UI is not trusted authorization; server-side RBAC is still required.
- Sample/local-data banner remains; do not enter real farmer or animal-health records.

## Vercel linkage finding

The primary Vercel account's linked-project inventory still shows project `aniguard.ai` connected to `beinghayat/aniguard.ai`, not this repository `abdulsalambt2024/aniguard.ai`. No approved project linkage exists for this branch. The existing project and its production deployment were left untouched. No project creation, transfer, relink, repoint, domain change, or production deployment occurred.

## Blockers and next actions

1. Owner approval is required before creating or changing a Vercel project/repository linkage.
2. Authenticated preview-session testing needs approved server-only Supabase and Gemini configuration.
3. Replace per-instance rate limiting with a durable shared limiter before production.
4. Implement trusted server-side RBAC before enabling admin operations.
5. Integrate with farmer APIs only through a separately reviewed authenticated contract, keeping synthetic labels until tested.

No PR merge, production deployment, project transfer, domain change, live Supabase migration/RLS change, or secret exposure occurred.
