# QA Log

Every change request goes through the developer → QA → fix workflow
([docs/DEV-QA-WORKFLOW.md](../docs/DEV-QA-WORKFLOW.md)). Each request gets an
entry here, newest at the top, updated at every step.

Status values: In development · In QA (round n) · Fixing · Escalated to owner ·
Ready for owner · Live · Dropped

<!-- Template — copy for each new request, newest first

## REQ-<n>: <short title>

- **Date:** YYYY-MM-DD
- **Requirement (owner's words):** "..."
- **Status:** In development
- **Branch / PR:** ...

**Acceptance criteria**

| # | Criterion | Severity |
|---|-----------|----------|
| 1 | The game loads and plays with no errors on desktop and phone | critical |

**Round 1 — <verdict> — <score>%**

| # | Result | QA note | Developer response |
|---|--------|---------|--------------------|

**Hand-off:** final score, minor differences, PR link, owner decision.

-->

## REQ-0: Set up the developer → QA workflow

- **Date:** 2026-12-05
- **Requirement (owner's words):** "We need a system that tests the game after a
  change is made, like QA for real people, and sends feedback to the developer
  who fixes it, back and forth until they agree within 5–10%, without an endless
  loop, then hands it to me to play. Keep it updated in a .md file."
- **Status:** Ready for owner
- **Branch / PR:** claude/hoop-scored-end-message-yiq4g4

Set up the QA harness (`qa/harness.js`), the smoke test, the `qa-tester` agent,
the `/build-and-qa` command and this log. First harness run found one issue for
a future request: on phone, the "You hooped it!" bubble covers the scene title
at the top of the court.
