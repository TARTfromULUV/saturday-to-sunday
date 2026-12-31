# SportsCenter: Super Bowl week

Nobody played this week. There are two clubs left and one game, so the first two thirds of
the show look at it, a club at a time. It should feel like the night before. No scores from this week, because
there aren't any. The back third is the Pro Bowl: who made it, and when it's on.

1. `## Cold open`: `opening`, word for word, when there is one. Then the two names, and why
   you can't miss it.
2. `## How they got here`: from `superBowl.teams`. One club, then the other: the record, the
   loss that could have broken them (`defeats`), the playoff games that got them here
   (`playoffs`, with the scores). If they've already met (`metThisSeason`), that comes first.
3. `## The stars`: from `stars`, one or two a side, with the season they had. A star with
   `hurt` is a story: say so. The `CLIP`s, when you use them, are these players talking about
   the game ahead, never a claim about the result.
4. `## Where it’s won`: what each side does best against what the other does best, from
   `points`, `offenseRank` and `defenseRank` ("third-best offense in the league"). Two reasons
   for each club, said like you mean them. Then our `line` ("we make it Buffalo by three";
   never a sportsbook, never a tip). Don't pick a winner.
5. `## Who’s hurt`: from `hurt.stillPlaying`. Only who changes the game. Nobody on file, leave
   the part out.
6. `## Your team`: from `yourTeam`. When they are `playing`, this part is what the week means
   to them, and `hurt.yours`; the rest was told above. When they aren't, one or two lines: where their
   year ended.
7. `## The Pro Bowl`: from `proBowl`. The back third of the show, and a change of gear: hand
   off to it out loud ("Before the big one, the all-stars."). Nothing in `proBowl`, no part,
   and not a word about the Pro Bowl anywhere.
   - **When it's on, first and last.** From `onTv`: the day, the time, the network ("Sunday,
     three Eastern, on ESPN and ABC"). Say it as the part opens and once more as it closes.
     Only what `onTv` has: no city, no stadium, no format of the game.
   - **The rosters, quickly.** The AFC, then the NFC. Each conference's `quarterbacks` by
     name, then three or four of its `names`, with the club each plays for. A run, not a
     list read out: two or three names a line. `proBowls` is how many times he has made it
     ("his sixth"); `firstTime` is his first. One number from `season` at most, for one
     player a side.
   - `mostPlayers`: the club that sent the most, and how many.
   - `firstTimers`: one or two, a line.
   - `fromTheSuperBowlClubs`: they made it too. Name one or two and say they have a bigger
     game to get ready for. Don't say whether they'll play.
   - `yours`: the listener's own Pro Bowlers, by name. With `none`, one line: nobody from
     their club made it.
   - Do what `rostersAre` says. No votes, no snubs that aren't on file, no pick for who wins.
8. `## The cliffhanger`: back to the game that matters. The one question the Super Bowl
   answers.
