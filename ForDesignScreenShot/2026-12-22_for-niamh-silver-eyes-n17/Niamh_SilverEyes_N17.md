# N17 · Niamh’s silver eyes

The five approved R12 images now supply all six requested displays and the three satchel replay pages. [Review frames, recordings and timestamps](References/Niamh_SilverEyes_N17/Feedback.md).

## Intake

Received 2026-12-22T08:04:08+08:00. Main at 947d1fdfca01380d53bf2398d0ab222b6f4b5b81, empty index, 17 tracked changes and 1,785 untracked files at intake. Existing N16 and owner edits are present. Single clean MainMenu in the original Unity 6000.3.24f1 Editor (PID 20716), Play Mode off, Full HD Game View index 3. Console cursor 45, Editor 0 errors, 0 warnings, 3 logs, compilation successful.

Dispatch SHA-256 3192B7B1810F8F5323F8990D04C0E16571A44A9CFCA93984B7778000C9770B25. Input manifest SHA-256 F80279AE4FC07E9DC4B5AF44F8F762CEB4B6FEC4169FFF7ABCAC7D4C02C3769B. All seven input files and twelve project baselines matched both size and SHA-256. N17 had no previous receipt, report or delivery. Scope is the five approved R12 portrait revisions at their existing paths and the six displays and three replays. Git publication is outside this dispatch.

## Integration

The five runtime PNGs now match their v3 inputs byte for byte. Their filenames still end in _eye_v2.png. The [asset map](References/Niamh_SilverEyes_N17/AssetMapping.csv) gives each input, destination, GUID, old and new SHA-256 and metadata hash. All ten old PNG and .meta files were saved and verified under Docs/Backups/Niamh_SilverEyes_N17/pre-R12 in the local project. The existing import settings, references and sprite names are intact.

Independent RGBA comparison against the backups found equal dimensions and alpha in every pair. All changed RGB pixels fell inside the approved Niamh eye bounds. The counts were 2,114 for OP01, 264 for OP03, 3,945 for FP01, 38,563 for HM02 and 12,622 for HM03. Oisín and the surrounding artwork therefore retain the previous pixels. [Pixel comparison](References/Niamh_SilverEyes_N17/PixelCheck.json).

Unity synchronously imported the five files and resolved their existing Resources keys and GUIDs. Opening_Chapter1 uses OP01 for both dialogue and chapterImage, and OP03 for the chase. The title retained its 3.5 s hold, 1 s fade and 0.64 stable dim. OpeningChapter1Builder reads the authored storyboard. Ch1_S1b_IronPulseMemory and RelicSatchel both point to FirstIronPulseStory. TombCorridorBuilder still assigns the older R08 painting and wearing fallback art. At startup TombCorridorSequence replaces both fields with the frames from S3Section2/References → S3_HairpinReplay. The satchel reads that same storyboard. The actual first and replay frames below confirmed the overrides. No builder run, scene edit, script change or extra color treatment was needed. [Imported sprite and storyboard inventory](References/Niamh_SilverEyes_N17/Imported.txt).

## Original Editor verification

- [Prologue input log](References/Niamh_SilverEyes_N17/FilmChapter.txt). Enter activated Start in MainMenu. Fresh Space presses advanced the story. OP01 and the OP03 wide shot were captured with dialogue, and ASTRAY after the title settled. The village appeared with eight visible character renderers. A separate [720p run](References/Niamh_SilverEyes_N17/720p/SmallChapter.txt) repeated the route.
- [Forest input log](References/Niamh_SilverEyes_N17/FilmForest.txt). The player was positioned at x 45.6 in the forest. Simulated movement collected the cross and the learned Q triggered its first story. Esc returned to the level and cleared the wall. G opened the satchel. A simulated pointer action on Memories and keyboard navigation replayed FP01, then restored focus to Iron Cross. G closed the satchel and a directional input moved the character.
- [Hairpin input log](References/Niamh_SilverEyes_N17/FilmHair.txt). The corridor started with forest cross, learned Q and iron memory supplied. The player was positioned at x 23.28 near the hairpin after skipping the corridor opening. E triggered the actual first viewing. Space advanced through the relic and both portrait pages. The satchel replay showed both portraits, Esc restored focus to Silver Hairpin, and G returned to movement.
- [Media measurements](References/Niamh_SilverEyes_N17/Media.json). The three recordings contain the Game View and Unity’s audio mix. Sample timestamps preserve elapsed time in 30 fps H.264 video with 48 kHz stereo AAC. Full PNG stills are independent of the compressed videos. Samples held over scene loads or while saving PNGs are unsuitable for judging frame pacing.

The visits used simulated input in the original Editor. The two memory checks started in their own scenes. No full campaign, standalone build or human visual acceptance was performed.

## Editor handback and scope

The Editor returned to one clean MainMenu scene in Edit Mode, Game View 3 (1920 × 1080). Import and compilation were idle, with compilationFailed false. The Git index remained empty and main stayed at 947d1fd. The five runtime PNGs match the approved inputs after import. All five .meta files, ten backups, two storyboard baselines, and the 17 tracked files already modified at intake were byte-checked before updating the handoff documents. No Git commit, push or LFS upload was performed.

The Console started at cursor 45 with 0 errors, 0 warnings and 3 logs. At handback the cursor was 47 with 0 errors, 0 warnings and 5 logs in the Editor. The new captured entries are listed below. [Console delta](References/Niamh_SilverEyes_N17/Console.json) · [live Editor state](References/Niamh_SilverEyes_N17/Editor.json).

- 2 × log: Iron Cross revealed at (48.50, 0.53) (distance 2.93).

The forest recording was restarted to make its diagnostic logger handle the replay overlay’s optional fade component. The delivered clip and log cover one complete forest pass.
