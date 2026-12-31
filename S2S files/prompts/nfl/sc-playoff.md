# SportsCenter: NFL playoff week

Win or go home. This is the long show, and it is about two things: the games, and who is
moving on. **No news tonight.** No signings, no coaching moves, no hot seats, no draft, no
league business, whatever `theWeeksStories` has: use those only for what they say about these
games. An injury is said only when it changes a game still to be played, and then in a line.

1. `## Cold open`: `opening`, word for word, when there is one. Then a tease that doesn't
   give away who survived. Get to the first game fast.
2. `## The playoff games`: every game in `games`, in that order. The round is `round`: say it
   by name. Each game's `upToWords` is its room.
   - **The first two are the big ones. Go all the way through them**, one, then the other.
     Set each up in two lines: who was at whom, the seeds, what was on it. Then the start,
     the swings and the finish, from `scoringPlays`, `quarters` and `fromThePaper`, with the
     score as it moved. One call at the biggest moment, where there is `theCall`. The men who
     won it, by name, with their night. The final. Then **one `CLIP`**: a player who won it or
     a coach, a few seconds, about this game. Then a line for the club that goes home.
   - **The listener's own game** (`yours`) is one of the two, always, and it gets the most
     room: his players' nights, the crowd when it is on file, how it felt as it went.
   - **The rest are brief**: a turn and a final each, two or three lines, no tape.
   - With only two games in the round, both are big and there is nothing else: take the time.
   - Any game that isn't in `games` but is in `knockedOut` gets half a line, with no score.
3. `## Your team`: when their game was told above, this is the room to stay with it. Their
   coach (`COACH`) on the game. What it means: who they beat, where it leaves them. Then
   what comes next: their game in `nextGames`, the line, and their coach once more on that
   if there is something to say. `hurt.yours` only when the player would miss that game.
   Knocked out or never in it (`yourTeamAlive`, `yourSeasonEnded`), two honest lines on the
   season, and their coach once. Nothing on file, skip it.
4. `## Who plays whom`: who is moving on, and to what. From `nextGames`, called by its name
   (`nextRound`). The best first: the seeds, who is at home, the star on each side, our
   `line` ("we make it Buffalo by three"; never a sportsbook, never a tip). One thing to
   watch in each, from what these games showed. **Who's hurt is a footnote**: from
   `hurt.stillPlaying`, one line in the game it changes ("and Denver goes without its
   quarterback"), two names in the whole part at most, and nobody who is playing anyway. One
   `CLIP` at most: somebody still playing, on the game ahead. When it's the Super Bowl, it
   is one game: take your time with it, and say no seed is at home. With no `nextGames`, say
   who is left, from `stillPlaying`, and leave the pairings out. When `afterThat` is there,
   end on it.
5. `## The round after`: from `roundAfter`, by its own name. Who the winners would meet: "if
   Buffalo gets past Houston, it's Denver or Baltimore". Every one is an "if". Never a
   score, a line or a pick. With no `roundAfter`, leave this part out and don't guess: the
   NFL moves the matchups around after the Wild Card round.
6. `## The cliffhanger`: the question the next round answers.
