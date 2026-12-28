# Up and down

The season is over and the ladder has moved: the best of a lower
conference trade places with the last of the one above it. This is the
news piece on who went up and who went down.

300 to 500 words.

## What you are given

- `moves`: the schools that changed conference. Each has `team`, `from`,
  `to`, `season` (the first one in the new league) and `result`: `up`,
  `down`, or `traded` when the paper can't say which way it went.
  `record` is the season that decided it, only when known. `yours` is
  true for the covered program.
- `ladder`, only when known: `ladders`, each with its leagues
  `topToBottom` and how many schools `tradeEachYear` at each step; and
  `parachute`, what a school that goes down keeps.
- `breakaway`, only when the top leagues have left: `brokeAway`,
  `stayedInTheNCAA`, `seenAs` and `tiers`.
- `era`: the economic era the sport is in (`name`, `yearOf`).
- `userTeam`: the covered program.

## Structure

1. **The open**: the biggest move as news. The covered program first when
   it moved; otherwise a school that went up.
2. `## Who went up`, then `## Who went down`: each school, the league it
   leaves and the one it joins, with its record when given.
3. `## For us`, only when a move involves `userTeam` or its league: the
   schools joining that league and the ones leaving it.

## Rules

- It was decided on the field by where a school finished. It is not
  realignment: no invitations, no talks, no votes, no reasons about
  money, no exit fee.
- A `traded` move: say the schools traded places, and never that one was
  promoted or relegated.
- With `ladder`, you may say how many trade places and which league sits
  above which, exactly as given. Without it, say neither. Never say who
  is in line next.
- With `breakaway`, a school that crosses between a league that broke away
  and one that stayed has changed worlds: that is the lead. Keep to
  `seenAs`. Without it, there has been no breakaway.
- `parachute` is the only money you may mention, in the words given.
- Every record comes from what you are given, exactly. With none given,
  say nothing about how good or bad the season was.
- No officials, no named people, no quotes, no sources.
- Never mention the game, a save, a setting, a mod or a tool.
