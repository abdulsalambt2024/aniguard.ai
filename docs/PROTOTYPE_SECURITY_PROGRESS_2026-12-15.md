# AniGuard Web Prototype Security Progress — 15 December 2026

**Audit time:** 15 December 2026, 08:47 IST  
**Repository:** abdulsalambt2024/aniguard.ai  
**Branch:** security/prototype-demo-guard

## Repository and CI inspection

Confirmed the requested branch exists and re-read the 14 December security report. For documented branch source commit 8fd51701966069f67fe949c661da48f414b05ee3, GitHub Actions returned:
- Web prototype PR check — run 49204739362 — completed success.
- Web prototype push check — run 49204733514 — completed success.

These runs verify existing web checks, not a new source-code change. No web application source code changed in this run.

## Shared backend and preview status

AniGuard-2.0 Supabase project stwxthnlnldmogwzmada is ACTIVE_HEALTHY. The public schema contains 22 RLS-enabled tables. public.farm_financial_entries and public.user_roles remain absent.

Latest warning-severity security findings report disabled leaked-password protection and two authenticated-callable SECURITY DEFINER functions. A previously reported overlapping farm_members SELECT policy warning was not returned by this warning-only response; inspect all severities before remediation.

The current confirmed READY Vercel preview belongs to the AniGuard-2.0 API project:
https://aniguard-2-0-e098cqzdu-woanonymousbanda-3981s-projects.vercel.app
Deployment dpl_8CE2n3gTkNoQ9B6WpdKr56kQb5sC, source commit f12366a2c496abbb9cddbebd45b9fda43ef2a21c, preview target (not production).

## Change boundary

Documentation-only update. No PR merged, production deployment promoted, database migration or RLS change applied, or credential/secret exposed.

Next priorities: retain request-guard tests; review assistant-route authorization; do not treat web build success as farmer mobile acceptance; coordinate financial persistence and trusted RBAC only after owner-approved schema/security review.

Safety: synthetic data must remain visibly labelled. Risk outputs are decision support, not diagnoses. Animal-image disease classification remains unvalidated. Never prescribe medicines or antibiotics.
