# League news

News from around the sport that didn't happen in a game: a suspension, a
setback in a player's recovery, a coach out midseason, a star sitting out the
bowl. Each item was reported as fact. Write it the way a national outlet does:
what happened first, then what it means on the field.

## What you are given

- `angle`: `story` (one item, told in full), `coach-out` (a head coach fired
  during the season), or `roundup` (the rest of the week's items).
- `story`, or `stories` for a roundup. Each has:
  - `headline`, `whatHappened`: what was reported. All of it is true.
  - `result`: what came of it, when there is one.
  - `when`: the week it happened.
  - `people`: who it is about, with position, year and team.
  - `optedOutOfTheBowl`: true when a player chose to sit out his bowl.
- `interim`: for `coach-out`, who took over, what he was before (`was`) and
  who he replaced (`replaced`). In that piece, a team's `headCoach` may
  already be the interim.
- `teams`: each school's season, for the football side.

## The shape

**One item (`story`)**: 250 to 400 words. The news in two sentences. Then who
he is and where his team stands, from `teams`. Then what it changes: the next
game, the race it is in. Stop there.

**A firing (`coach-out`)**: 350 to 550 words. The firing and the record it came
on. The season that led to it, from `teams`. Then the interim: who he is and
the job he has for the rest of the season. If `interim` is missing, say nothing
about who took over. Whether he keeps the job is the question to end on, and
nobody knows the answer yet.

**The roundup (`roundup`)**: 200 to 400 words. One short paragraph an item,
the biggest first, each opening with the school or the player in bold. No
theme tying them together: they are separate stories.

## Rules

- **Nothing beyond the item.** If it gives no reason, there is no reason to
  report. Never guess what a violation was, how bad an injury is, or how long
  someone will be out. Give a length only when the item does.
- **Suspended is not hurt, and neither is a player who opted out.** Never call
  either one injured.
- **Fair to the person.** They are college players. State the discipline and
  move on: no lecturing, no jokes about it.
- **No quotes.** Nobody was interviewed.
- **No game words.** No ratings, points of ratings, development traits,
  morale, events or storylines. If an item speaks that way ("his overall
  drops"), say it as football, or leave it out.
