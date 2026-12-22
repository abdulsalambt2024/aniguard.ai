# AniGuard Web Prototype Security Progress — 2 December 2026

**Audit time:** 2 December 2026, 08:13 IST  
**Repository:** abdulsalambt2024/aniguard.ai  
**Branch:** security/prototype-demo-guard  
**Current branch head:** b631899a3723927d3d5f48635a1edc6b9666070e  
**Latest code-security commit:** e57a765e51612a59160e7845a5a0de65c62592d9  
**Pull request:** [#1 — Prototype security hardening](https://github.com/abdulsalambt2024/aniguard.ai/pull/1) — open, draft, unmerged.

## Branch provenance

The current branch is four commits ahead of code-security commit \`e57a765e51612a59160e7845a5a0de65c62592d9\`. GitHub compare reports only two documentation paths changed in that range:
- \`docs/PROTOTYPE_SECURITY_PROGRESS_2026-11-30.md\`
- \`docs/PROTOTYPE_SECURITY_PROGRESS_2026-12-01.md\`

No web application source change was made during this audit.

## Current verification

Both latest workflow runs for branch code commit \`b631899a3723927d3d5f48635a1edc6b9666070e\` completed successfully:
- [PR run 46678254448](https://github.com/abdulsalambt2024/aniguard.ai/actions/runs/46678254448) — success.
- [Push run 46678241503](https://github.com/abdulsalambt2024/aniguard.ai/actions/runs/46678241503) — success.

Verified in the latest PR run:
- 14 Node assistant-request guard tests passed, 0 failed.
- Vercel assistant route TypeScript check passed.
- Targeted ESLint passed.
- Vite production build passed.

The build emitted non-blocking npm deprecation warnings for Recharts 2.15.4 and ESLint 9.39.5. Track dependency upgrades separately; do not mix them into the security changes without dedicated regression coverage.

## Security controls retained

- Strict Bearer-token parsing, including duplicate and malformed Authorization header rejection.
- Supabase Auth JWT verification before the server-side Gemini call.
- Gemini key remains server-only; no browser-exposed \`VITE_*\` Gemini key.
- Per-instance request limiter: 15 requests per 60-second window, capped at 10,000 tracked users per serverless instance. This is not a globally shared production limiter.
- Fixed-label assistant failure logging; provider exception details are not serialized into application logs.
- Demo/admin UI is not an authorization authority. Trusted server-side RBAC is not yet available.
- Disease-image classification and live voice/video capabilities remain disabled or unavailable.

## Deployment and integration status

- No Vercel project for \`abdulsalambt2024/aniguard.ai\` is approved/linked under the selected primary account.
- No project creation, transfer, relink, repoint, domain change, or production deployment was performed.
- The web prototype remains separate from AniGuard 2.0 farmer APIs and database.
- The visible UI warning continues to identify sample/local data and states that the prototype is not connected to live farmer records. Do not enter real personal or animal-health data.

## Remaining gates

1. Owner approval is required before creating or changing the Vercel project/repository linkage.
2. Approved server-only Supabase and Gemini environment configuration is required before authenticated preview-session testing.
3. Replace per-instance rate limiting with a shared durable limiter before production.
4. Implement trusted server-side RBAC before enabling admin operations.
5. Integrate with the farmer API only through a separately reviewed authenticated contract; retain synthetic-data labels until live integration is tested.

No PR merge, production deployment, project transfer, domain change, live Supabase migration/RLS change, or secret exposure occurred.


## Vercel linkage clarification — 2 December follow-up

A read-only Vercel lookup shows that the existing project named \`aniguard.ai\` is connected to \`beinghayat/aniguard.ai\`, branch \`main\`, commit \`c641a3f8026b606a9ec37f8bc3cf988536dd1389\`. Its latest recorded deployment is READY with target \`production\` (deployment \`dpl_o5Tpr3H1mK9pFAPgMFrmg5z5TV3L\`). It is not connected to this repository, \`abdulsalambt2024/aniguard.ai\`.

No transfer, relink, repoint, domain change, or deployment action was taken. Keep the existing project untouched until the owner explicitly approves any linkage change.
