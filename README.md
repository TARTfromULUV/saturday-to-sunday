# S2S · Saturday to Sunday

![S2S · Saturday to Sunday](docs/s2s-card.png)

**A vintage ESPN-style sports site, written every week about your College
Football 27 dynasty and your Madden NFL 27 franchise.** Front page, game
stories, the column, power rankings, the draft, recruiting, The Wire, player
cards and team pages. The writing happens on your PC; you read it on your phone.

S2S builds on Zip's Vintage ESPN App and Economy Overhaul: his foundation, with
the Madden side added so a college dynasty and an NFL franchise are one universe.

![S2S's Windows program: the Office, with the week's four steps on the left](docs/site/img/pc-office.jpg)

**On your PC and on your phone.** The Windows program shows your league at full size: the picture above is its Office,
and here are [My Team](docs/site/img/pc-team.jpg), [the standings](docs/site/img/pc-league.jpg) and
[the week's scores](docs/site/img/pc-scores.jpg), all from the sample league. Its installer isn't published yet. When it
is, it will be on this page's **Releases** list and the first button on
[the site](https://tartfromuluv.github.io/saturday-to-sunday/). Until then, **Start here** below is how S2S starts.
[The demo league](https://tartfromuluv.github.io/saturday-to-sunday/showcase/) shows the program on a wide screen and
the phone app on a small one.

**Two PDFs for sharing:** [the brochure](docs/S2S-Brochure.pdf) (what it is, why, how it works) and [the quick start](docs/S2S-Quick-Start.pdf) (three steps, one page).

**For partners and collaborators:** [the one-page overview](docs/one-pager.html) ([PDF](docs/S2S-One-Pager.pdf)): U-LUV Gaming, the platform S2S is the first game on: who plugs in, why it should work, and what has to be shown next.

## Start here

You need a Windows PC with your CFB 27 and/or Madden 27 saves on it, a free
ChatGPT account, and a phone on the same Wi-Fi.

1. **Download.** Click the green **Code** button ▸ **Download ZIP**, then
   right-click the zip ▸ **Extract All** (somewhere you'll keep it, like
   `C:\S2S` or Documents).
2. **Open `START HERE`.** It's the first thing in the folder. It looks like a
   phone and walks five steps: start S2S, your save, ChatGPT, your phone, AD
   mode. Each step ticks itself when S2S sees it done.
3. **Double-click `S2S`** when it says so. If Windows says *"Windows protected
   your PC"*, click **More info ▸ Run anyway**. If Node.js isn't installed it
   offers to install it; then double-click again. The first start takes about
   a minute. Everything else lives in the **S2S files** folder; you never need
   to open it.

**Rather have Claude do it?** The [online setup guide](https://claude.ai/artifact/4vVuuA7xvhePyAzawgriRN) has a prompt for
Claude Code that does the PC part for you (backs up your saves, downloads S2S,
checks Node.js, starts it), every step with its fixes, and an Ask Claude box if
you get stuck. No Claude account? The steps above are all you need.

Then play. When you add your save, S2S records the week you're on. Advance a
week and save. When **Write** appears, tap it for your first issue
([SETUP.md](S2S%20files/SETUP.md) section 6 explains why: it's what keeps the app from
spoiling scores the game is still hiding).

S2S reads your saves. The one exception is AD mode, which writes
only what its Send says it will, after a backup, and checks each change. Your leagues live in your user
folder, apart from the app, so updates never touch them. **Updates:** when a
new version is out, a red dot shows on the Settings gear; tap **Install update**
at the top of Settings and the app updates and restarts itself. What changed is
on this page's **Releases** list. Stuck on something? **Settings ▸ Support** answers the
usual questions.

**Linking a college dynasty and a franchise** (optional): add both saves and
S2S offers to make them one universe, so your college players follow you to
Sunday.

**Optional add-ons** (read-only; the app finds them on its own when installed):
**MyDynasty** (college history, draft stock, playoff odds, player faces),
**MyFranchise** (NFL progression and history) and **Zip's Economy Overhaul**
(your program's money and the Donor Wire). Each is in Settings ▸ your league ▸
Add-ons. **Settings ▸ About** has the why and the roadmap.

## AD mode (beta)

**Office** sits in the bottom bar. It opens once S2S has read a college week. College only.

**Run the business side of your program.** You're the athletic director. The coaching (game plans, recruiting, the
depth chart) still happens in the game; AD mode reads it and doesn't run it. You spend what you raised last year, and
you raise next year's.

- **A week is four stops**, the first row of apps on the office's home: **Marketplace** (ten sponsorships to sell:
  reach out, call, sit down at 80, shake on it), **Game Day** (the ticket, the crews, a promotion, your box),
  **Coach** (the paper's writers ask; what you say shows up in the next issue) and **Send**. The one that's next
  pulses, and each hands you to the next. About ten minutes a week on your phone.
- **Your staff.** Theo, your account manager, gives advice and is sometimes wrong. Your market analyst and your game
  day director give none: they set how tight a number is, and a better hire costs more.
- **Discover.** What fans, your partners, other schools and the paper's writers are saying about your program, each
  line from your save and from what you did.
- **The year.** The board sets a goal; bowl weeks; the Recap grades your year; and the Winter Meetings set up the next
  one (the conference's votes, the TV deal, your hires, a job at another school).
- **What goes into your save:** only what Send says it will. Once a year, the game's part of last year's raise, as
  program points. And, only if you turn them on, the league's grades. Most weeks Send writes nothing. S2S refuses
  while the game is running, backs the save up first and reads every change back.
- **Zip's mods.** AD mode runs with or without the All in One mod. On a league that runs it, Academic and Campus are
  the mod's and are left alone.

**SportsCenter and AD mode are in beta.** They work, and I want to hear what breaks.

Found a bug? **Settings ▸ Support ▸ Report a problem** copies what JJ needs to fix it.

**On your phone:** [PHONE-SETUP.md](S2S%20files/PHONE-SETUP.md), step by step.

**More:** [SETUP.md](S2S%20files/SETUP.md) is the full guide (saves, writers, the
watcher, photos); [FAQ.md](S2S%20files/FAQ.md) answers the usual questions.

### NFL photos

Both leagues ship with game photos; there is nothing to set up. The NFL
library is built once by whoever maintains the app (`tools\nfl-images-build.bat`,
the same way the college one was) and arrives with updates. A club with no
photos uses team-colour art.

### Away from home

Install the free **Tailscale** on the PC and the phone (same account) and
Settings ▸ On your phone shows an **Anywhere** link: one link for home Wi-Fi,
other Wi-Fi, cellular and your other computers. [PHONE-SETUP.md](S2S%20files/PHONE-SETUP.md).

---

## Credits, support and license

- **Built on Zip's work.** S2S starts from Zip's **Vintage ESPN App** and reads
  his **Economy Overhaul** for the Business desk. The foundation is his; go
  find his tools post and give it some love.
- **And on the community's.** J.W. Dixon makes MyDynasty and the All in One
  Dynasty Mod. aholbert32 makes the Community Stadium Experience Mod, where
  many of the Marketplace's sponsors come from. Sinthros and WiiMaster make
  MyFranchise. Thank you.
- **Support.** S2S is a fan project shared as-is. Please don't take S2S
  questions to Zip's Discord: his tools are his, this one is mine. The ESPN
  app discussion thread is the place to talk about it, but there is no
  promise of help there.
- **License.** Free for your own personal use. Please don't sell it or post
  copies; point people to this page instead. Full terms in [LICENSE](LICENSE).
- **Your saves.** S2S reads your saves, MyDynasty and MyFranchise. Only AD
  mode writes, and only what its Send says it will, after a backup. S2S
  is not affiliated with EA, ESPN, the NFL or the NCAA.
