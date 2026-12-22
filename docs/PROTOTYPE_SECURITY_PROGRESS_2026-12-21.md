# AniGuard Web Security Progress — 21 December 2026

## Repository state inspected before changes
- Repository: abdulsalambt2024/aniguard.ai
- Branch: security/prototype-demo-guard
- Head before this report: 1e4b92a4e760ad88272de8445894f219f0b99ddd
- Branch protection: disabled (observed; not changed).
- Main application repository separately inspected: abdulsalambt2024/AniGuard-2.0 / feature/flutter-farmer-app-integration at 2fc78dcb09cddd4cd77e2c439bc097a669d1fdf3.

## CI evidence
- Pull-request workflow run 50574284259 on the audited web head completed successfully.
- Job steps: assistant request-guard tests, TypeScript check, ESLint on changed server/integration modules, production build.
- No web application source changes were made in this pass. CI for this report commit is pending/not yet queried.

## Related infrastructure findings
- Main API preview deployment dpl_HMHast2XUzKrW3jznA4e1HzBJ3Su is READY, sourced from main repository commit 2fc78dcb09cddd4cd77e2c439bc097a669d1fdf3.
- Supabase project stwxthnlnldmogwzmada is ACTIVE_HEALTHY. Read-only security advisor on 21 Dec reports leaked-password protection disabled, two authenticated-callable SECURITY DEFINER functions, and an informational RLS-enabled/no-policy finding on service-role-only notification_deliveries. Performance advisor reports 25 unindexed foreign keys, three unused indexes, and one overlapping permissive SELECT policy on farm_members.
- The live database does not contain farm_financial_entries or user_roles. The financial migration exists in Git but has not been applied to live Supabase.

## Blockers and safety
- No disposable Supabase test environment is available; creation may incur charges and was not attempted.
- No live database, RLS, Auth, Vercel production, domain, transfer, or PR merge actions were performed.
- No secrets were accessed or disclosed.
- Synthetic demo data must be labelled. Risk warnings are decision support, not diagnoses. Image-based disease classification is unvalidated; no medicine or antibiotic prescribing.
- Next work: maintain request-guard regression coverage, and coordinate integration tests against a disposable database before claiming cross-account isolation or financial-ledger persistence.


## 22 Dec 2026 follow-up verification (after the 21 Dec report commit)
- Verified report commit: 7be9cac4fe1fced29c403e2d539673b40d507f5f.
- GitHub Actions on this exact commit: push run 50718959717 SUCCESS and pull_request run 50718966129 SUCCESS. Both completed assistant request-guard tests, TypeScript check, ESLint on changed server/integration modules, and production build.
- The associated main API preview is Vercel deployment dpl_Gxu2HdyebdTgdsHfAgYGz1zNZJ8e, READY, sourced from main repository commit 4a345aaa5ee8b741b5e3eb1cde7c562d40a986bd. This does not establish end-to-end API acceptance.
- No web application source changes were made. No PR merge, production promotion, Supabase write, domain/project change, or secret access occurred.
- Cross-account isolation and persistent financial-ledger acceptance remain unproven; image-based disease classification remains unvalidated and no medicine/antibiotic prescribing is allowed.
