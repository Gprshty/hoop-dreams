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

## REQ-1: Score bubble covers the title on phone

- **Date:** 2026-12-05
- **Requirement (owner's words):** "On phone, the "You hooped it!" score bubble
  covers the "2D COURTSIDE · PARMESHWAR'S SHOOTAROUND" title at the top of the
  court. Fix it so they don't overlap."
- **Status:** Ready for owner
- **Branch / PR:** https://github.com/Gprshty/hoop-dreams/pull/4

**Acceptance criteria**

| # | Criterion | Severity |
|---|-----------|----------|
| 1 | On phone, the "You hooped it!" bubble does not overlap the title after a made shot | critical |
| 2 | On phone, the "Nice try!" bubble after a miss does not overlap the title | major |
| 3 | On desktop, neither bubble overlaps the title | major |
| 4 | The bubble is fully readable and does not hide the hoop or the ball going through it, on phone and desktop | major |
| 5 | The bubble still says "You hooped it!" after a make and fades away after about 2 seconds | minor |
| 6 | The game loads and plays with no errors on desktop and phone | critical |

**Development:** moved the bubble (`.toast` in `index.html`) from 16px to 38px
from the top of the court, so it sits below the title.

**Round 1 — AGREED — 100%**

| # | Result | QA note | Developer response |
|---|--------|---------|--------------------|
| 1–6 | PASS | On iPhone 13 the title and bubble have a 12px gap after a make and after a miss; desktop and tablet are clear; the bubble never covers the hoop, net or ball; it fades after about 2s; no errors. | — |

Extra finding (not scored): on a very small phone (320px wide) the title
wraps to two lines and touches the bubble (0px gap, no overlap). Wider phones
have a 12px gap. Left as a possible follow-up for the owner.

**Hand-off:** final score 100%, no minor differences. PR: see Branch / PR.
Waiting for the owner to play it and decide whether to merge.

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
