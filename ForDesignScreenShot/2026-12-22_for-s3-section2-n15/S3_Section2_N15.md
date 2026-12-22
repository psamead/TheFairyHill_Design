# S3 Section 2 · N15 · 22 December 2026

Received at 04:10 CST (UTC+8) in the original TheFairyHill2D project. No prior local N15 report or shared receipt, delivery or publication record. Dispatch SHA-256 B1008F681F8A0DF266459AE5CE8993857D7F7C02FEC5CAF9D219FA7EE2FBBABA matches project context. All 85 inputs and 25 baselines match size and SHA-256.

main at 5b38480470145cf6faf2d158a92d37a8b1111b4a, index empty. 25 tracked modifications and 621 untracked status entries including R10, R11, N14 and unrelated work. Unity 6000.3.24f1 ready in Edit Mode, single clean MainMenu, Game View 3. Console cursor 21 with 0 errors, 7 warnings and 5 logs including pre-existing signature messages. No compile failure.

Scope at receipt is the approved R10 revision through Beyond the stone door and a single epilogue event. Keep existing work. Unity-only publication follows verified handoff.

## Result

Implemented in the original project. [Continuous recording](References/S3_Section2_N15/Corridor_N15.mp4) · [Review notes](References/S3_Section2_N15/Feedback.md) · [Timestamped input and state](References/S3_Section2_N15/N15.txt). The player crossed twice and the event ran once. Owner review of art, text, movement and sound remains open. No standalone build or manual acceptance session. Check the dated 01_Delivery and 02_Publish records separately for transfer and Git status.

## Route in Editor Play Mode

The 1920 × 1080 run starts directly in Ch2_S3_TombCorridor with prior forest prerequisites supplied in memory. Inputs were simulated through the Input System and UI. The opening is skipped at 2.77 s. No position edits or Section 2 inventory grants during this run. Times are capture landmarks, not exact cue starts.

| Seconds | Action and observed result |
| --- | --- |
| 5.27–22.75 | First fire, hairpin interaction, HM02 and HM03 first viewing, G memory replay and focus back on Silver Hairpin. |
| 27.87–31.86 | Normal exit with five fires. First new flight, E on the flower, then the meadow. |
| 35.57–45.47 | Wall beats, white at 40.21, core at 40.65, blue reveal at 41.84, clean art at 43.90, fade at 44.52 and control back. |
| 48.24–55.31 | Nine fires. Early Q ineffective. One E, [center inspection](References/S3_Section2_N15/Pose.jpg), J1 and J2 with default timing. |
| 59.99–63.04 | All four boards at alpha 1 without collision. Q during the overview had no effect. After settling, Q enabled the route. |
| 64.74–77.77 | Automatic pickups in order 1, 3, 2. G review returned to Stone 1. |
| 80.71–87.72 | Fourth landing, upper gate, wrong choice spent nothing. Placed 2, closed and resumed with one placed, two available. |
| 88.55–90.03 | Finished 2 → 1 → 3. [Mid-slide](References/S3_Section2_N15/Half.jpg) x 1.65, barrier active. [Open](References/S3_Section2_N15/Open.jpg) x −0.07, barrier off. Both y 8.30. |
| 91.72–94.46 | Beyond the stone door, E return, second crossing, E return. One event, nine fires, three placed, unpaused. |

[Media data](References/S3_Section2_N15/Media.json) records 2,715 successful samples with zero capture failures. Original elapsed time is preserved by holding samples to 30 fps, with a maximum sample gap of 171.5 ms. Decoded H.264 94.467 s and stereo AAC 48 kHz 94.466 s. The captured mix has 2 dB attenuation, decoded peak −2.1 dB and mean −25.9 dB. This capture is unsuitable for frame pacing measurements.

## Separate 1280 × 720 checks

- [Branch](References/S3_Section2_N15/720p/Branch.txt) and [Right](References/S3_Section2_N15/720p/Right.txt) use local positioning near the first exit, one prior fire and controlled hairpin state. Missing pin blocked departure. Four new claims raised one to five, including on a route with no flower or memory. Retracing stayed at five. Left x 31.11 and right x 33.24 flank center x 32.77. Tested manual advance and Esc, held direction through pickup, release and fresh press.
- Reached the gate with three stones but missing flower and memory. Fell back to the floor with 132 retained, recovered both, replayed the wall with skip and advance, climbed again and completed the gate. The inscription and memory flags survived. Wrong choice, close and resume, return and repeat crossing also exercised.
- [Prologue](References/S3_Section2_N15/720p/Opening.txt) started in its own scene. OP01 and OP03 both showed the eye revisions. [Forest](References/S3_Section2_N15/720p/ForestView.txt) positioned at x 45.6, collected the cross, learned Q, showed FP01, skipped, cleared the wall and replayed FP01. Focus returned to Iron Cross. An earlier attempt pressed Q before learning it and did not open the story. A transition capture was repeated later to show the unobscured art. [First view](References/S3_Section2_N15/720p/ForestView_FP01.png) and [replay](References/S3_Section2_N15/720p/ForestView_ReplayFP01.png) both use FP01_cross_eye_v2. No full menu-to-corridor campaign run.

## Mural motion

[Camera data](References/S3_Section2_N15/Camera.csv) · [before](References/S3_Section2_N15/Before.csv) · [after](References/S3_Section2_N15/After.csv). Separate unrecorded 1080p Editor runs with positioned setup, fixed step 0.02 s, Rigidbody2D interpolation, constant D then A. The isolated change was the horizontal follow sample in SectionTwo.LateUpdate. End-of-frame time deltas measure interval, not CPU profiler cost. The flat subset x 10–23.9 is inside follow x 9.6–28.8. Controls x 3–9.5 and 29–34 had stationary cameras for at least 99.8% of samples, p95 intervals 2.26–2.43 ms. Speed stayed near 5.6 units/s.

| Follow samples | p95 interval ms | p95 camera step px | Stationary % | Player x px |
| --- | ---: | ---: | ---: | ---: |
| Before right | 2.278 | 11.20 | 89.09 | 948.80–959.99 |
| Before left | 2.277 | 11.20 | 89.12 | 960.01–971.19 |
| After right | 2.370 | 1.33 | 0 | 960 |
| After left | 2.279 | 1.28 | 0 | 960 |

Flat-only p95 steps dropped from 11.2 to 1.35 and 1.28 px. No generation-zero collections in measured segments. The allocation counter returned only zeroes and cannot establish allocation cost. The comparison isolates the fix before the remaining visual changes. Final route rechecked the slope, mural, overview, landings and fall. No global camera, physics or forest Q tuning.

## Implementation and boundaries

[File inventory](References/S3_Section2_N15/Implementation.csv) includes the required R10, R11 and N14 worktree dependencies and paired metadata. [Sprite provenance](References/S3_Section2_N15/NewSprites.csv) and [previous references](References/S3_Section2_N15/refs.txt) identify the five swaps and other imports. The supplied wall_u2_r10 and R10 index, gold.js, R05 effects and sweep informed this revision. [Offline extraction](Tools/S3Section2N15.cjs) uses the supplied local design input and Playwright. The input snapshot and web controls stay out of runtime. The nine direct copies include five eye images, Flower_v2, Meadow_v2 and the two original R08 inserts. The remaining eleven images include prepared U2 slab, rims, gate layers and light effects. Existing originals and scene links remain. First hairpin and replay read the same two storyboard images.

- SectionTwoWorld reuses S3FirePickup at 3.55, 12.4, 15.25 and 26.8 with independent keys. SectionTwoPages uses the shared framed acquisition card and bottom text at −378 and −498. Satchel review preserves its underlying page under a dark overlay. Progress yields to prompts. Same-floor distance below 1.16 triggers stone cards.
- Wall timing uses 0.4 s of white, reveal from 0.64 to 1.80, clear by 3.10, one second still and fade through 4.82. No extra question. SectionTwoResonance uses the tomb inspection rig and local visual offsets only. Gold travel uses an animated strand and sprites as a Unity approximation. The authored J1 and J2 timing is 3.6 and 4.4 s. The overview resumes at 2.50 through 6.00. Only the nearest eligible board is shown after Q, with gold silhouette and shared double ripple.
- The gate moves the cutout and three glyphs together by 3.372 units over 1.16 s and releases collision at 95%. The camera opens left by up to 1.9 units with mirrored upper edge fill. Reused three village creaks with local repeat avoidance and a final latch at 0.7. Exact audio mix, all random permutations and perceived alignment still need owner review. SectionTwo.BeyondDoor is guarded by GameState.SectionTwo.TryCross. No epilogue scenes, name selection or view-switch system.
- [21 rule checks](References/S3_Section2_N15/Checks.txt) passed. [Editor handback](References/S3_Section2_N15/Editor.txt) shows compilation successful, one clean MainMenu, Edit Mode and Game View 3. The one new error was an editor command timeout during refresh. Import completed, subsequent commands and runs succeeded. Four Account API warnings and three cross logs were added. No new gameplay exception observed. Existing unrelated menu, font, Core and village changes are preserved locally. The pre-existing local Core walk setting is 2.3 versus 2.4 on the starting branch. The measured run speed is 5.6 in both.
