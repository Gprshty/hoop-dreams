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

## REQ-7: Warmer, longer hug and the ground's real name

- **Date:** 2026-12-08
- **Requirement (owner's words):** "make hug warmer, longer, and bend arms
  give the name of game as - 'भूप खेरा (Bhoop Khera) Basketball Ground
  [हिलौली ब्लॉक](https://www.google.com/search?kgmid=%2Fg%2F11dxkq964t) Unnao,"
- **Developer note:** the name is shown as text "भूप खेरा (Bhoop Khera)
  Basketball Ground · हिलौली ब्लॉक, Unnao"; the pasted Google search link is
  not added to the game.
- **Status:** Live (merged 2026-12-08, PR #10)
- **Branch / PR:** claude/hoop-scored-end-message-yiq4g4

**Acceptance criteria**

| # | Criterion | Severity |
|---|-----------|----------|
| 1 | The hug lasts clearly longer than before (about 3 seconds instead of about 1.8) | major |
| 2 | Both hugging arms are bent at the elbow, with hands resting on the other's back or shoulder, not straight sticks | critical |
| 3 | The hug feels warmer: they lean in toward each other, sway together, Roshni looks happy, and little hearts rise from them | major |
| 4 | The game's name is "भूप खेरा (Bhoop Khera) Basketball Ground" with "हिलौली ब्लॉक, Unnao", shown in the page header and the browser tab, with the Hindi text rendered correctly | critical |
| 5 | The old "Hoop Dreams 2D" and "2D COURTSIDE" labels are gone; the header and scene title fit and read well on desktop and phone (no overflow, no clash with the score) | major |
| 6 | Everything else still works: celebration every 3 baskets with fireworks, no shooting mid-hug, the next shot works after, +2 per make, wind, village; no errors on desktop and phone | critical |

**Development notes**

- Hug lasts 3.0 s (was 1.8 s); the whole celebration is 6.4 s with 12 rockets (was 9).
- Roshni stands closer (0.36 m beside him, was 0.44 m) and the two sway gently together.
- Bent arms: his near arm bends down and around her shoulders with the hand on her far
  shoulder; his other arm is bent too; her near arm wraps his back (elbow at his waist,
  hand on his far shoulder blade); her other arm bends across to hold his arm.
- Warmth: she leans her head toward him with closed happy eyes and rosy cheeks, his head
  tilts toward her, and pink hearts float up beside them.
- Name: tab title, header (eyebrow "हिलौली ब्लॉक · Unnao", heading "भूप खेरा (Bhoop
  Khera)" over "Basketball Ground") and scene label "BHOOP KHERA · PARMESHWAR'S
  SHOOTAROUND". Noto Sans Devanagari from Google Fonts with system fallbacks.
**QA rounds**

| Round | Verdict | Score | Failed / partial items |
|-------|---------|-------|------------------------|
| 1 | AGREED WITH MINOR DIFFERENCES | 90% | #2 partial: his near hand rests on her far upper arm at chest height (elbow at her belly), not over her shoulders |

Round 1 evidence: qa/runs/req7-qa-r1-* (hug about 3.0 s measured; Hindi renders with and
without the web font; no overflow at 1200/768/390/320 px; +2 per make, celebration at 6
and 12, no shot mid-hug; 0 console/page errors). New scenario: qa/scenarios/req7-hug-name.json.

Extra findings (not scored): at desktop size the arms bunch together; the Hindi eyebrow
is small (13px); the sway is subtle.

**Hand-off**

- Final: AGREED WITH MINOR DIFFERENCES, 90%.
- Minor difference: his hugging hand sits on her far upper arm, in front of her, rather
  than over her shoulders.
- PR: https://github.com/Gprshty/hoop-dreams/pull/10

## REQ-6: Slightly gentler wind

- **Date:** 2026-12-06
- **Requirement (owner's words):** "wind is too powerful i guess, scoring is too
  difficult, make it slightly easier compared to now"
- **Status:** Live
- **Branch / PR:** https://github.com/Gprshty/hoop-dreams/pull/9

**Developer's target (from a physics check of the current game):** today a
sensible correction scores about 7 in 10 at top wind and uncorrected shots at
the start score about 4 in 10. Aim for about 9 in 10 and 6 in 10, while
uncorrected shots still miss almost always once the score is up.

**Acceptance criteria**

| # | Criterion | Severity |
|---|-----------|----------|
| 1 | The wind is noticeably gentler: at its strongest about 11 km/h instead of about 15, and it builds up more slowly as the score rises | critical |
| 2 | It is still a challenge: the wind still changes and is shown every shot, and shooting from the centre without adjusting still misses most of the time once the score is up | critical |
| 3 | A sensible correction scores most of the time, even at the strongest wind (about 9 in 10) | major |
| 4 | The start is friendlier: more uncorrected shots go in at the start than before (about 6 in 10) | minor |
| 5 | On phone, a small swipe (over about 10px) nudges the player or the aim instead of shooting; a plain tap still shoots | major |
| 6 | Everything else is unchanged (Roshni every 3 baskets, messages, +2 per make, village, goats), with no errors on desktop and phone | critical |

**Development:** in `index.html` the top side wind drops from 4 to about 3 m/s
and the head/tail wind from 2.6 to about 2 m/s, and the wind builds up more
slowly (level 0.3 + score/26, capped at 0.9). A touch now counts as a tap
only if it moved 10px or less, so small swipes nudge instead of shooting.

**Round 1 — AGREED — 100%**

| # | Result | QA note | Developer response |
|---|--------|---------|--------------------|
| 1–6 | PASS | Strongest wind read mostly 8–11 km/h, never above 13 (was up to 15); uncorrected shots at score 16+ made 0/84; a sensible correction made 87% at score 16+ (was about 79% with the same rule); uncorrected at the start 55% (was 42.5%); swipes of 12–20px move or aim without shooting while a tap shoots; Roshni at 3 and 6, +2 per make, no errors. | — |

Extra findings (not scored):
- Phone: the smallest swipe aim change is now about 2°, because a 1° nudge is under 10px and counts as a tap.
- Phone: a shaky tap that drifts more than 10px now nudges instead of shooting.

**Hand-off:** final score 100%, no minor differences. Owner approved; merged
to main on 2026-12-08 and live.

## REQ-5: Roshni's hug and fireworks every 3 baskets

- **Date:** 2026-12-06
- **Requirement (owner's words):** "after 3 hoops scored, not necessary
  consecutive, make a girl named 'Roshni' run in and give a hug to the player
  and let there be fireworks"
- **Owner decision before coding:** celebrate every 3 makes (at 3, 6, 9, …).
- **Status:** Live
- **Branch / PR:** https://github.com/Gprshty/hoop-dreams/pull/8

**Acceptance criteria**

| # | Criterion | Severity |
|---|-----------|----------|
| 1 | On the 3rd made basket (misses in between don't matter), and again at 6, 9, …, a girl runs onto the court | critical |
| 2 | She is clearly Roshni: her name is shown with her, and she looks like a girl from the same village in the same cartoon style | major |
| 3 | She hugs the player: they stand together, her arm around him and his around her, for a moment, then she runs back off the court | critical |
| 4 | Fireworks burst in the sky in several colours during the celebration | critical |
| 5 | No celebration on other makes or on misses; the count is of total makes, not a streak | major |
| 6 | The celebration doesn't break play: no shot can be fired mid-hug, the next shot works normally afterwards, the score is right, and the wind, goats and village carry on | major |
| 7 | Looks right on phone too: Roshni, her name and the fireworks fit and are visible | minor |
| 8 | The game loads and plays with no errors on desktop and phone | critical |

**Development:** added a celebration to `index.html`: a total makes counter;
on every 3rd make Roshni (village girl in pink kurta, yellow dupatta, braid
with red ribbon) runs in from the side with more room, hugs the player with a
"Roshni" name tag and a "Shabaash! N baskets!" cheer, then runs off.
Fireworks burst over a briefly dimmed sky with small pops. Shooting and
stepping wait until the hug ends; R resets the count.

**Round 1 — AGREED — 100%**

| # | Result | QA note | Developer response |
|---|--------|---------|--------------------|
| 1–8 | PASS | Celebrated at makes 3 and 6 on desktop and phone, with misses in between still counting; none at 1, 2, 4, 5 or on misses; name tag and cheer shown; hug ~1.8s then she runs off; fireworks in six colours for ~5s; Space/tap/step during the hug did nothing; the next shot worked; +2 per make; no errors. | — |

Extra findings (not scored), possible follow-ups:
- The hug looks a little stiff: both hugging arms are straight lines.
- Roshni faces the camera while the player faces away, so they look side by side rather than turned to each other.
- On phone the first bursts can be partly hidden by the "You hooped it!" bubble and the scene title.

**Hand-off:** final score 100%, no minor differences. Owner approved; merged
to main on 2026-12-06 and live.

## REQ-4: Wind makes every shot a little challenge

- **Date:** 2026-12-06
- **Requirement (owner's words):** "it looks too easy, once the target is set,
  player never misses and game becomes dull and unchallenging, how can we make
  each shoot a little more interesting and give player just a little challenge
  to think and play not just keep pressing button and score, can it me windy
  field that makes the ball swing? update the game accordingly"
- **Status:** Live
- **Branch / PR:** https://github.com/Gprshty/hoop-dreams/pull/7

**Acceptance criteria**

| # | Criterion | Severity |
|---|-----------|----------|
| 1 | Every shot has a wind that changes after each shot, and its strength and direction are shown to the player | critical |
| 2 | The wind visibly swings the ball sideways (and pushes it long or short) in flight; a strong wind makes an uncorrected shot miss | critical |
| 3 | The player can beat the wind by thinking: stepping upwind and adjusting aim or power makes the shot go in; the aim guide no longer shows the exact path into the hoop | major |
| 4 | Pressing shoot again and again from the same spot without adjusting now misses often instead of always scoring | major |
| 5 | Fair difficulty: the first shots have gentle wind, it grows as the score rises, a sensible correction scores, and there is enough room to correct on a phone | major |
| 6 | The wind can also be read in the scene (windsock, swaying trees, drifting leaves) | minor |
| 7 | The AIM readout updates live while holding up/down on a keyboard | minor |
| 8 | Everything else still works (messages, +2 per make, village and goats), with no errors on desktop and phone | critical |

**Development:** in `index.html` the shot now flies straight down the court
from where the player stands; a new wind (side plus head/tail) blows for each
shot and grows with the score; it shows in the HUD (arrow and km/h), on a
windsock above the backboard, in swaying trees and blowing leaves. The aim
guide shows only the start of the no-wind arc, the make window is tighter, and
the AIM readout updates live. A physics check found every wind can be beaten
within the phone's movement range.

**Round 1 — AGREED WITH MINOR DIFFERENCES — 94%** (16/17)

| # | Result | QA note | Developer response |
|---|--------|---------|--------------------|
| 5 | PARTIAL | Gentle first wind (2–4 km/h), grows to 9–16 km/h; corrected shots score, the phone has enough room (±1.0 m). But on a phone a small sideways or up/down swipe of 22px or less counts as a tap and shoots, so small nudges (0.1–0.3 m) can waste a shot. | Listed for the owner as a minor difference; fix offered at hand-off. |
| 1–4, 6–8 | PASS | Wind changes every shot and is readable; strong wind visibly curves the ball, uncorrected shots made 0/42 at score 16+; a simple correction rule made 8/8 (desktop) and 8/9 (phone); repeated shots from centre made 3/20 and 2/20; windsock, leaves and trees follow the wind; AIM updates live; no errors. | — |

Extra findings (not scored):
- On phone the message bubble covers the windsock for about 1s after a new wind appears.
- The aim-guide dots are faint on desktop.
- Ignoring the wind misses about 85% even at the start; a first-time player who skips the hint will miss their first shots.
- At top wind a good correction scores about 55–60%, because the HUD gives 8 directions and whole km/h.

**Hand-off:** final score 94%, one minor difference (small phone swipes can
shoot). Owner accepted it as is; merged to main on 2026-12-06 and live.

## REQ-3: Uttar Pradesh village setting

- **Date:** 2026-12-06
- **Requirement (owner's words):** "change the background of the game, behind
  the basket, do not show people, show a home from Uttar pradesh region, with
  trees and agricultural land around it, on left side of the court tie cows and
  baffoloes and on right kids playing, one in a while, few goats come inside the
  court but games goes smoothly, all this in natural cartoon style"
- **Status:** Live
- **Branch / PR:** https://github.com/Gprshty/hoop-dreams/pull/6

**Acceptance criteria**

| # | Criterion | Severity |
|---|-----------|----------|
| 1 | No crowd or stands: behind the basket there is a village home in Uttar Pradesh style (plastered brick house, flat roof, painted door and windows) | critical |
| 2 | Trees and farm fields surround the home and stretch to the horizon under an open sky | major |
| 3 | Left of the court: cows and buffaloes tied to pegs with ropes, gently moving (tail, head) | major |
| 4 | Right of the court: kids playing, animated | major |
| 5 | Every so often a few goats wander across the court and leave again | major |
| 6 | Goats never block or affect play: shooting, the ball, scoring and controls work the same while they cross, and the hoop stays visible | critical |
| 7 | Everything is drawn in one consistent, natural cartoon style that matches the player; animals and kids are recognizable on desktop and phone | minor |
| 8 | The game loads and plays with no errors on desktop and phone, and stays smooth | critical |

**Development:** replaced the arena with a village scene drawn in code in the
same 3D space as the court (`index.html`, "Village surroundings"): sky, fields,
home with shed, cot, hand pump and tulsi planter, trees, tied cattle on the
left, kids playing catch and rolling a tyre on the right, and goat herds that
cross every 18–30 s. Outdoor court slab; scene title given a dark pill.

**Round 1 — AGREED — 100%**

| # | Result | QA note | Developer response |
|---|--------|---------|--------------------|
| 1–8 | PASS | Home, trees, fields and sky read clearly with no crowd; cattle tied with ropes swish tails and graze; kids animate; goats appear at ~7 s, cross, leave and return ~20 s later; 9 of 9 shots during goat crossings went in (+2 each); 59.6–60 fps on desktop, phone and 320px; no errors. | — |

Extra findings (not scored), left as possible follow-ups for the owner:
- Phone: the cattle group looks cluttered (a tree trunk shows below the cow, hay overlaps a buffalo).
- Phone: one catch kid stands behind the cot so looks seated; the tyre kid overlaps the other kid.
- 320px: animals and kids are tiny (about 15–50px tall).
- 320px: the score bubble covers the top edge of the backboard for ~2 s (hoop stays visible).
- REQ-1 rule still holds: the bubble never overlaps the title, including at 320px.

**Hand-off:** final score 100%, no minor differences. Owner approved; merged
to main on 2026-12-06 and live.

## REQ-2: Behind-the-player view instead of side view

- **Date:** 2026-12-05
- **Requirement (owner's words):** "change perspective for gamer, player need to
  be in front of the basket and gamer needs to see player first from playing
  perpective and then basket, front view not side view"
- **Owner decision before coding:** draw the back-view player in code (same blue
  jersey, "PARMESHWAR" on the back, dark curly hair, white shoes, animated shot).
- **Status:** Live
- **Branch / PR:** https://github.com/Gprshty/hoop-dreams/pull/5

**Acceptance criteria**

| # | Criterion | Severity |
|---|-----------|----------|
| 1 | The camera is behind the player: the player is seen from behind in the foreground, facing the basket, and the basket is straight ahead in the distance (not a side view) | critical |
| 2 | The player looks like the same character from behind: blue jersey and shorts with white trim, "PARMESHWAR" readable on the back, dark curly hair, white shoes | major |
| 3 | Shooting is one smooth motion: crouch, jump with the ball over the head, release, follow-through, land; never two players or a jumping pose | critical |
| 4 | The ball flies away from the player toward the basket, getting smaller with distance, and goes through the hoop on a good shot (in front of the net, behind the front of the rim) | major |
| 5 | Controls still work: left/right moves, up/down aims, Space or tap shoots, hold to add power; aim guide shows where the ball will go | major |
| 6 | "You hooped it!" shows on a make, "Nice try!" on a miss, the score goes up by 2 on a make | major |
| 7 | The court reads as a real court in perspective (floor lines, paint, backboard and rim facing the camera) | minor |
| 8 | The game loads and plays with no errors on desktop and phone, and the player and basket both fit on a phone screen | critical |

**Development:** rewrote the game script in `index.html`. The camera now
stands behind the shooter; court, hoop and ball are laid out in 3D and
projected. The shooter is drawn in code from behind with a dribble, side-step
and a single crouch → jump → release → follow-through → land shot.

**Round 1 — AGREED — 100%** (17/17 weight)

| # | Result | QA note | Developer response |
|---|--------|---------|--------------------|
| 1–8 | PASS | Behind-the-player view from left, center and right; character matches; one player in every frame of the shot; ball shrinks and drops through the net; makes, rim/board misses and short misses work; score 0 → 2 → 4; no errors; player and board fit on phone. | — |

Extra findings (not scored), left as possible follow-ups for the owner:
- The AIM readout doesn't update while holding Up/Down on a keyboard (it did not before this change either).
- The aim guide doesn't show extra power while charging.
- Misses are harder to get than expected: many off-aim shots still go in off the backboard.
- On phone, during the gather the ball briefly overlaps the back of the head.
- On phone the message bubble sits just above the backboard with a few pixels to spare.
- Labels still say "2D" ("Hoop Dreams 2D", "2D COURTSIDE", page title).

**Hand-off:** final score 100%, no minor differences. Owner approved; merged
to main on 2026-12-05 and live.

## REQ-1: Score bubble covers the title on phone

- **Date:** 2026-12-05
- **Requirement (owner's words):** "On phone, the "You hooped it!" score bubble
  covers the "2D COURTSIDE · PARMESHWAR'S SHOOTAROUND" title at the top of the
  court. Fix it so they don't overlap."
- **Status:** Live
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
Owner approved; merged to main on 2026-12-05 and live.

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
