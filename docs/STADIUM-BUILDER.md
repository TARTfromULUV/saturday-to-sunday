# The Stadium Builder

A plain feature of S2S (December 8, 2026). The owner's words: "it's just a script kickoff that goes to Claude and starts
writing the script in the editor." No coins, no market deal, no Front Office: pick the school and the build, S2S writes
the build order, and the build happens on the owner's PC through the Claude stadium prompt or the S2S editor plugin.

Code: `lib/stadiumbuilder.mjs` (the order, the plugin dialect check, the prompt, the report), the route `/api/stadium/:id`
in `server/server.mjs`, the screen `#stadium` (`renderStadium` in `app/app.js`), the audit
`scripts/audit/stadium-check.mjs` (in `node scripts/check.mjs`). The chain it plugs into: `docs/dev/stadium/PIPELINE.md`.

## Where it is

`#stadium`, a college league. Linked from AD mode's Arc drop-down (**Stadium Builder**) and from the Front Office's
Orders page.

## What it does

1. **The build.** School (the league's teams; the covered school first), opening season, a capacity phase (the kit's
   `stadium-spec.json` phases when S2S knows the kit, else 30K and 50K), the seats, the field (keep it, the school's own,
   or a line), the stadium's name. The Story desk's stadium (`facts.json`) fills the form when one is written.
2. **Write the order.** `<league>/stadium/orders/s2s-<team>-<year>-stadium/order.json`, with a `README.txt`. One order a
   school a season: writing it again replaces it, and an earlier `build-report.json` is moved aside
   (`build-report.before-<time>.json`), so the card reads *waiting* until the new build reports.
3. **Start the build.**
   - **Copy the Claude prompt** (the main path): the kit's `Tools\CLAUDE_STADIUM_PROMPT.txt` whole when S2S knows the kit,
     then a kickoff block, `S2S BUILD ORDER MODE`, with `Order: <full path to order.json>`, what the order asks, the
     project to start from, the output folder, and the report shape S2S reads back. Paste it into a Claude session on the
     PC. Without the kit, the copy holds the kickoff and says where the prompt is.
   - **Send to the editor plugin**: drops `%APPDATA%\S2S\editor-inbox\<order id>.json` = `{ "order": "<path>" }`. Or in the
     editor, Tools ▸ S2S ▸ Run build order…. The plugin (0.4) builds branding only, so on this order it answers
     `ok: false` with capacity and the name under `known_issues`; the card shows those parts as *failed*. The Claude prompt
     is the builder for these parts until the plugin learns them.
4. **Check the build.** S2S reads `build/build-report.json` and shows each part the order asked for (capacity, the name,
   the field unless kept): **built** (seen in the game), **testing** (in the mod, not looked at yet), **failed**, or
   **waiting** (no report, or one older than the order). It reads the shape the kickoff asks for
   (`parts: { capacity: { status, note }, … }`, or a list), the plugin's `slots`, and the plugin's `known_issues`.

## The order

The plugin's dialect (what `tools/editor-plugin/src/Runner.cs` reads), plus the kit's keys for the parts the prompt
builds:

```json
{
 "order_id": "s2s-kennesaw-state-2031-stadium", "game": "CollegeFB27", "requested_by": "S2S Stadium Builder", "created": "<ISO>",
 "school": { "name": "Kennesaw State" },
 "kit": { "folder": "<the kit folder, or a placeholder>" },
 "stadium": { "name": "CPG Playbook Field", "existing_project": "<the live phase's .fbproject, when S2S knows the kit>" },
 "naming": { "name": "CPG Playbook Field" },
 "phase": { "id": "50k", "name": "North end zone", "capacity": 50000, "built_year": 2031, "project": "<that phase's master>" },
 "field": { "look": "keep | school | notes", "notes": "…", "school": "…" },
 "branding": { "assets_folder": "./assets", "slots": {} },
 "dynasty": { "set_capacity": true, "save_edits": {} },
 "output": { "folder": "./build", "mod_title": "…", "mod_version": "1.0", "mod_description": "…" },
 "test": { "play_now": true, "dynasty": true }
}
```

`validateOrder` checks it the way Runner.cs reads it (a plain `order_id`, the game, a relative `output.folder`, a
`mod_title`, known slots and actions, `phase.capacity` a number: Runner.cs converts it with `Convert.ToDouble`, so
`"30,000"` would throw inside the editor). The plugin's own `example/*.json` orders pass it; the audit holds both.
When the kit has `order-schema.json`, its top-level `required` keys are checked too (`kitSchemaProblems`). The kit's
exact key names for the field and the name were not read for this build (the kit is on the owner's PC): the probe in the
PR prints the schema, and the order follows it once it is read.

## Capacity in Dynasty, the AIO-aware way

Play Now reads capacity from the STAD rows in the legacy DBs (`gamemode`, `streameddata`): the mod already carries those.
Dynasty reads `common/franchise/frantkdata/{0..4}/dynasty-tuning-binary.ftc`. AIO 1.4.1 carries its own folder-0 file,
and a legacy file is replaced whole, so AIO's copy wins and Dynasty shows the old capacity (PIPELINE.md rows 10-11 and
section 4 expect 10,200). Every order and every copied prompt now carry the fix:

- `dynasty.capacity` in the order: folder 0 from **AIO's own** `frantkdata/0/dynasty-tuning-binary.ftc`, patched with the
  kit's `dynastycap.py --asset <id> --cap N --built YYYY` (the asset id from the kit's `stadium-spec.json` when it says;
  KSUCPH for CPG Playbook Field); folders 1-4 the game's, patched as today; each file checked with `tunscan.cjs`; all five
  imported into the stadium project so they ride **inside the mod**. On the owner's PC, never the game folder, never the save.
- `load_order`: the stadium mod sits **below AIO** in the Mod Manager's Applied Mods, so its tuning file wins. The order
  card, the README and the prompt say it in those words.
- `test.in_game.dynasty_capacity`: load the dynasty, open the stadium screen, it should read N. The prompt asks Claude to
  record what it reads under `in_game.dynasty_capacity` in `build-report.json`; the order card has **Record what it reads**,
  which writes the same field (S2S writes only the order's own report). The card shows **Confirmed**, **Not yet
  confirmed**, or **Doesn't match** (with what to check: the load order and the tunscan row).
- `not_changed`: the facilities level, prestige, atmosphere and crowd fill live in the save (PIPELINE.md rows 12-13), so
  the card lists them as **not changed by this build**. This build never writes the save.

## The PC rules in every prompt

After a mod setup broke on December 7 (something patched `CollegeFB27.exe` on disk on December 6 and put it back on the
7th; the anti-cheat launcher was swapped around the same time), every copied prompt ends with the owner's rules
(`GAME_RULES` in `lib/stadiumbuilder.mjs`; the audit checks they are there):

- Never write to the game folder (`A:\EA SPORTS College Football 27`): no patching the exe on disk, no swapping its files.
  The game takes the build through the Mod Manager, in memory.
- The game folder keeps MMC's anti-cheat setup: MMC's `EAAntiCheat.GameServiceLauncher.exe` (95,232 bytes; EA's real one
  beside it as `.ea-original`), `CryptBase.dll`, `dpapi.dll`. Never replace or remove them; never suggest Repair in the EA
  app (it puts EA's launcher back and breaks modded launches).
- The Mod Manager is the one in `A:\Madden\CFB - M27 MMC MANAGER\MMC_Modding_Tools_v1.1.0.8 (1)` (the copy with the
  Dynasty Extensions plugin). Nothing runs as administrator.
- A failed launch: read the Mod Manager's `crashlog.txt` and the plugin's `plugin.log` before changing anything. "No new
  CollegeFB27.exe appeared within 180 s" means the game never started, not that the plugin failed.

S2S itself never touches the game folder: it writes the order folder in the league and the editor plugin's inbox request,
nothing else.

## What it never does

Write the save, touch the Mod Manager, or write inside the kit. Its files: the order folder and
`<league>/stadium/builder.json` (`{ kit }`). Sponsor art keeps its own flow (`lib/office/sponsorbuild.mjs`, Marketplace
▸ Into your game): those orders end in `-<slot>`, these in `-stadium`, and neither lists the other's.

The plugin is a `.dll`: before it is shared beyond the owner's PC, re-check the CFMC Discord rule noted in
`docs/EDITOR-PLUGIN.md` (no `.dll` game mods; editor extensions are fine; ask TheBleedingRed21 before posting it).
