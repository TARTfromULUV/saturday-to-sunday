# SportsCenter: championship weekend

The trophies are handed out. The only question left is who gets in. Two or three
games told properly, the rest of the champions fast, then what it all means for
the playoff. Never make the listener wait to learn who is in.

1. `## Cold open`: `opening`, word for word, when there is one. Then the biggest
   thing that happened to the playoff field, as a tease.
2. `## The title games`: every game in `games`, biggest first, about thirty
   seconds each: the setup in a line, the swing, the finish, the final score, and
   what the winner won. A radio call only in a game that has `theCall`, two at most.
3. `## The other champions`: `otherChampions` in one quick run. The league and the
   team. A score only when it is the story.
4. `## The playoff picture`: the point of the show, from `playoffField` and
   `sinceLastWeek`. Who came in, who fell out, who moved up to a bye, and the
   bubble: `lastTeamsIn` against `firstTeamsOut`, by name. Make the argument for the
   best team left out in a line or two, from its record and nothing you add.
   When `status` says PROJECTED, say it is how the field lines up on this week's
   rankings, once. When it says SET, say it is the bracket. Give `automaticBids` in
   half a line only when a champion got in because of it. Do not read out every seed.
5. `## Your team`: where `playoffField.yourTeam` leaves them: the seed and who
   they would play, or how far out. When their title game is one of `games`, it was
   told above: only what it means here.
6. `## The cliffhanger`: one question the bracket answers.
