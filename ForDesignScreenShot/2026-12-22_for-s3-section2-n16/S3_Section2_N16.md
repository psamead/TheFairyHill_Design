# S3 Section 2 · N16 implementation and Play Mode review

Received 2026-12-22T06:21:33.8861740+08:00. Original Unity 6000.3.24f1 project on main at 947d1fdfca01380d53bf2398d0ab222b6f4b5b81. Dispatch SHA-256 AFFDB7A0018B37493394925B2F9E55E1BF7AD2827FCE1BF1027FBB7E526DFE5F. All 5 supplied references and 12 baseline files matched size and SHA-256. No prior receipt, report or delivery. Four owner screenshots and the composite preview reviewed.

Editor PID 20716, Edit Mode, one clean MainMenu, Game View index 3. Console cursor 31. Editor counters 0 errors, 0 warnings, 1 log. No compile failure. Index empty. 11 tracked modifications and 1745 untracked files before N16 implementation. Existing menu, Core, fonts, VillageGate and documentation edits retained.

Scope covers the ASTRAY illustration, Section 2 local lighting and the temporary return to menu. Owner acceptance pending.

## Chapter card

[1080p chapter recording with sound](References/S3_Section2_N16/ChapterCard.mp4) · [OP01](References/S3_Section2_N16/OP01.jpg) · [ASTRAY](References/S3_Section2_N16/Astray.jpg) · [input and scene log](References/S3_Section2_N16/ChapterInput.txt)

From the real MainMenu, simulated Enter activated Start and fresh Space presses advanced the authored pages. At 6.40 s the OP01 caption was visible. At 12.15 s the title read ASTRAY over the same OP01_meadow_eye_v2 sprite, with a 0.64 dim. The village was visible at 17.91 s. Only the chapterImage reference changed. The builder validates and reuses the authored data. The chapter hold is still 3.5 s and the fade is 1 s. The old and revised 2912 × 1632 RGB images differ only within x 1150–1254, y 359–421 (top-left origin), around Niamh's eyes. Oisín's pixels match.

## Section 2 lighting

The live Core camera used UniversalRP and Renderer2D. Niamh used Sprite-Lit-Default on Default, the project's only sorting layer (ID 0). The corridor requests ambient color (0.76, 0.85, 1) at 0.32 intensity and disables Core's player point light. The new lights live under the Section 2 world at x = 64 + local x. The painted walls and boards keep their existing unlit material. The light shapes illuminate lit sprites without drawing the hidden platforms.

| Light | Local x, y | Intensity | Inner / outer radius |
| --- | --- | ---: | --- |
| Mural | 19.5, 1.4 | 0.31 | 0.7 / 5.4 |
| Passage | 23.6, 1.7 | 0.23 | 0.7 / 5.0 |
| Monument | 32.84, 2.2 | 0.31 | 0.8 / 5.4 |
| Board 1–4 and gallery | (30.20, 3.60), (24.55, 5.15), (18.55, 6.70), (12.55, 8.25), (4.325, 9.80) | 0.24 each | 1.0 / 5.5 |
| Niamh | Interpolated collar position in LateUpdate | 0.60 | 0.85 / 2.65 |

All nine use RGB 95/220/255, a 360° point shape, falloff 0.7 and shadows off. They are created once upon entry. The four collectible lights remain separate, with their original trigger, radius, 0.96 peak and 0.32 retained energy multiplier. The shared configuration function is now accessible to SectionTwoWorld. The six runtime files changed are Opening_Chapter1.asset, S3CorridorLights.cs, SectionTwoWorld.cs, SectionTwo.cs, SectionTwoPages.cs and ChapterSceneLoader.cs.

## Door implementation

Crossing the existing threshold zeros velocity, closes the satchel and HUD, clears the prompt and acquires ChapterPause. Renderer.forceRenderingOff hides Niamh and all child renderers, including particle and trail renderers. The world hides the cross, beam, chest sprite and local follow light before the end-of-frame capture. The camera keeps its corridor framing. AcquisitionCard samples the game, downsamples to 1/16 resolution, reconstructs a bilinear backdrop and dims it. The existing font draws the title at (0, 38), size 74, and the E prompt at (0, −65), size 30. A fresh E after release calls ChapterSceneLoader.ReturnToMenu once. The page and pause stay live through the transition and are disposed on unload. The Core is recreated when a new game starts.

## Play Mode evidence

- [1080p corridor lighting and climb, with sound](References/S3_Section2_N16/CorridorLighting.mp4) · [input and landing log](References/S3_Section2_N16/LightingInput.txt). This run started directly in S3, supplied the hairpin and forest prerequisites, and positioned the player at the first section's exit. From Section 2 entry to the upper gallery, the driver used simulated gameplay keys and did not grant collectibles or move the body. The count rose from zero to four. At the mural (9.52 s) the face and cloak were visible. The walk from the mural to the monument used the authored Shift modifier. At the monument (17.64 s) all four collected lights retained intensities 0.263, 0.289, 0.282 and 0.277. Q lit the cross at 19.51 s. Each board supported a landing at 24.00, 26.35, 30.70 and 35.00 s. The gallery supported the player at 38.00 s. Stone order was 1, 3, 2. The recording ends before the inscription.
- [1080p door, menu and restart, with sound](References/S3_Section2_N16/DoorAndRestart.mp4) · [timestamped input and state](References/S3_Section2_N16/DoorInput.txt). This separate run positioned the player on the gallery with flower, fragment, Q and three unplaced stones supplied. It used the actual inscription, 2 → 1 → 3 placement, door slide, leftward crossing and menu controls. The door was open at 7.06 s. At 7.60 s the crossing fired once and velocity reached zero. The frozen view kept the same camera (71.70, 11.13, −10), size 5.4, before and after capture. The [ending frame](References/S3_Section2_N16/Beyond.jpg) shows the open door and three glyphs behind the text.
- A and E were held on approach. With E still held, simulated D, Space, G, Q and Esc each left the player at (66.15, 8.30), velocity (0, 0), pause active, HUD hidden, zero drawable player renderers and the follow light disabled. E was released, then pressed afresh at 12.00 s. At 13.17 s MainMenu had one enabled listener, one enabled EventSystem and time scale 1. Down selected Settings, Up selected Start and Enter started a new game. The village appeared at 23.98 s with eight drawable player renderers, normal time and the corridor fill absent.
- [Performance and same-session re-entry log](References/S3_Section2_N16/PerformanceAndReentry.txt) · [before](References/S3_Section2_N16/BeforeFill.jpg) · [after](References/S3_Section2_N16/AfterFill.jpg). At 1920 × 1080 with capture off, Niamh stood at the collected mural. Four 1.7-second windows alternated all nine new lights off/on/on/off after settling. Off p95 frame intervals were 2.470 and 2.467 ms (734 and 739 frames), on p95 was 2.416 and 2.414 ms (737 and 738). Medians were 2.29–2.30 ms. This stationary Editor comparison showed no measurable slowdown. It does not measure mobile GPU time or worst-case frame pacing during jumps. A loader round trip through the village and back to S3 retained all four claims. After walking through the pickup areas again, four fires remained credited, all four triggers were disabled and all four light radii were 4.6.

## Review boundaries

All inputs were simulated in the original Editor. Earlier capture attempts included an inspection-helper null reference, a first-fire card interrupting the approach, and falls while tuning the simulated jump inputs. The first ending capture exposed the Core follow camera resetting to the lower corridor. The final code keeps SectionTwo's gallery camera pass running while it suppresses character drawing. The corrected ending recording and the 720p run exercise that change. The first three menu returns also logged a short gap between listeners. ChapterSceneLoader now keeps the Core listener enabled until the menu load completes. The earlier lighting recording ends before crossing. No standalone build, full campaign traversal or owner hands-on acceptance was performed.

## 720p and media checks

[ASTRAY](References/S3_Section2_N16/720p/Astray.jpg) · [monument](References/S3_Section2_N16/720p/Monument.jpg) · [fourth board](References/S3_Section2_N16/720p/Board4.jpg) · [ending text](References/S3_Section2_N16/720p/Beyond.jpg) · [input and state](References/S3_Section2_N16/720p/Route.txt). Separate native 1280 × 720 sessions repeated the menu prologue and the full Section 2 climb. At the ending, fresh A, Space, G, Q and Esc after releasing E each left the scene paused at the same position. Only the subsequent fresh E returned to MainMenu. The [village lighting check](References/S3_Section2_N16/720p/Chapter.txt) found the authored global light at 1.00 and the Core point light disabled.

All three MP4 files passed full decode and contained 1920 × 1080 H.264 video and stereo AAC at 48 kHz. Timed samples are held to 30 fps. Maximum sample gaps for chapter, lighting and door were 0.522, 0.113, 0.918 s. Decoded audio peaks were -11.5, -2.2, -5.4 dBFS. Scene-load gaps and recording overhead limit timing comparisons. [Media measurements](References/S3_Section2_N16/Media.json).

## Console and Editor handback

The original Editor compiled and ended in Edit Mode on one clean MainMenu scene, Game View index 3 (Full HD), main at 947d1fd with an empty index. No Git commit, push or LFS upload. [Editor state](References/S3_Section2_N16/Editor.txt) · [Console entries since receipt](References/S3_Section2_N16/Console.json).

Editor counters changed from 0 errors / 0 warnings / 1 log to 1 / 4 / 7. The one exception came from the temporary capture helper reading a missing optional camera component during its first attempt. It was corrected to read the active pipeline renderer. Three warnings came from Unity's Account API and one from a redundant Edit Mode stop. Six informational messages reported a missing listener during the three earlier returns. Following the listener handoff correction, the final 1080p and [720p repeat](References/S3_Section2_N16/720p/FinalDoorInput.txt) both returned, navigated and restarted with one menu listener and one EventSystem. Neither repeat produced a listener diagnostic or gameplay exception. A CLI stop request briefly lost connection during script reload. The same Editor reconnected and completed the checks.

For the next review, use the [owner timeline](References/S3_Section2_N16/Feedback.md). The chapter art, local lighting and temporary ending are implemented, compiled and exercised in Play Mode. Owner review of the visual balance, transition audio and hands-on movement remains pending.
