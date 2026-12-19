# AniGuard web security prototype report — 16 December 2026

## Scope and safety
Audited `abdulsalambt2024/aniguard.ai` branch `security/prototype-demo-guard` before writing. No web application source code changed in this pass. No production deployment, domain change, project transfer, secret access, PR merge, or permission escalation was performed.

## Repository and CI
- Branch head before this report: `662668261cf82224eeac8185e04b0a97456e2a24`.
- Latest exact-head checks both completed successfully:
  - PR run `49453894322`
  - Push run `49453887791`
- Repository branch metadata reports branch protection disabled. Treat this as a governance risk; no settings were changed.

## Related main application state
- AniGuard 2.0 branch head: `537847178570f4c05d3703da2e7969c52a8ac2fe`.
- Main PR #2 remains open and unmerged.
- Main CI on that head passed: Edge Functions `49453889960`, Flutter mobile `49453889874`, backend `49453889799`, Android `49453889722`.
- API preview `dpl_ooM2XfBXgJ57D85buNxZjfEuMvGp` is READY and remains a preview.

## Security and integration blockers
- Preserve request-guard protections and keep server-side credentials out of browser bundles.
- The connected Supabase project still reports leaked-password protection disabled and two authenticated-callable SECURITY DEFINER functions requiring review.
- `notification_deliveries` is documented as service-role-only; verify server-side delivery code rather than exposing it to client roles.
- No claim is made that the web prototype completes the farmer's authenticated end-to-end workflow or that image disease classification is validated.

## Tests and changes
- Latest exact-head PR and push checks passed.
- This commit is documentation-only; no new application tests were added or run.
- No merge, production promotion, database change, domain change, or secret disclosure.
