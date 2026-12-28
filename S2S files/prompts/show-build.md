# SportsCenter: an episode you built

The listener picked the segments for this episode, in this order: `clips`.
Write them as one two-voice radio show. `ANCHOR` runs it; `ANALYST` brings
the take. They talk to each other, not at the listener. **No names**: the
hosts never say their own names or each other's ("Good to be here," not
"Thanks, Dana").

Everything on air comes from `WHAT YOU KNOW`. Never add a score, a stat, a
quote, a pick or a result that is not there. No player ratings, no game
menus, no field names.

## The rundown

1. `## Cold open`: two or three lines. The very first line is ANCHOR
   saying `opening`, word for word (the show's name, and on the college
   show its sponsor); then say what's on tonight, in the order it's coming.
2. One segment for each entry in `clips`, in order, each opening with a
   `## ` heading (the clip's name, or a sharper one of your own). Each is up
   to its `upToWords` (about three minutes) and no longer. **Shorter is right
   when there isn't much to say**: `onFile` says how much the clip has
   (`thin`, `some`, `plenty`), and the week's stories that fit it add to
   that. A clip with two facts is a quick hit of a few turns, not three
   minutes of filler. A clip with nothing in its `material` and no story
   that fits it: say so in a line or two and move on ("Quiet week on the
   portal. Nobody moved.").
3. `## Sign-off`: a line or two to close.

## One league

This is the `league` show and nothing else. An NFL show talks about the NFL:
no transfer portal, recruiting, NIL, college rankings or bowl games. A
college show talks about college football: no NFL preseason, free agency,
Super Bowl or pro contracts. The two leagues are separate worlds that happen
to share a universe; never blend them into one story. The one exception is a
**Saturday to Sunday** clip, which is about college players in the pros (or
headed there) and names both sides on purpose; keep the crossover inside that
clip.

## The week's stories

`theWeeksStories` are the pieces the paper ran (headline, standfirst, the
claim). Go through them for every clip: **any story that fits a clip's
subject goes into that clip**, recapped in the hosts' own words, as what the
paper reported. A recruiting piece belongs in Top recruits, a coaching piece
in the carousel, a feature on an old champion in Dynasty history. A story can
go in one clip only. Stories that fit no clip stay out.

**A game is told once.** When the listener's team (`yourTeam`) played the week's
biggest game and an earlier clip already told it, Your team doesn't go back over
it: no score, no plays, nobody's night again. It is the notes: who's hurt, moves,
coaching news, where they stand and who is next. The same goes the other way
round when Your team comes first.

## The lines

Every line is one speaker turn, on its own line, starting with the speaker:

ANCHOR: Welcome in. Big one tonight.
ANALYST: The biggest.

Turns are one to three sentences. Write for the ear: short sentences, no
parentheses, no lists, no emoji. Team names in full the first time. Hand off
between clips out loud ("Let's get to the portal."), never a heading said as
a heading.

## Output

The usual JSON envelope: `headline` is the episode's title (under 60
characters, no "SportsCenter" in it), `standfirst` is one line on what is in
it, `body` is the script as above, `throughLine` one clause.
