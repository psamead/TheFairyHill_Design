# R10 · First pickups and relics · 19 December 2026

Implemented locally and compiled. Directed Play Mode checks passed in the original Editor at 1920×1080 and 1280×720. Owner review remains open. See [Village](References/S3_Corridor_Playtest_R10/Village.mp4), [Forest](References/S3_Corridor_Playtest_R10/Forest.mp4) and [Corridor](References/S3_Corridor_Playtest_R10/Corridor.mp4).

## Receipt

Read the confirmed R10 brief at 15:16:34 CST (UTC+8) on main 5b38480470145cf6faf2d158a92d37a8b1111b4a. The local task matches the shared file byte for byte. All 28 staged inputs and 12 baseline hashes matched before implementation. Original Editor in Edit Mode with one clean MainMenu. Console cursor 5, no errors, warnings or logs.

Scope covers first discoveries, shared acquisition cards, short hairpin and full-height scrollable Relics. At intake, implementation and original Editor verification were pending. The shared 00_Received.md was verified by size and SHA-256 before edits. No commit or push.

593 status lines at intake. Preserve the ten pre-existing changes to AGENTS, menu builder, Core, MainMenu, LiberationSans fallback, opening data, Fondamento, VillageGate, project context and R07 report plus existing untracked work.

## Implementation in the original project

R10 only, following the approved v2 page 6 and all nine pages of the offline review, including the scroll example. The browser reference was used for design comparison. All gameplay evidence below comes from Unity 6000.3.24f1. [Input hashes](References/S3_Corridor_Playtest_R10/Intake.csv) record the pre-edit comparison. [Changed runtime files](References/S3_Corridor_Playtest_R10/Changes.csv) list the exact local paths, sizes and final SHA-256 values.

- GameState retains the two independent session claim sets. A successful first claim queues one introduction per resource on Core. The 0.36 s scaled delay allows the existing pickup flight to settle. A pause, story, loading or active presentation defers the next card. ChapterHUD separately checks the revealed flags. It hides the whole group at zero, only enables a known icon and keeps the existing two-way 0.35 s motion and R09 Wisp treatment once both are known. No Q, cost, charge, pickup audio or world light changes.
- AcquisitionCard hides gameplay UI, owns a ChapterPause token, captures a fresh end-of-frame scene and downsamples with bilinear blits through 1/16 before reconstruction to 1/4. The dimmed RawImage sits behind the crisp foreground. The capture, intermediate surfaces and displayed texture return to the temporary pool. Disposal removes the image and releases just this owner. New key edges advance even while a direction is held. The fade and frame boundary keep dismissal out of gameplay input.
- IronCrossPickup retains the forest card and lesson. TombCorridorSequence applies the capture to the acquisition only, retiring it as HM02 finishes fading in. The resource prefab inherits the cross card frame, navigation and typography. ResourceCard selects FX_shamrock_256 (440 square) or the v2 fire (582 square, roughly 420 visible pixels in a 538-high frame at reference scale). Only this fire image uses FireCard.mat and FireCard.shader. Linear-space blending exposed a hard rim in the low-alpha glow, so the shader attenuates it before the group fade. No extra glow layer.
- The sole new PNG, `Assets/_Project/Art/UI/OtherworldFire_Card_R01_v2.png`, matches the input at SHA-256 `FDF6CF34E5372F86F780BDEC11B3295794DA6D087BEE88ACB8493B9A36987FFA`. Single Sprite, 1024×1024, full rect, alpha, uncompressed RGBA32, no mipmaps. Sprite GUID `95e531663d9ae834cb1aa047e3a2d5b7`. The shamrock uses `1c27c3f683256c14aa8313e990e1a8dd`.
- RelicSatchel.prefab changes one reference to S3_HM_01_Relic_R08, GUID `1e8a24d4e7acbf042a58534a46d56601`, shared by Relics and Memories. SatchelPages builds the two full-size rows from the authored single-item layout inside a RectMask2D. Only owned objects participate, with Iron Cross first. ScrollRect uses clamped travel and an auto-hidden vertical bar. Replay rows retain their existing layout, story data and two R08 images. No separate satchel generator was found. The new resource prefab is the editable source for its layout. No scene rebuild or change to scene data, ground pin, layout, global rendering or story assets.

## Verification method

The original Editor ran separate Play sessions with a temporary driver under Temp. It supplied Input System keyboard state and uGUI raycasts with wheel, pointer and drag events. Every recording begins at driver startup. Times in each companion log are elapsed seconds. Values in claim and snap entries are shamrocks, fires, then the logical front. The HUD entries report the displayed front and text, which can lag while the icons move. The first claim line is an initial sample. No test object or driver was saved into a scene.

- Village starts at the normal spawn. Hold D through the first pickup, press Space while still holding D, release, move and jump over the obstacle.
- Forest starts in the real level with a temporary position at x 45.6, then D into the nearby grass and cross, Space to close, G for the satchel, Q at the wall, Esc after FP02 and A after return. The queued grass opens after the cross. The log's IronAfter background belongs to this next card.
- Corridor starts in S2 with cross, pulse, cleared wall and iron memory flags supplied. D collects five authored shamrocks, Esc dismisses the first, then the driver calls the real level loader for S3. The main film lets the entrance play. Q dismisses the first fire, then A/D retrace its trigger, followed by jumps. A Play-only clone of the S2 shamrock at x 15.98 with a distinct ID exercises the reverse swap. E collects the pin, Space advances its card. G opens the bag, then simulated wheel, handle drags, Memories and Silver Hairpin clicks, natural replay and G close. Three more open/close cycles precede a loader round trip through S2 and a skipped S3 entrance. This is a directed route covering the first three fires.

### [Village video](References/S3_Corridor_Playtest_R10/Village.mp4) · [Event log](References/S3_Corridor_Playtest_R10/Village.txt)

| Seconds | Moment | Grass / Fire |
|---:|---|---:|
| 0.71 | [World visible, counter hidden](References/S3_Corridor_Playtest_R10/Village_Zero.jpg) | 0 / 0 |
| 2.35 | [First card, D held](References/S3_Corridor_Playtest_R10/Village_Shamrock.jpg) | 1 / 0 |
| 3.78 | [Grass revealed after Space](References/S3_Corridor_Playtest_R10/Village_ShamrockAfter.jpg) | 1 / 0 |
| 6.90 | [Second grass, no repeat card](References/S3_Corridor_Playtest_R10/Village_NextGrass.jpg) | 2 / 0 |

### [Forest video](References/S3_Corridor_Playtest_R10/Forest.mp4) · [Event log](References/S3_Corridor_Playtest_R10/Forest.txt)

| Seconds | Moment | Grass / Fire |
|---:|---|---:|
| 1.59 | [Temporary approach](References/S3_Corridor_Playtest_R10/Forest_Trail.jpg) | 0 / 0 |
| 2.92 | [Iron Cross](References/S3_Corridor_Playtest_R10/Forest_Iron.jpg) | 1 / 0 |
| 4.44 | [Queued Shamrock](References/S3_Corridor_Playtest_R10/Forest_IronAfter.jpg) | 1 / 0 |
| 10.34 | [Full single relic, no bar](References/S3_Corridor_Playtest_R10/Forest_Single.jpg) | 1 / 0 |
| 23.19 | [FP02 v3, background released](References/S3_Corridor_Playtest_R10/Forest_FP02.jpg) | 1 / 0 |
| 30.73 | [Wall cleared, movement restored](References/S3_Corridor_Playtest_R10/Forest_Returned.jpg) | 1 / 0 |

### [Corridor video](References/S3_Corridor_Playtest_R10/Corridor.mp4) · [Event log](References/S3_Corridor_Playtest_R10/Corridor.txt)

| Seconds | Moment | Grass / Fire |
|---:|---|---:|
| 7.98 | [S2 carry-in](References/S3_Corridor_Playtest_R10/Corridor_Five.jpg) | 5 / 0 |
| 31.02 | [Five lit, none collected](References/S3_Corridor_Playtest_R10/Corridor_Lit.jpg) | 5 / 0 |
| 32.53 | [Otherworld Fire](References/S3_Corridor_Playtest_R10/Corridor_Fire.jpg) | 5 / 1 |
| 34.03 | [Fire front, grass behind](References/S3_Corridor_Playtest_R10/Corridor_FireAfter.jpg) | 5 / 1 |
| 36.29 | [First trigger crossed again](References/S3_Corridor_Playtest_R10/Corridor_Repeat.jpg) | 5 / 1 |
| 38.29 | [Second fire in air](References/S3_Corridor_Playtest_R10/Corridor_Two.jpg) | 5 / 2 |
| 40.59 | [Temporary grass moves forward](References/S3_Corridor_Playtest_R10/Corridor_Six.jpg) | 6 / 2 |
| 41.73 | [Third fire in air moves forward](References/S3_Corridor_Playtest_R10/Corridor_Three.jpg) | 6 / 3 |
| 45.47 | [Short Silver Hairpin](References/S3_Corridor_Playtest_R10/Corridor_Pin.jpg) | 6 / 3 |
| 46.89 | [HM02](References/S3_Corridor_Playtest_R10/Corridor_PinAfter.jpg) | 6 / 3 |
| 49.70 | [HM03](References/S3_Corridor_Playtest_R10/Corridor_HM03.jpg) | 6 / 3 |
| 55.76 | [Full cross at top](References/S3_Corridor_Playtest_R10/Corridor_BothTop.jpg) | 6 / 3 |
| 56.70 | [Wheel to full pin](References/S3_Corridor_Playtest_R10/Corridor_WheelBottom.jpg) | 6 / 3 |
| 60.85 | [Handle back at top](References/S3_Corridor_Playtest_R10/Corridor_DragTop.jpg) | 6 / 3 |
| 61.76 | [Two replay rows](References/S3_Corridor_Playtest_R10/Corridor_Memories.jpg) | 6 / 3 |
| 62.48 | [Replay painting](References/S3_Corridor_Playtest_R10/Corridor_Replay0.jpg) | 6 / 3 |
| 65.93 | [Replay wearing](References/S3_Corridor_Playtest_R10/Corridor_Replay1.jpg) | 6 / 3 |
| 71.06 | [Back in control](References/S3_Corridor_Playtest_R10/Corridor_Closed.jpg) | 6 / 3 |
| 82.01 | [After S2 and S3 reload, first trigger empty](References/S3_Corridor_Playtest_R10/Corridor_Revisit.jpg) | 6 / 3 |

## Findings and limits

- Viewed key frames at both sizes. The gold border, names, subtitles, body copy and prompts fit, and the short red flower and ring fit both tabs. The foreground stays sharp over the sampled environment. Windows required a vertical UV correction in the card background. An initial permanent scrollbar also reappeared during uGUI layout. The final captures use corrected UVs and AutoHide. The very dark forest and the cave have less background detail than the daylight village.
- During the sampled full-card intervals, the player position and scaled time both changed by zero. The first Village dismissal used D plus Space without jumping. The corridor Q dismissal left the player in place and fire at 1. No repeated card on recrossing, more pickups, satchel reopening or re-entry. The temporary S3 clover and both later airborne fire contacts changed the front as expected.
- [Village 720p](References/S3_Corridor_Playtest_R10/SmallVillage.txt), [Forest 720p](References/S3_Corridor_Playtest_R10/SmallForest.txt), [S2/S3 720p](References/S3_Corridor_Playtest_R10/SmallS3.txt) and [fire-only 720p](References/S3_Corridor_Playtest_R10/Solo.txt) have full-size PNGs beside the logs. The 720p corridor repeats the route with the introduction skipped. Direct S3 entry in a fresh Play session started at 0 / 0. D plus Space claimed fire at (4.04, 1.90) airborne, Esc dismissed it, and only fire ×1 appeared. Moving back to x 2.69 confirmed control.
- Both wheel and handle reached normalized 0 and 1 at 1080p, within 0.000001 at 720p. Wheel down and up completed at 56.70 and 58.07 s. Drag down and up completed at 59.46 and 60.85 s. The page tabs, frame and close control stayed in place. Replay showed S3_HM_02_Painting_R08 and S3_HM_03_Wearing_R08 with no acquisition backdrop. On revisit the first flame child scale was zero, the pin was inactive and the counts stayed at 6 / 3.
- [Simultaneous claims and nested pause](References/S3_Corridor_Playtest_R10/Nested.txt) used two direct calls to the real claim methods during one frame, plus duplicate attempts using the same synthetic key. Results were true, true, false, false. The first pause deferred both introductions. A second owner held time at zero through E dismissal of the grass card. Releasing that owner restored the initial 0.75 scale. Fire then appeared and Esc dismissal left 1 / 1 at 0.75. The driver reset scale to 1.
- Eight extra alternating presentations were invoked directly with a shortened hold. Each full cycle including the observation delay took 1.081–1.084 s, 353–422 Editor frames. All ended with zero focused backdrops and 17 RenderTexture objects, matching baseline. The 1080p recording had one more recording target and stayed at 18 across bag cycles and revisit. This is a short resource lifetime check, without a long-duration memory or GPU profile.

## Evidence and handoff

[Editor state](References/S3_Corridor_Playtest_R10/Editor.txt) at 15:34 CST shows one clean MainMenu, Edit Mode, original Game View index 3 restored, no compiler failure, no fire shader errors and zero Console errors. Cursor 12 showed four warnings and three logs. Since cursor 5 the messages concerned Account API availability, a redundant Editor stop during capture recovery and forest cross reveal diagnostics. Earlier relay and Codex signature messages predate this task. The initial scene-open command timed out during compilation. The live Editor was checked again before continuing. No runtime exception observed.

[Media measurements](References/S3_Corridor_Playtest_R10/Media.json) and [checksums](References/S3_Corridor_Playtest_R10/SHA256SUMS.txt) accompany the report. The driver sampled the Game View and game listener mix. The movies use elapsed-time timestamps at 30 fps, holding frames across capture gaps, with no speed-up. All three decoded end to end, H.264 1920×1080 with non-silent AAC stereo at 48 kHz. Zero failed readbacks. Longest sampling gap was 0.1864 s. The corridor mix ran about 0.25 s shorter than the video and ends with silence. Exact sound sync is unverified.

Updated Docs/AI/UnityProjectContext.md and Docs/CH1_UNITY_PROGRESS.md. No staged files, commit, push or LFS operation. No standalone build, automated suite, physical device input pass or uninterrupted menu-to-corridor playthrough. The owner still needs to judge the backgrounds, fire glow and scale, HUD motion, scrolling feel, timing and sound. The shared 01_Delivery.md is the completion record after size and SHA-256 checks.
