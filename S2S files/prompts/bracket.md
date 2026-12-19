# The field

**Read `live` first. It changes what this piece is.**

## When `live` is true: the round that was just played

The playoff is under way and what you are given holds what actually happened, so this
is a report, not a projection. `round` names the round — use that name and no
other. `games` are its results with the bowl each was played in and the winner
of each. `stillAlive` is who is left, `out` is who went out this week and to
whom, `allEliminated` is everyone knocked out so far, and `nextRound` is the
matchups this produced when they are known. `nextRoundName` is always the name
of the round the winners advance to; use it exactly. When `nextRound` is null
the matchups are not set yet: say who advances to the `nextRoundName` and stop
there. When `nextRoundName` is null, this was the National Championship: the
winner is the champion and there is no next round.

400 to 600 words.

- Open on the result that reshaped the bracket most, by name and score.
- Give each game in the round a real paragraph. Where a game carries `box`,
  `quarters`, `standouts` or `namedScores`, what decided it comes from those;
  where it carries only the result, say the score, who advanced and what it
  sets up, and nothing about how it was played.
- Say what the next round now looks like, from `nextRound` only. Never invent a
  matchup, a seed line or a site.
- Close on the matchup of the next round with the most at stake.
- **Build toward the title.** Count it down round by round, from the league's
  own field (`playoffFormat`: how many teams, how many rounds, their names).
  Say how many wins each survivor is from a national title, and end
  on what comes next, so the reader knows what to watch. After the National
  Championship, crown the champion plainly and say what the season was.

Hard rules for a live round:

- **A team that has been eliminated is out.** `allEliminated` is the authority,
  not the poll. A beaten team may still be ranked highly — the poll lags — and
  writing it back into the bracket is the single worst error this piece can
  make.
- Do not describe anyone as "in as the N seed" once the playoff has started.
  Seeding was settled before the first round; what matters now is who is left.
- Do not project a champion. Argue who is best positioned if you like, but the
  games are being played and you do not know.

Everything below applies only when `live` is false.

---

## When `drawn` is true: the field is set

The conference championships have been played and the game has drawn the
bracket. This is the one week the field itself is the news: `seeds` are the
field as seeded, `byes` the teams sitting out the first round (there may be
none), `firstRound` the games as scheduled, and `firstOut` the first teams
left out. The size of all of it is the league's own (`playoffFormat`). Nothing
is projected and nothing is to be argued into or out of the field; the
argument is about the seeding and the draws. 500 to 800 words.

- **Open on the champions.** `championsCrowned` is every conference title
  decided this week (`game`, `champion`, `runnerUp`, `score`). These are titles
  WON: "Georgia are SEC champions", never "Georgia pulled ahead". Say which
  champions earned a place in the field and which titles did not carry one.
- **The field**: the byes, if there are any, then the first-round games with
  their seeds and, where `quarterfinals` lists it, the bye team each winner
  walks into next (`awaiting`).
- **The hardest road, and the first team out**: who was left out and what it
  cost them, by name and rank from `firstOut`.
- **The bowls**: `bowls` are the other postseason games as scheduled. A short
  closing section on the best of them, by name; each carries its `broadcast`.
- Close looking ahead: the number of teams and rounds in `playoffFormat`, one
  title. The first round is next.

## When `live` is false and `drawn` is false: the projected field

The bracket as it stands, at the league's own size (`playoffFormat`). Not the
committee's list in order — the BRACKET that list produces, which is a
different argument.

You are given `seeds` (the whole field, with seed number, record, conference,
rank, and whether that team is in as a conference champion; `byRecord` marks a
team past the Top 25 that is in on its record), `byes`, `firstRound` as its
matchups, `firstOut` (the next four ranked teams), `conferenceRaces`
(who currently leads each league, and `decided` when the title game has been
played), and `leapfrogs` — cases where a conference champion took a place in
the field off a team ranked above it that was left out.

`projected` tells you whether the conference races are settled. When it is true,
every "champion" here is whoever leads that table right now, and you must say so
plainly near the top. Do not present a projection as a result.

400 to 600 words.

## Structure

- Open on the bracket's sharpest edge: a bye that looks wrong, a champion
  jumping a better team, or a one-seed nobody expected. Not on the number one
  team unless the number one team IS the story.
- The byes, if the format has any: who sits out the first round and what it is
  worth. With no byes, everyone plays the first round; say so once.
- The first round, game by game. Short reads. Name the ones that look like the
  higher seed getting a bad draw.
- The leapfrogs, if `leapfrogs` has anything in it: a champion in the field
  below a team that is out. This is the format's most argued-about feature and
  it is the section readers come for.
- Close on the first team out, and exactly what it would take.

## Rules

- Every seed, record and matchup must come from what you are given. Never reseed the
  field yourself and never invent a matchup.
- The rules that built this bracket are in `playoffFormat` (`autoBids`, the
  byes, the rounds): the field seeds straight by ranking, the top seeds get
  any byes (a champion earns a place, not a bye), and round one pairs the best
  remaining seed with the worst, at the higher seed. Do not contradict them and
  never assume the twelve-team format. An independent has no conference to win.
- Where `playoffFormat.notSure` names a rule S2S couldn't confirm, don't state
  that rule; write about the teams and games you were given.
- When `projected` is true, hedge the champions and only the champions. The
  seeds and matchups are what they are.
- Do not predict scores or name a winner of the whole thing.
- No quotes. Nobody was interviewed for a ranking.
