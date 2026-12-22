# S3 Section 2 · N14 · 21 December 2026

**Ready for owner playtest.** The first-section exit now leads to a playable lower route and return climb. The continuous Editor run reached The Vine Hall twice, kept all five fires and returned control. [Watch the 95.87 s recording](References/S3_Section2_N14/Corridor_N14.mp4) or start at 36.99 s for Section 2.

## Receipt and boundaries

Received at 06:19:25 CST (UTC+8). No previous local report or shared receipt or delivery. The dispatch SHA-256 matches the context entry. All 80 supplied files and 17 existing baselines matched the manifest. No differences to resolve.

The original project is on main at 5b38480470145cf6faf2d158a92d37a8b1111b4a, 629 status entries including uncommitted R10, R11 and unrelated edits. Index empty. Unity 6000.3.24f1 in Edit Mode, single clean MainMenu, Game View index 3. Console cursor 9 with live counts 0 errors, 0 warnings and 0 logs. Older history includes Account API, signature and iron-cross messages.

Scope is the section 1 hairpin exit through The Vine Hall entrance. Implementation, directed checks and owner review pending at receipt. Preserve existing work. No Git publication, staging or LFS operations.

## Implementation

The approved design is the R04 N14 HTML route in the workstation input package at Docs/References/S3_Section2_N14_Input/README.md. The offline Chrome run advanced the supplied simulation through movement, interactions and jumps, reaching x 2.25 with inventory 132 and placements 213. [Reference route](References/S3_Section2_N14/HTML.txt). The two direct links are inspection presets only.

The original Ch2_S3_TombCorridor scene remains intact. Its existing TombCorridorSequence is also created by TombCorridorBuilder. A single runtime branch replaces the old preview page when the hairpin is held, feet are grounded and x reaches 37.6. It fades into a new child area in the same scene. The mapping is world x = 64 + local x, unchanged y, start (1.55, −0.63) settling at −0.65. The 38.4-unit floor uses all nine supplied points. The normal camera width is 19.2. A local follower adds height tracking, the carving insert and survey zoom. This avoids regenerating any hand-edited scene. A builder rebuild was unnecessary and was not performed.

- SectionTwoWorld builds the art, road, blockers, one-way landings, light, glyphs and door. A single nearest-board result feeds visibility and collision. The survey uses opacity only. The upper gallery is permanent. No second player, camera, HUD or listener is created.
- SectionTwo drives grounded interactions, survey and local Q, wall, gate and hall. PlayerController2D only bypasses its ordinary Q invocation inside this area. Run 5.6, walk 2.30, jump 12, gravity 30/45 and landing momentum are unchanged. Release run before landing or use Shift to shorten the approach. Continuous full-speed travel can overshoot a floating stone.
- SectionTwoProgress belongs to the current GameState. Flower and fragment are one-time flags. Acquired stones stay in their original order. Placing one spends its available use and keeps its record for review. This is session state. Disk save and resume across process restarts are outside this delivery.
- SectionTwoPages uses ChapterPause, ChapterHUD prompts, AcquisitionCard capture, the existing fonts and 01b sprites. G opens Ogham Stones in Section 2. The original satchel tabs remain available. Stone introductions use E or Esc. At the upper door, left/right or A/D browse, E places and Esc leaves. The hall title and E return are the endpoint.

### Art and timing

[Resources.csv](References/S3_Section2_N14/Resources.csv) records dimensions, GUIDs, source operations and checksums. The 24 sprites in Assets/_Project/Resources/S3Section2 are single, centered, full rect, 100 PPU, uncompressed, without mipmaps. Flower, Meadow and Palm are exact copies of R04's short petal, corrected eye meadow and N12 cross wash. The other 21 are baked layers. For regeneration run `node Docs/Tools/S3Section2N14.cjs` from the project root with Playwright and Chrome installed. Review its Temp/N14 outputs before replacing any PNG. Preserve the existing .meta files. The tool runs outside Unity. No web player, preview controls or video are loaded in game.

The wall uses the full U2 repair PNG as the source instead of fixed.webp, R04 studyWall and drawCarvedFriends with HI 06 corrections. Far and Deck use L2 U1 and L3 U4 with stage.js bakeDeck. HI boards, gallery, upper layer and components use art.js. The totem and stones use J_study and K_study with the R04 crops. In-game v8, ambient flames, score and cues reuse project assets. The five collected fires remain unchanged through lighting and placement.

WallSweep.shader uses one local capture after a 1.1 s push and 1.45 s lead-in. The center is (800, 321.96) on a 1600×900 top-left grid. It applies a 24-tap disk to the captured background, two beats, expanding ring and delayed white wave over 3.02 s. The white page maps the 1288×828 print to (164.625, 36) and uses Fondamento 36 on baselines 294 and 578 at 1080p. An independent radial sprite sampled from palmPulse prevents inheriting the disabled chest core after a natural opening. The light ends before the clean legend. The fragment message and touch prompt share a single line to avoid overlap.

## Play Mode and recording

[Continuous route with game audio](References/S3_Section2_N14/Corridor_N14.mp4) · [Event times, positions, focus and counters](References/S3_Section2_N14/N14.txt) · [Media inspection](References/S3_Section2_N14/Media.json)

The recording starts directly in the original corridor in Unity Play Mode. The temporary driver supplied the prior chapters' cross, Q skill, cleared forest wall and unlocked iron memory. No hairpin, fires or Section 2 flags were granted. From spawn to the hall it used simulated keyboard input and UI pointer events. No driver relocation, speed-up or edits to the route. The opening played naturally. The first fire card used Space and the silver hairpin used E then Esc after the first card. Positions in the log are world coordinates. The 0/5 counter means zero shamrocks and five fires.

| Elapsed seconds | Evidence |
|---|---|
| 5.94–31.79 | [R11 close-up](References/S3_Section2_N14/Cold.jpg), first fire, [ground pin](References/S3_Section2_N14/Near.jpg), [card](References/S3_Section2_N14/Pin.jpg), Memories focus |
| 36.99–40.31 | [Arrival](References/S3_Section2_N14/Entry.jpg), flower and [meadow](References/S3_Section2_N14/Meadow.jpg) |
| 43.99–48.24 | Touch, close-up, [blue ring](References/S3_Section2_N14/Ring.jpg), expanding white |
| 49.58–57.01 | [Palm pulse](References/S3_Section2_N14/PalmRing.jpg), [clean legend](References/S3_Section2_N14/Legend.jpg), question, fragment |
| 60.28–63.04 | [Survey](References/S3_Section2_N14/Survey.jpg), early Q ignored, prompt, successful Q |
| 64.79–74.95 | [One](References/S3_Section2_N14/One.jpg) by E at local x 33.56, Space ignored, [three](References/S3_Section2_N14/Three.jpg) and [two](References/S3_Section2_N14/Two.jpg) automatic on the correct boards |
| 76.45–79.36 | [Pouch](References/S3_Section2_N14/Pouch.jpg) order 132, keyboard review, pointer review, original focus restored on return. Position held at (83.18, 5.20) |
| 82.17–88.18 | Fourth board, top, [wrong choice](References/S3_Section2_N14/Wrong.jpg) consumed nothing, k2 inserted, Esc, [resume](References/S3_Section2_N14/Resumed.jpg) with two available |
| 90.60–94.99 | k1 then k3 completed 213, [raised gate](References/S3_Section2_N14/Open.jpg), [The Vine Hall](References/S3_Section2_N14/Hall.jpg), E return and re-entry |

The movement log records individual visibility changes 0 → 1 → 2 → 3 → none, with no overlapping transient boards. Landings resolve at y 2.11, 3.65, 5.20, 6.75 and 8.30. The return kept the three records and zero available. The final E restored play.

The MP4 uses 2,779 timestamped Game View captures, no readback failures and a maximum sample gap of 115 ms. The 30 fps timeline holds the most recent sample where needed. A constant −2 dB on the recording alone keeps the floating-point mix below clipping. The final H.264 1920×1080 video and AAC 48 kHz stereo decoded end to end. The measured decoded peak was −1.7 dB. Audio presence and duration were checked. The owner still needs to judge the mix.

## Additional checks and evidence limits

- [Editor status](References/S3_Section2_N14/Editor.txt) shows 24 imported sprites, no shader errors, compilation complete and Console cursor 9 → 15 with zero new errors. Five Account API timeout warnings and one forest cross reveal message appeared. No scene was saved. Restored one clean MainMenu in Edit Mode and Game View index 3.
- [20 checks passed](References/S3_Section2_N14/Checks.txt) in the original Editor. To repeat, invoke TheFairyHills.Editor.SectionTwoChecks.Run() in the Editor assembly. Assets/Editor/Chapter1/SectionTwoChecks.cs covers unlit and survey rules, nearest scoring and limits, support priority, auto and manual ranges, duplicate guards, missing items, order and inventory. No pre-existing applicable test sources were found. A generated .csproj still references the absent Assets/_Project/Tests/PlayMode/Chapter1RevisionV3PlayModeTests.cs. That suite could not run. No general test run, copy project or standalone build.
- [720p targeted run](References/S3_Section2_N14/720p/Final720.txt) positioned the player at x 37.69 after skipping the introduction. Grounded without the pin, the exit stayed closed. Supplying the pin enabled the transition. This run checked the flower, [ring](References/S3_Section2_N14/720p/Final720_Ring.png), [palm light](References/S3_Section2_N14/720p/Final720_PalmRing.png), [legend](References/S3_Section2_N14/720p/Final720_Legend.png), return and Esc during a second wall sweep. Q before and during the survey left the light off. All four boards reported visible with colliders disabled during the flash. Later Q enabled automatic k1. On return, time scale 1, camera size 5.4, one player, one listener and no pause.
- [720p recovery run](References/S3_Section2_N14/720p/Branch.txt) used the same local exit setup with a pin. It missed both lower items, took all stones, encountered the [missing flower message](References/S3_Section2_N14/720p/Branch_Missing.png) and could not place any. Walking off the gallery [returned to the road](References/S3_Section2_N14/720p/Branch_Drop.png) with inventory 132. The player recovered the flower, skipped the first wall pulse, replayed and skipped the legend, retained a single fragment, reviewed a stone, climbed again, corrected the wrong selection, resumed after one placement, opened the door and revisited the hall. This branch predates the final cosmetic palm light and the change to clear the first-time fragment notification on replay. The 1080p route and targeted 720p run use the final code.
- [720p forest regression](References/S3_Section2_N14/720p/Forest.txt) used local positioning at x 45.6, followed by input. The cross card appeared with one shamrock counted. After Space and a wait the HUD and [Relics](References/S3_Section2_N14/720p/Forest_Relics.png) were usable. Q reached [FP02](References/S3_Section2_N14/720p/Forest_Pulse.png). Esc cleared the wall, unlocked the memory and returned free movement. The first fire card, original Memories focus and hairpin were checked in the recorded corridor route. The checks covered these shared interactions. Other earlier stories and queue orderings remain unverified.

## Handoff

[Worktree.csv](References/S3_Section2_N14/Worktree.csv) lists implementation files, resources, metadata and the offline art tool with whole-file hashes, including pre-existing edits. [Baseline.csv](References/S3_Section2_N14/Baseline.csv) distinguishes the six extended scripts from eleven unchanged baselines. The 80 supplied inputs were rechecked. The scene, Builder, HUD, AcquisitionCard and forest shaders retained their dispatch hashes. Docs/AI/UnityProjectContext.md and Docs/CH1_UNITY_PROGRESS.md were updated alongside this report and its relative evidence. HEAD remained unchanged and the index empty. Keep all local edits. No commit, push or LFS operation.

The design approval applies to HTML N14. Unity owner acceptance is pending. Please review takeoff and braking on the four ledges, seams and vine occlusion at both heights, the corrected hands, cross registration and white timing, 720p caption contrast, gate readability, sound balance and the hall stopping point. Delivery checksums are recorded separately in 01_Delivery.md after the shared files are read back.
