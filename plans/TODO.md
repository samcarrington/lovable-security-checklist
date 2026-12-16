# TODO list

## Website Project To-dos

Purpose: Track and review each suggested improvement and planned updates item by item. Use this as the authoritative checklist for implementation and review. Also map tasks from defined plans for tracking.

Status legend:

- Not started | In progress | Blocked | Done

How to use:

- Update Owner, Status, and Notes as work progresses.
- Link PRs/issues in Notes.

| ID    | Area      | Action                          | Files/Links                                         | Acceptance Criteria                   | Priority | Owner | Status      | Notes                               |
| ----- | --------- | ------------------------------- | --------------------------------------------------- | ------------------------------------- | -------- | ----- | ----------- | ----------------------------------- |
| P1-01 | Analytics | Implement GA4/GTM Analytics     | `./archive/ga4-analytics-plan-2026-01.md`           | GTM loading, consent, event tracking  | High     | AI    | Done        | PR #11 merged, plan archived        |
| S1-01 | Security  | Complete security remediation   | `./archive/security-final-remediation-plan.md`      | All 24 findings closed, tests passing | High     | AI    | Done        | 24/24 findings closed, archived     |
| C1-01 | Quality   | Code review remediation         | `./archive/code-review-remediation-plan-2026-01.md` | 259 tests, 93% coverage               | High     | AI    | Done        | PR #12 merged, 259 tests, archived  |
| E1-01 | Resources | Security examples and resources | `./security-examples-and-resources-plan.md`         | Examples + pages + nav + tests        | High     | AI    | In progress | Phase 1-6 complete, Phase 7 pending |
| D1-01 | Design    | Design system overhaul          | `./design-system-overhaul-plan.md`                  | OKLCH tokens, brutalist styling, tests pass | High | AI | In progress | PR #16 open, visual QA pending |
| R1-01 | Remediation | Security/correctness/performance hardening | `./security-correctness-performance-remediation-2026-06.md` | CSP, consent, route analytics, schema validation, modal a11y, tests/build | High | AI | Done | Completed 2026-06-11; lint/tests/build pass |

### Archived Plans

All completed plans have been moved to `./archive/`:

- `ga4-analytics-plan-2026-01.md` - GA4/GTM implementation (complete)
- `security-final-remediation-plan.md` - Security remediation final phase (complete)
- `code-review-remediation-plan-2026-01.md` - Code review findings remediation (complete)
- `code-review-research-findings-2026-01.md` - Research supporting code review plan (complete)

### Active Plans

- `security-examples-and-resources-plan.md` - Security examples and resource pages (in progress)

### Change log (for this file)

- 2026-01-02: Added P1
- 2026-01-09: Added S1-01 - Security remediation complete (24/24 findings closed)
- 2026-01-09: Updated P1-01 - GA4 Analytics code implementation complete
- 2026-01-16: Added C1-01 - Code review remediation complete (PR #12 merged)
- 2026-01-16: Archived all completed plans, cleaned up TODO structure
- 2026-01-17: Added E1-01 - Security examples and resources plan (Phases 1-6 complete)
- 2026-01-17: Updated D1-01 - Design system overhaul PR #16 created, pending visual QA
- 2026-06-11: Added R1-01 - security/correctness/performance hardening plan from app/plans review
- 2026-06-11: Completed R1-01 - CSP/consent/data validation/modal a11y/performance/UX remediation
