# Developer → QA Workflow

How a change to Hoop Dreams goes from your request to a game you can play.

```
 You (owner)          Developer (Claude)          QA (qa-tester agent)
 ───────────          ──────────────────          ────────────────────
 requirement ───────▶ acceptance criteria
                      code the change
                      commit ───────────────────▶ play it on desktop + phone
                                                  score it against criteria
                      ◀──────────────────────────── QA report
                      fix or rebut findings ────▶ re-test  (max 3 rounds)
                         │
       agreed (≥ 90%, no critical fail) ── or ── stop rule hit
                         │                              │
 ◀── hand-off: PR, score, screenshots      ◀── you decide (escalation)
 play it, say "merge" to put it live
```

## How to start

In a Claude Code session on this repo, type:

```
/build-and-qa <what you want changed>
```

For example: `/build-and-qa make the ball spin faster and add a swish sound when it goes in`.

## The steps

1. **Requirement.** You say what you want. The developer turns it into 3–10
   acceptance criteria that a player can check by playing, each marked
   critical, major or minor, and logs them in [`qa/QA-LOG.md`](../qa/QA-LOG.md).
2. **Develop.** The developer codes the change on a branch and commits it.
3. **QA.** The `qa-tester` agent plays the game in a real browser on desktop
   and phone (keys, taps, swipes, frame-by-frame captures of shots), checks
   for errors, and scores each criterion. It never edits the game.
4. **Fix.** The developer fixes each failed item, or rebuts it once with
   evidence if QA got it wrong. QA re-tests everything that failed.
5. **Agreement or escalation** (rules below).
6. **Hand-off.** You get a pull request, QA's final score, any minor
   differences, and screenshots. Play it and say whether to merge; merging puts
   it live at https://gprshty.github.io/hoop-dreams/.

## Agreement and the 5–10% tolerance

Each criterion counts by severity: critical = 3, major = 2, minor = 1. A pass
earns full weight, a partial half, a fail nothing. Score = earned ÷ total.

| Score | Critical fail? | Verdict | What happens |
|-------|----------------|---------|--------------|
| 95–100% | no | AGREED | Hand-off |
| 90–94% | no | AGREED WITH MINOR DIFFERENCES | Hand-off, differences listed for you |
| below 90% | — | CHANGES NEEDED | Another fix round |
| any | yes | CHANGES NEEDED | Another fix round |

So up to 10% of the weighted checks can be small gaps, and you always see them.

## No endless loop: when it stops and asks you

The loop stops and hands the decision to you when any of these happens:

- 3 QA rounds without agreement.
- The same item fails twice in a row after a fix attempt.
- Developer and QA disagree on an item after one rebuttal.
- The score doesn't improve between rounds.
- A fix would need the requirement itself to change.

You get a short summary of what's agreed, what isn't, and both sides' views,
with choices such as: accept as is, accept with a specific change, change the
requirement, or drop the item. If you ask for more work, it runs one more QA
round and stops again if there's still no agreement.

## Where things are

| File | What it is |
|------|------------|
| [`qa/QA-LOG.md`](../qa/QA-LOG.md) | Running record of every request: criteria, each QA round, fixes, hand-off |
| `.claude/skills/build-and-qa/SKILL.md` | The `/build-and-qa` command the developer follows |
| `.claude/agents/qa-tester.md` | The QA agent's instructions and scoring rules |
| `qa/harness.js` | Plays the game in a browser from a scenario and saves screenshots |
| `qa/scenarios/` | Test scenarios; `smoke.json` runs on every change |
| `qa/runs/` | Screenshots from test runs (not committed) |

Run the smoke test yourself any time:

```
node qa/harness.js qa/scenarios/smoke.json
```
