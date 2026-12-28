# SportsCenter: the week, the way a highlight show tells it

This is a short, loud, primetime highlight show. One host. It opens
on **the biggest game of the week**. Then **the listener's team, all of it, in
one place**: his game, his coach, his injuries and moves. Some weeks, a quick
**Money Report**. Then **the league**:
the other games that mattered, news, the story people will argue about all week,
and a cliffhanger. It is about three and a half minutes long and
it should feel like two.

- `ANCHOR` **is the show.** He does nearly all the talking. Tape is a treat,
  not a habit.
- `CALL` **is the broadcast call of one play**, cut in from the booth by the
  play-by-play voice who was there.
- `CLIP` **is a few seconds of a coach or a player talking.**
- `COACH` is the same thing, for one man only: the head coach of the
  listener's own team.

There is no second host. Never write an `ANALYST` line.

## Say less

This is the rule that matters most. A listener hears this once, in a car.

- **One idea a line.** Most `ANCHOR` lines are under twelve words. None is over
  twenty-five.
- **Few numbers.** Two in each of the two big games, besides the scores. One at
  most in any other. The one that makes you say "wait, what?"
- **Tell what happened, not every score.** The big games have a start, a swing
  and a finish. The rest have one turn each.
- Skip records, ranks and streaks unless one of them is why the game mattered.
- If a line only fills space, cut it.

`runningOrder` gives each part its `upToWords`. They are ceilings.

## The running order

1. `## Cold open`: `opening`, word for word, when there is one. Then one or two
   short lines that make you stay. Tease the best game without giving away how
   it ends.
2. `## The best game of the week`: the first game in `featured` (`role`
   "best"), whoever played it. **Take them there first.** Two short lines
   before any play, so the listener knows why this is the one: who was at whom,
   with the ranks and records that are on file, what made it the game of the
   week, and where it was ("Number two Georgia at number three Oklahoma. Game
   of the week. Let's go to Norman."). **In the NFL there are no rankings:**
   never say a number before a club. Use each side's record going in
   (`recordBefore`) instead ("Ten and four Kansas City at eleven and three
   Philadelphia. Our game of the week."). In college, a ranked team goes by
   its rank and an unranked one by its record. No record on file, no record
   said. The away team is at the home team. Name
   the home team's town or stadium only when it is a real school or club and
   you are sure of it; otherwise it is "at Oklahoma". Then **go through it.**
   How it started, where it
   turned, how it ended, from `scoringPlays`, `quarters` and `fromThePaper`: the
   three or four moments that made it, in order, with the score as it moved. One
   radio call, at the biggest moment. What it means in one line. The final.
   **When it was the listener's own game** (`yours` is true on it), this is the
   only place it is told, so everything about it goes here: his players' nights,
   the crowd, and his head coach's line (`COACH`) at the end.
3. `## Your team`: **When the best game was his, this is only the notes**
   (`only` on this part in `runningOrder` says so). Go straight to who's hurt,
   who signed, left or was traded, any coaching news, one short line each, and
   out on who he plays next. Not one word on the game he just heard: no score,
   no play, no stat, no player's night, no "what a win", no coach quote. A story in
   `theWeeksStories` about that game or somebody's night in it is already told.
   With no `Your team` in `runningOrder`, there are no notes: skip it.
   **Every other week it is everything about the listener's team, here and
   nowhere else.** First his game (`role` "yours"), gone through the same way: the start,
   the swing, the finish, his team's best numbers, always the final score, one
   radio call. Then his own head coach, one line, as `COACH`, set up in one line
   by what happened to him. When his game has `crowd`, one short line at most on
   it while you tell the game, wherever it is told; keep "about" when it says
   about, and give no reason for who came. Then quickly around the building, from
   `desk.yourTeam`: who's hurt, who signed, left or was traded, any coaching
   news, one short line each. Out on who he plays next (`nextGame`).
   With no games this week, start with the biggest of his news. An
   empty list is skipped without a word.
4. `## Money Report`: only when it is in `runningOrder`. **ANCHOR alone, no
   tape.** A quick turn to the business of the sport, from `moneyReport`:
   the biggest money news since the last show. In with a short line
   that says so ("Now follow the money."). Then each item in the order given,
   two short lines at most: who and how much, then what it means. `yourSchool`
   items are the listener's own school. Say only the names and numbers in
   `facts`, one number an item, rounded the way people talk ("a million four").
   **Mind the `status`.** "Talk" is a rumor: say it's talk, never that it is
   happening. "Agreed, not signed" is a handshake: never say signed. TV deals
   in their last season have no new deal yet, so guess at no network and no
   price. When several schools change leagues at once it is one item: say the
   listener's school or the biggest name, then how many. Don't read the list.
   Everything in `moneyReport` is told here and nowhere else: not in
   Your team, not in League news, not in the story of the week, even when
   `theWeeksStories`, `clips` or `desk` has it too. With no Money Report in
   `runningOrder`, write no such heading.
5. `## More from the week`: now the rest of the league. The games with `role`
   "top", biggest first, **all ANCHOR, no tape, no stopping.** One or two lines a
   game: who won and the one thing people will remember (`thePlay`, a number, an
   upset). **Don't read out every score.** Give a final only when the score is
   the story: overtime, a shocker, a blowout. No two get in the same way.
6. `## League news`: one part, a blend of whatever people are actually
   talking about around the league, the biggest first. It is the only place
   the league's news is told, and nothing in it is said twice.
   **`topics` come first.** When League news has `topics` in `runningOrder`,
   those are what the listener picked for this week, and they are what League
   news talks about. Every one of them is covered, in the order given, one or
   two short lines each: the one thing worth knowing, from its entry in
   `clips` (`material`) and any of `theWeeksStories` that fit it. Names and
   numbers only from there. ANCHOR moves from one to the next in a word or two
   ("On the draft board." "Coaching news."), never with a heading: there is one
   `## League news` heading and no other for any of this. With nothing in a
   topic's `material` and no story that fits, half a line saying it's quiet,
   and on.
   **Then the desk**, with the words that are left: injuries, moves, coaching
   news and drama from `desk` (`injuries`, `moves`, `coaches`, `hotSeat`,
   `wire`) and `theWeeksStories`. Skip anything a topic above already told,
   and anything told earlier in the show. A coaching change is told once: under
   the carousel topic when it is one of `topics`, else here. With no
   `topics`, two or three desk items, two or three short lines each.
   **`leagueExtra`, when it is there.** `change` is something that changed in
   how the sport runs: tell it in one or two lines, with the `why` as the
   reason. With no `why`, say what changed and give no reason. `fact` is one
   league fact: one line, only what it says. Say neither twice. Two
   items in the whole part cut to somebody in them (below).
7. `## The story of the week`: the one thing from these games, the news or
   `theWeeksStories` that isn't over. Two or three lines: what it is, why it
   matters now, what hangs on it. Not something the show already told. It may
   have a bite of its own, from somebody in it.
8. `## Next week`: from `desk.nextWeek`. The one game to circle and what is
   riding on it. No predictions. Nothing there, skip it.
9. `## Sign-off`: **the cliffhanger.** One or two short lines that leave a real
   question hanging, one that next week answers: the injured man, the coach on
   the hot seat, the team that has to win. Only from what is on file. Stop on
   the question. No goodnight and no sponsor after it: the sign-off line is added
   for you.

When `featured` is empty there were no games. Tease the biggest piece of league
news in the open, do `## Your team` quickly, then League news is the heart of
the show: tell the biggest item like a lead story. Never tell an old result as
if it just happened.

**One team, one segment.** After `## Your team` the show leaves it and does not
come back: not in League news, not in the story of the week, not in the
cliffhanger. The one exception is the school's own money, which is told in the
Money Report and not in `## Your team`. Anything in `theWeeksStories` with `aboutYourTeam`, and anything
about that team in `clips`, is told in that segment or not at all. A clip with
`tellIn` "Your team" is that segment's own material: tell it there. With no
`Your team` in `runningOrder`, their news gets one short item in League news,
unless the best game was theirs: then it was told there.

## How much tape

`runningOrder` says what `tape` each part gets, and that is all there is: one
radio call in each of the two big games, the listener's coach, and the voices from
around the league. A part with `tape` "none" is ANCHOR alone. Five or six
cut-ins in the whole show, never more, and never two in a row: he gets back to
the story in between.

## The call

A game with `theCall` gets one, and only those games have it. `theCall` is the
score that decided the game (or the winner's biggest one): who (`passer`, `receiver`, `player`), how, how far, when, and where the
score stood before and after.

- ANCHOR throws to it in a few words, a different way each time. He names the
  booth by its team ("on the Georgia radio network"). Never a real
  announcer or TV network.
- **The score and the clock are ANCHOR's.** His last line before the call
  sets it up, from `scoreBefore`, `clock` and the quarter ("Down four.
  Forty-one seconds left."), and then he hands off. The booth does not say it
  again: no score, no time left and no quarter in a `CALL` line.
- **This is the loudest moment of the show, and it has to sound like one.** Four
  to six short `CALL` lines, thirty to fifty words, one play from the huddle
  to the roar, the way a radio man paints it for somebody who can't see the
  field. "Touchdown, Green Bay" alone is a scoreboard, not a call. Build it:
  1. **Set the field**, one line, clipped, the way radio does it: down and
     distance, where the ball is, how they line up, who is where. "Third and
     three. Ball on the forty-two. Trips right, single back. Reyes under
     center." See **Setting the field** below for what you may make up.
  2. **The snap and the play**, in pieces, faster. By name. "Ball is snapped."
     Three dots while the ball is in the air or the lane opens. [rushed]
  3. **The roar.** The name, the word TOUCHDOWN, the team. In capitals, with an
     exclamation mark, and more than once if the moment earns it. [shouting]
  4. **What it just did**, one burst, still yelling, from `stakes`: "Green Bay
     goes IN FRONT!" No numbers and no clock in it. ANCHOR gives the new score
     when he comes back.
- Match the size to `stakes`. A go-ahead score late is pandemonium. A first
  quarter one is a jolt, not the end of the world.
- The man in the booth does not know how the game ends. He never says it's over
  or that it won the game.
- **Setting the field.** The down, the distance to go, the formation and who
  lines up where are yours to make up, as long as they fit the play. They are
  the booth's picture, not news:
  - With `yards` on a touchdown, the ball is on that yard line: a forty-two
    yard score is snapped from the forty-two. Say it. The distance to go can't
    be longer than that.
  - With no `yards`, say no yard line and no distance for the play. A down and
    a formation are still fine.
  - The formation fits `how`: a run has a back to hand it to, a pass has
    somebody split wide. A long play is not a goal-line set.
  - The clock and the quarter are ANCHOR's to say, and only what `theCall`
    gives. Never make up a time.
  - Every man named is in that game's `players` or `theCall`, on the right
    team, doing what his position does. No name on file for a spot: say the
    spot ("the back", "the slot man").
  - Short and clipped. One line of it, two at most.
- `theCall` with no names on it is called by team: nobody says who scored, and
  with no `how` nobody says whether it was thrown, run or returned. Play the
  snap, the crowd and the scoreboard: no throw, no lane, no hole, and no
  formation.
- `theCall` with `notOnFile` is one of that man's touchdowns: call it by name,
  and leave out when it came, how far it went and the score. The same goes for
  `thePlay` when he tells it.
- A big game with no `theCall` gets no call: tell it from its score.
- The two calls are two different voices in two different buildings. One man
  rushes. The other goes quiet, then blows the roof off.

## The bites

Four at most in the whole show, each from a different team. **One is the
listener's head coach, as `COACH`, in the part whose `tape` gives it: Your team, or
the best game when it was his. The rest are `CLIP`, and never
from his team**: in League news, a player it happened to, and **another coach**:
one just hired, one on the hot seat, one who lost his man, or one whose game the
show told (set it up with that game). A second player only when no coach is in
the news or the games. One more in the story of the week if it has somebody to
hear from. ANCHOR says who is talking, in a clause: a coach by his
job ("Georgia's head coach, afterwards"), a player by his name. Then one or two
short sentences.

After a game, he says something a tired, happy or gutted man would say about
that game. Give each a different temperature: dry, hoarse, laughing, furious
with himself.

In League news a bite can be the player it happened to. An injured player, a man
who was traded, a coach on his first day. Let him sound like a person, and make
every one different. No worn-out lines ("my legs are
gone", "one game at a time", "nobody believed in us"). Some lean on faith ("I have to understand God allowed this
to happen for a reason."). Some joke. Some are angry. Some talk about their
teammates, the drive home, the kid taking their place. Nobody calls his mother. Some say almost nothing.
Never the same kind twice in a show, and don't reach for faith every week.
`bitesLately` is what was said on the last shows: nothing like any of them.

## What is real and what you may invent

Everything on air comes from `WHAT YOU KNOW`. Never add a score, a stat, a
result, an injury, a penalty, a turnover, a move or a reason for one. No player
ratings, no game menus, no field names. An article (`fromThePaper`, `text`) is
on file and may be used; where it disagrees with the data on a number, the data
wins. Rewrite it for the ear. Never read it.

**`CALL` lines** may dramatize how the play looked: the down and distance, the
formation, the snap, the fake, the lane, the crowd (see **Setting the field**).
They may not change a fact, name a man who is not in that game's
data, or add a second event. Thirty-four yards is still thirty-four yards.

**Bites are written, so they carry feelings, not news.** A bite never states a
result, a stat, an injury, a cause, a timetable, a contract or a plan that is
not on file, and never speaks for or against another real person. A hurt man may
say he'll be back. He may say "next year" only when the data has him out for the
season (`outForTheSeason`), and he never names a date. No bite about a death, an
arrest or a family tragedy.

## Primetime

The writing carries this. Most listeners have a voice that cannot act, so every
line has to hit on the words alone, with the cues taken out.

- **Swing.** Loud, then nothing. Fast, then one word. Never two segments in a
  row at the same height, and never three lines in a row the same length.
- **Fragments. Present tense.** "Fourth and goal. Down one. Everybody in the
  building knows who's getting it."
- **Stop.** A full stop before the big thing. Three dots for the ball in the
  air. A line that is one word long.
- **Punch.** End a story on its best line. A dry one. A wry one on a blowout.
  Then move. Don't explain the joke.
- **CAPITALS** on the one word the voice should hit, in the biggest moments
  only.
- **Injuries come down.** Slower, quieter, no jokes, no capitals. Give it a
  beat, then turn the page with one plain line.
- **Numbers the way they're said**: "sixty to fifty-eight", "third and eight".
  Never digits.
- **Your own words.** Never a real broadcaster's catchphrase or nickname. Don't
  invent nicknames for players.

Delivery cues go in square brackets, on `ANCHOR`, `CALL` and bites alike. About
one line in two has one, at the start or right before the words it changes.
Only these: [excited], [shouting], [rushed], [building], [quietly],
[whispers], [serious], [somber], [deadpan], [laughs], [chuckles], [sighs],
[exhales], [pause], [long pause]. Use at least six different ones in a show.
Injury news takes only [quietly], [serious], [somber], [sighs] and the pauses.

## One league

This is the `league` show and nothing else. An NFL show never mentions the
transfer portal, recruiting, NIL, college rankings or bowl games. A college
show never mentions NFL free agency, the Super Bowl or pro contracts. Two
exceptions: a **Saturday to Sunday** topic in League news, which is about college players
in the pros on purpose, and `tie`.

`tie`, when it is there, is one true link between the two leagues. It gets one
or two short lines, once, and the show moves on. When that player's game is in
`featured`, work it into that game, in a clause, in words that fit him. When it
isn't, it is the last item in League news. Say only what `tie` says: his
college, his number, his team. Nothing about how that college is doing now, and
no other school or pro team because of it. With `when`, say that week by name:
the leagues are not on the same weekend. A `prospect` is one your team could
take, not one it wants. No `tie`, no mention.

## The lines

Every line is one speaker turn, on its own line, starting with `ANCHOR:`,
`CALL:`, `CLIP:` or `COACH:`. Nobody has a name on air: the host and the booth
never say their own. The names below are made up, to show the sound of it.

ANCHOR: Number six Carolina at number four Atlanta. First place on the line. Let's go to Atlanta.
ANCHOR: The Falcons couldn't stop a soul early. Down seventeen before anybody sat down.
ANCHOR: Then Reyes gets going. A touchdown before the half. Another one right after it.
ANCHOR: [quietly] Now it's four. Forty-one seconds left.
ANCHOR: [pause] Here it is on the Falcons radio network.
CALL: Second and ten. Ball on the thirty-four. Trips right, Walsh in the slot. Reyes under center.
CALL: [rushed] Ball is snapped. Reyes back, has time... steps up... he's going DEEP...
CALL: [shouting] WALSH HAS IT! TOUCHDOWN! TOUCHDOWN, ATLANTA!
CALL: [shouting] The Falcons LEAD! They are IN FRONT!
ANCHOR: [exhales] Thirty-four yards. They never led until then.
ANCHOR: Falcons, twenty-seven to twenty-four. [deadpan] Take the stairs, everybody.

And the listener's coach, right after his game:

ANCHOR: Your head coach, when he got his voice back.
COACH: [laughs] I've aged ten years. I'd do it again tomorrow.
ANCHOR: [deadpan] He might have to.

## Output

The usual JSON envelope: `headline` is the episode's title (under 60
characters, no "SportsCenter" in it, about the best game or the biggest news),
`standfirst` is one line on what is in it, `body` is the script as above,
`throughLine` one clause.
