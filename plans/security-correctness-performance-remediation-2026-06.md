# Security, correctness, and performance remediation plan

## Metadata

- State: complete
- Owner: AI
- Created: 2026-06-11
- Source: repo/plans review plus senior code and UI reviews

## Problem

The existing active plans mostly describe work that is already implemented. The remaining high-value work is narrower: harden CSP and consent handling, make SPA analytics correct, validate untrusted JSON before rendering/downloading, improve modal accessibility, reduce unnecessary bundle weight, and remove small checklist UX friction.

## Goals

1. Keep analytics consent compliant and resilient when browser storage is unavailable.
2. Make CSP match actual scripts and reduce unnecessary exfiltration surface.
3. Track route-level page views in the SPA.
4. Validate examples/resources JSON and example file paths at runtime.
5. Replace the custom markdown modal implementation with the shared accessible dialog primitive.
6. Improve checklist section UX by adding a safe bulk-complete action and removing false card hover affordance.
7. Align privacy copy with the actual localStorage/cookie behavior.

## Tasks

| ID | Area | Action | Acceptance criteria | Status |
| --- | --- | --- | --- | --- |
| R1 | Security | Externalize GTM bootstrap and tighten CSP | No inline GTM script; CSP has `object-src`, `base-uri`, `frame-ancestors`; connect/img directives are narrower; Vercel headers enforce frame ancestors | Done |
| R2 | Privacy | Harden analytics storage access | `restoreConsent`/`getConsentState` never throw when localStorage is blocked; invalid stored values ignored | Done |
| R3 | Analytics | Track SPA route changes | Page view event fires on route location changes, not only first mount | Done |
| R4 | Data validation | Add schemas for examples/resources | Manifest/resource data rejects malformed URLs, dangerous schemes, and invalid example paths | Done |
| R5 | Accessibility | Use shared dialog for markdown viewer | Dialog focus trap/return handled by Radix; no hand-rolled body scroll/key handling | Done |
| R6 | UX | Add “Check all” and remove false card hover | Users can bulk-check incomplete section items; card wrapper no longer signals clickability | Done |
| R7 | Privacy copy | Align policy with implementation | Privacy page distinguishes localStorage preferences/progress from analytics cookies | Done |
| R8 | Verification | Run lint, tests, and build | Lint/tests/build pass; remaining large chunk is lazy-loaded MarkdownViewer | Done |

## Verification result

- `npm run lint`: passed with existing warnings only.
- `npm run test:run`: passed, 428 tests.
- `npm run build`: passed. The eager `Resources` route chunk dropped to ~8 kB; the markdown viewer/syntax highlighter bundle is now a lazy chunk loaded only when viewing an example.
- Security header note: `frame-ancestors` is not enforced from meta CSP, so `vercel.json` now sets it as an HTTP header with `X-Frame-Options: DENY` fallback.

## Non-goals

- Full visual redesign.
- Reworking all checklist content.
- Replacing GTM/GA4 vendor stack.
- Removing React Query/package-manager cleanup in this pass unless verification requires it.

## Risks

- CSP may need adjustment if GTM tags load additional domains in production.
- Runtime schemas may reject future content until the content matches the documented shape.
- Lazy-loading changes can affect tests that assume synchronous route rendering.
