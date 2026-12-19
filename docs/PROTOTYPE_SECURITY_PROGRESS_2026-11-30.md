# AniGuard Web Prototype Security Progress — 30 November 2026

**Audit time:** 30 November 2026, 08:08 IST  
**Repository:** `abdulsalambt2024/aniguard.ai`  
**Branch:** `security/prototype-demo-guard`  
**Pull request:** [#1 — Prototype security hardening](https://github.com/abdulsalambt2024/aniguard.ai/pull/1)  
**PR state:** Open, draft, unmerged.

## New security improvement — safe server error logging

The assistant API previously logged `error.message` from provider/authentication exceptions. Provider exceptions can include request metadata or user-controlled details. The route now logs a fixed failure label only; the client still receives a generic 502 response.

Commits on this branch:
- `27d69daf40c113afb03117e42acad67104704703` — add fixed-label assistant failure logger.
- `5de6409379127c8bd22f2df7c52deb4497702b58` — add TypeScript declaration.
- `a47e6d3079191ae6515a3698f7050ee4bdd28f53` — use safe logger in assistant route instead of serializing exception messages.
- `e4aa681caef7952b49a2c48a62381144ea55b7a1` — add regression test with synthetic secret-like/provider metadata.
- `e57a765e51612a59160e7845a5a0de65c62592d9` — include the helper in targeted ESLint checks.

## Verification

GitHub Actions [run 46342553796](https://github.com/abdulsalambt2024/aniguard.ai/actions/runs/46342553796) completed successfully on head `e57a765e51612a59160e7845a5a0de65c62592d9`:

- Assistant request-guard tests: **14 passed, 0 failed** (8 Bearer-token parser tests, 5 rate-limiter tests, 1 safe-error-logging test).
- TypeScript check for `api/ai/chat.ts`: passed.
- Targeted ESLint, including `api/ai/safe-error-log.mjs`: passed.
- Vite production build: passed.

The test uses a synthetic secret-like string and confirms that only the fixed failure label is sent to the injected logger.

## Existing security controls and limits

- Assistant requests require a parsed Bearer token and Supabase Auth JWT verification before Gemini is called.
- Gemini key remains server-only; no `VITE_*` Gemini key is used.
- Rate limiting is bounded to 10,000 tracked users and 15 requests per 60-second window **per serverless instance**. It is not a global distributed limiter.
- The assistant is instructed not to diagnose or prescribe medicines/antibiotics and to escalate severe signs to a veterinarian.
- Browser admin UI is not an authorization authority; trusted server-side RBAC remains unavailable.
- Image-based disease classification and live voice/video capabilities remain disabled or unavailable. No classifier is validated.
- Demo/sample data remains synthetic/local and must not be mixed with real farmer records.

## Deployment and integration

- The selected Vercel account's linked-project inventory lists a project named `aniguard.ai`, but it is linked to `beinghayat/aniguard.ai`, not this repository `abdulsalambt2024/aniguard.ai`.
- A correct Git-linked preview project and server-only environment configuration are not verified. Creating/relinking/transferring projects requires owner approval; no such action was taken.
- The web prototype remains separate from the AniGuard 2.0 farmer API/database.
- No Supabase schema, RLS, Storage, or production data changes were made.

## Next gates

1. Obtain owner approval for the intended Vercel project/Git repository linkage before creating or changing any project.
2. Configure server-only `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, and `GEMINI_API_KEY` through approved Vercel settings, then test real preview sessions and provider-failure behavior.
3. Replace per-instance rate limiting with a shared durable store before production.
4. Integrate the web UI with the main farmer API while keeping synthetic sample data visibly labelled and isolated.
5. Implement trusted server-side RBAC before enabling admin operations.

No PR merge, production deployment, project transfer, domain change, live Supabase migration/RLS change, or secret exposure occurred during this audit.
