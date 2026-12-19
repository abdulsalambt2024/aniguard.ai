# AniGuard Web Prototype Security Progress — 6 December 2026

**Audit time:** 6 December 2026, 08:16 IST  
**Repository:** abdulsalambt2024/aniguard.ai  
**Branch:** security/prototype-demo-guard  
**Audited head:** cb6bf703944f6b97b1fe59afd1ceb0bb47f50a7e  
**PR #1:** open, draft and unmerged.

## Repository and CI audit

The branch head was confirmed from GitHub commit history and PR metadata before this progress record was written. No web application source was changed in this run.

Latest exact-head CI:
- Run 47468760629 — success; build-and-lint job completed dependency installation, assistant request-guard tests, TypeScript check of the Vercel assistant route, targeted ESLint and Vite production build.
- Duplicate push run 47468755628 — success.

## Security controls and limitations

- Strict Bearer-token parsing and malformed/duplicate Authorization rejection.
- Supabase Auth JWT verification before server-side Gemini invocation.
- Gemini key remains server-side.
- Per-instance rate limiting is bounded but not a durable shared production limiter.
- Fixed-label error logging avoids serializing provider exception details.
- Demo/admin UI is not authorization; trusted server-side RBAC is still required.
- Sample/local-data banner remains; do not enter real farmer or animal-health records.
- Separate web app is not fully integrated with the farmer API/database.
- Server AI route requires server-only GEMINI_API_KEY, SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY configuration before it can respond.

## Vercel linkage blocker

The existing aniguard.ai Vercel project is associated with a different GitHub repository/account context. No project linkage, production deployment or domain was changed. Owner approval is required before creating/changing linkage.

## Remaining work

1. Obtain owner approval before any new or changed Vercel project linkage.
2. Authenticated preview-session testing requires approved server-only Supabase and Gemini configuration.
3. Replace per-instance rate limiting with a durable shared limiter before production.
4. Implement and verify trusted server-side RBAC before enabling admin operations.
5. Integrate farmer APIs only through a separately reviewed authenticated contract; retain synthetic labels until acceptance.
6. Image disease classification remains disabled and unvalidated.

No PR merge, production deployment, project transfer, domain change, live Supabase migration/RLS change, or secret exposure occurred.
