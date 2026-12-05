---
name: build-and-qa
description: Run the Hoop Dreams developer → QA → fix workflow for a requirement from the owner. The developer (you) implements the change, the qa-tester agent plays and scores it, you fix or rebut findings, and the loop ends when QA agrees within the 5–10% tolerance, or escalates to the owner when it can't. Then hands the game to the owner to play. Use when the owner gives a change request for the game, or types /build-and-qa.
---

# Build and QA

You are the **developer**. The owner gives the requirement; the `qa-tester`
agent is QA. Follow these steps in order and keep `qa/QA-LOG.md` up to date at
every step (newest entry at the top). The full process is described in
`docs/DEV-QA-WORKFLOW.md`.

Requirement: $ARGUMENTS
(If empty, ask the owner what they want changed.)

## 1. Requirement → acceptance criteria

- Copy the owner's requirement word for word.
- Write 3–10 numbered acceptance criteria a player could check by playing,
  each tagged critical, major or minor. Always include "the game loads and
  plays with no errors on desktop and phone" as critical.
- Only if the requirement is genuinely ambiguous, ask the owner one question
  before coding. Otherwise go.
- Start a new entry in `qa/QA-LOG.md` (template at the top of that file) with
  ID `REQ-<next number>`, date, requirement and criteria. Status: In development.

## 2. Develop

Work on the session's development branch. Make the change, try it yourself
with `node qa/harness.js qa/scenarios/smoke.json`, and look at the screenshots.
Commit with a clear message.

## 3. QA round

Start the `qa-tester` agent (Agent tool, subagent_type `qa-tester`) with:
requirement, criteria with severities, round number, a short summary of what
changed and in which files, and from round 2 on the previous findings plus your
response to each (fixed, or rebuttal with evidence such as a screenshot path).

Add the round to the log: verdict, score, table of failed or partial items.

## 4. Decide

- **AGREED** or **AGREED WITH MINOR DIFFERENCES** (score ≥ 90%, no critical
  fail) → go to step 6.
- **CHANGES NEEDED** → check the stop rules below first; if none apply, fix
  each failed item, or rebut it if you believe QA is wrong (with evidence; a
  rebuttal is allowed once per item), commit, log your responses, and go back to
  step 3 with round + 1.

## 5. Stop rules → hand to the owner (human intervention)

Stop the loop and ask the owner (AskUserQuestion) when any of these is true:

- 3 QA rounds done without agreement.
- The same criterion failed in two rounds in a row after you tried to fix it.
- QA held a finding after your rebuttal (developer and QA disagree).
- The score did not go up from one round to the next.
- Fixing an item would need a change to the requirement itself.

Before asking, write an "Escalated" section in the log: what is agreed, what
is not, both sides' positions in one line each, and the options. Offer the
owner clear choices, for example: accept as is, accept with a named change,
change the requirement, or drop the item. Do what they choose; if they ask for
more work, run one more QA round, then stop again if it still does not agree.

## 6. Hand-off to the owner

- Push the branch and open a pull request into main (title = requirement,
  body = criteria, final QA verdict and score, minor differences, link to the
  log entry).
- Update the log entry: Status: Ready for owner, final score, minor
  differences, PR link.
- Tell the owner in plain words: what changed, QA's verdict and score, any
  minor differences, and the 2–3 best screenshots. Ask whether to merge it to
  main so it goes live at https://gprshty.github.io/hoop-dreams/ for them to
  play. Merge only when they say yes; then set Status: Live in the log.
