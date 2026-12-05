# AniGuard Web Prototype Security Progress — 1 December 2026

**Repository:** `abdulsalambt2024/aniguard.ai`  
**Branch:** `security/prototype-demo-guard`  
**Pull request:** [#1 — Prototype security hardening](https://github.com/abdulsalambt2024/aniguard.ai/pull/1)  
**PR state:** Open, draft, unmerged.  
**Audited branch head:** `31c4062b21ca9dd3f1fc083d5db94282f682a1ae`

## Latest security implementation

Latest code security commit:
- `e57a765e51612a59160e7845a5a0de65c62592d9` — include the safe error logger in targeted ESLint checks.

The current web prototype security controls include:
- Strict Bearer-token parsing, including duplicate/malformed Authorization header rejection.
- Supabase Auth JWT verification before the server-side Gemini call.
- Server-only Gemini key; no browser-exposed `VITE_*` Gemini key.
- Bounded per-instance rate limiter: 15 requests per 60-second window and at most 10,000 tracked users per serverless instance. This is not a globally distributed limiter.
- Fixed-label assistant failure logging; provider exception details are not serialized into application logs.
- Demo/admin UI is not an authorization authority; trusted server-side RBAC is not yet available.
- Image disease classification and live voice/video capabilities remain disabled or unavailable.

## Verification

GitHub Actions [run 46342716075](https://github.com/abdulsalambt2024/aniguard.ai/actions/runs/46342716075) completed successfully on the audited branch head:
- Assistant request guard tests: 14 passed (8 Bearer parser, 5 rate limiter, 1 safe error logging).
- TypeScript check for the Vercel assistant route: passed.
- Targeted ESLint: passed.
- Vite production build: passed.

## Deployment and integration

A read-only Vercel project lookup under the selected primary account, filtered to `abdulsalambt2024/aniguard.ai`, returned zero linked projects. The similarly named existing project is associated with a different GitHub repository. No project was created, transferred, relinked or repointed.

The web prototype remains separate from the AniGuard 2.0 farmer API/database. Real preview sessions and Gemini provider-failure behavior are not verified because the correct project linkage and approved server-only environment configuration are not in place.

## Next gates

1. Obtain owner approval for the intended Vercel project/repository linkage before creating or changing any project.
2. Configure server-only Supabase and Gemini environment variables through approved Vercel settings, then test authenticated preview sessions.
3. Replace per-instance rate limiting with a shared durable store before production.
4. Integrate the web UI with the main farmer API while clearly labelling synthetic demo data and keeping it separate from real farmer records.
5. Implement trusted server-side RBAC before enabling admin operations.

No PR merge, production deployment, project transfer, domain change, live Supabase migration/RLS change or secret exposure occurred in this update.


## Latest verification on 1 December documentation head

The 1 December progress-log commit is `e6ae3370d109317282953f1a91feccf0525f128f`. Both workflow runs triggered for that branch head completed successfully:
- [Run 46564465063](https://github.com/abdulsalambt2024/aniguard.ai/actions/runs/46564465063): 14 tests passed, 0 failed; TypeScript, targeted ESLint and Vite production build passed.
- [Run 46564458466](https://github.com/abdulsalambt2024/aniguard.ai/actions/runs/46564458466): 14 tests passed, 0 failed; TypeScript, targeted ESLint and Vite production build passed.

The UI currently displays the explicit banner: “PROTOTYPE DEMO — sample/local data only. This web UI is not yet connected to live farmer records. Do not enter real personal or animal-health data.” Sample marketplace listings are also marked “Demo listing”. This is the current synthetic-data boundary for the separate web prototype.


## Demonstration safety re-check — 1 December follow-up

Re-audited the separate web prototype while preparing the farmer MVP demo:
- The prototype UI still displays the explicit banner: **PROTOTYPE DEMO — sample/local data only. This web UI is not yet connected to live farmer records. Do not enter real personal or animal-health data.**
- The latest recorded workflow run `46564465063` completed successfully with 14 assistant request guard tests, TypeScript, targeted ESLint, and Vite production build.
- No web code change was needed in this follow-up.
- No Vercel project is linked to `abdulsalambt2024/aniguard.ai` in the selected primary account; project creation/relinking remains an owner approval item.
- This web prototype is not part of the authenticated farmer end-to-end acceptance path.

The web UI must remain clearly identified as synthetic/local demo content until a separately approved, authenticated integration is completed. No project transfer, relink, domain change, production deployment, or secret configuration was performed.
