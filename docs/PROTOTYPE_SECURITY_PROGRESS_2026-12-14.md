# AniGuard Web Prototype Security Progress — 14 December 2026

**Audit time:** 14 December 2026, 08:50 IST  
**Repository:** abdulsalambt2024/aniguard.ai  
**Branch:** security/prototype-demo-guard

## Repository and branch inspection

Confirmed the requested security branch exists and read its 13 December progress report before this update. The available branch-scoped PR workflow run completed successfully.

## CI evidence — PR event

- Web prototype checks: run 49058797845 — completed success.
- Inspected build-and-lint job steps: source checkout, Node setup, dependency installation, assistant request-guard tests, Vercel assistant-route TypeScript check, ESLint and production build all passed.

A prior push-event lookup for the previously documented commit 1fd2b0a70762fadefed2079e0bb249d069d0ee85 returned run 49058792757 — success. The latest run listed above is a PR event; do not describe it as push CI.

No web application source change was made in this run.

## Shared backend and deployment blockers

The connected AniGuard-2.0 Supabase project remains ACTIVE_HEALTHY. The latest read-only audit confirms 22 public tables with RLS enabled. Outstanding absent resources are public.farm_financial_entries and public.user_roles. Security warnings remain for disabled leaked-password protection, two authenticated-callable SECURITY DEFINER functions, and overlapping permissive farm_members SELECT policies.

The current confirmed READY Vercel preview belongs to the AniGuard-2.0 API project. No production deployment was promoted or altered by this web security audit.

## Change boundary

This report is documentation-only. No PR was merged, no production deployment promoted, no database migration or RLS change applied, and no credential or secret exposed.

Next priorities: retain request-guard tests; review the assistant route's authorization boundary; avoid treating web build success as farmer mobile workflow acceptance; coordinate financial persistence and trusted RBAC only after owner-approved schema/security review.

Safety: synthetic data must remain visibly labelled. Risk outputs are decision support, not diagnoses. Animal-image disease classification remains unvalidated. Never prescribe medicines or antibiotics.
