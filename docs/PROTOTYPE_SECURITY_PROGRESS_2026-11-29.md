# AniGuard Web Prototype Security Progress — 29 November 2026

**Audit date:** 29 November 2026  
**Repository:** `abdulsalambt2024/aniguard.ai`  
**Branch:** `security/prototype-demo-guard`  
**Pull request:** [#1 — Prototype security hardening](https://github.com/abdulsalambt2024/aniguard.ai/pull/1)  
**PR state:** Open, draft, unmerged.

## Latest security improvement

- Latest code head: `f2346506b775e2beffd3403842608a16fd706497`.
- `5264f65bb23a954ce8dee88ad6b4e8577cb4f6ee` — parse Authorization header objects case-insensitively and reject multiple case-variant properties.
- `98c994c299bf00ad2b1584c93ecee371ad6b8fac` — extend the declaration type for normalized request header objects.
- `53f6af517e143dae6e5be665a120c7006579ccf5` — add regression tests for mixed-case keys, duplicate case variants, and absent/undefined authorization values.
- `f2346506b775e2beffd3403842608a16fd706497` — use the hardened parser directly on the request headers in the assistant route.

The route no longer chooses one of `authorization` or `Authorization` by property precedence. Header names are case-insensitive, and multiple case-variant properties are rejected as ambiguous. The existing parser also rejects multi-valued authorization arrays and malformed Bearer values. The extracted token is still verified through Supabase Auth before Gemini is called.

## Verification

GitHub Actions [run 46216710855](https://github.com/abdulsalambt2024/aniguard.ai/actions/runs/46216710855) completed successfully on code head `f234650...`:

- Dependency installation — passed.
- Assistant request-guard tests — passed (8 Bearer-token parser tests plus 5 bounded rate-limiter tests; 13 total).
- TypeScript check for `api/ai/chat.ts` — passed.
- Targeted ESLint — passed.
- Vite production build — passed.

These checks do not call Supabase Auth with real farmer sessions or call Gemini using a configured preview deployment secret.

## Security and product limitations

- Assistant requests still require a valid Supabase JWT; header parsing does not replace JWT verification.
- Gemini credentials remain server-only. Never place `GEMINI_API_KEY` in `VITE_*` variables or source control.
- Rate limiting remains bounded to 10,000 tracked users and 15 requests per 60-second window **per serverless instance**. It is not a global distributed rate limit; a shared durable store is required before production.
- The assistant has explicit no-diagnosis/no-prescription instructions and directs severe cases to a veterinarian.
- The web prototype remains separate from the AniGuard 2.0 farmer API/database. Any sample records must be visibly labelled synthetic and never mixed with real farmer records.
- Browser admin UI remains non-authoritative; trusted server-side RBAC is not ready.
- Image-based disease classification, video analysis/generation, and direct-key live voice remain disabled or unavailable. No validated classifier is claimed.
- Profit Analyzer in this prototype is deterministic arithmetic, not an AI forecast or accounting report.

## Deployment and integration

- No Vercel project is linked to `abdulsalambt2024/aniguard.ai` under the selected Vercel account; [deployment lookup returned no linked project](https://vercel.com/).
- A separate Vercel project and server-only environment configuration require explicit owner approval. No project was created or transferred.
- The connected AniGuard 2.0 Supabase project still lacks `public.user_roles` and `public.get_user_role(uuid)`; role resolution must fail closed until trusted server-side RBAC and schema compatibility are established.
- No live Supabase changes, production deployment, project transfer, domain change, or secret exposure occurred.

## Next gates

1. Obtain owner approval before creating a separate Vercel project for this repository.
2. Configure server-only deployment variables through approved settings, then test missing, malformed, expired, and valid JWTs with dedicated test users.
3. Verify Gemini provider-failure and rate-limit behavior against a preview deployment.
4. Replace per-instance rate limiting with a shared durable store before production.
5. Integrate the web UI with the main AniGuard API and keep synthetic sample data isolated.
6. Implement trusted server-side RBAC before enabling admin operations.
