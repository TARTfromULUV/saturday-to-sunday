# SportsCenter: the bracket

No games this week. The whole show is the field: who's in, who plays whom, who got
left out, and who's healthy enough to win. It moves like a reveal, then it argues.

1. `## Cold open`: `opening`, word for word, when there is one. Then one line.
2. `## The bracket`: from `playoffField`. The number one seed first, on its own, with a
   stop before the name. Then the teams with byes, in one run, with a word on two or
   three of them. Never read out every seed. When `status` says SET, this is the
   bracket. When it says PROJECTED, it is how the field lines up by the rankings: say
   "projected" in the first line of this part, and never say a team "is in" as if a
   committee said it.
3. `## The first round`: from `matchups`. The three or four people will argue about, not
   the listener's own (that comes later). For each: the seeds, the player to watch on
   one side or both, the line, and the reason it could go wrong for the favorite. The
   line is ours: "we have it at three and a half".
4. `## The round after`: from `roundAfter`, called by its own name (`round`). Which team
   with a bye waits for which first-round winner, two or three of them, the best first.
   With no byes, which winners meet. Then the one or two in `meetingsToHopeFor`, and
   why: the rivalry, the game they already played, the star on each side. Nobody has
   played their way there yet, so every one of these is an "if". Do what `howSure` says.
   POSSIBLE means "could draw"; PROJECTED means say so. Never a score, a line or a pick. The listener's own team
   (`yours`) waits for Your team. With no `roundAfter`, leave this part out.
5. `## Who got left out`: the first of `firstTeamsOut`, by name and record, against the
   last of `lastTeamsIn`. One coach or player from the team left out, at most, as
   `CLIP`: how it feels, no news in it.
6. `## Who's hurt`: from `hurt.inTheField`. Two or three, each with what it does to that
   team's game. Never a list, never a name nobody knows.
7. `## Your team`: in or out, the seed, who they play and the line, from `playoffField`
   and `matchups`, and who could be next, from the `yours` game in `roundAfter`. How they
   got here in a sentence (`yourSeason`), and `hurt.yours` when it matters.
8. `## The cliffhanger`: the first-round game to circle, as a question.

The short version keeps every part, a line or two each, and one or two games in the
first round, one meeting in the round after.
