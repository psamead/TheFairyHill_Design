# R11 · Corridor subtitles, ground hairpin and Memories

All five requests were implemented locally and verified through directed Play Mode runs. [Watch the recording](References/S3_Corridor_Playtest_R11/Corridor_R11.mp4) or use the time index below. Owner review remains open.

## Receipt

Received 20 December 2026 at 11:31:24 CST (UTC+8). The shared brief and local copy match. All 17 supplied files and 13 project baselines matched the manifest. No prior R11 receipt or report found. Scope is limited to the five R11 requests.

Working on main at 5b38480470145cf6faf2d158a92d37a8b1111b4a. The 615 status entries include 17 modified tracked files and untracked work. The index is empty. Preserve the local R10 changes including TombCorridorSequence and SatchelPages, existing UI, scenes, fonts, menu, VillageGate, opening data and documentation edits. No commit, push or LFS operation.

Original Unity 6000.3.24f1, Edit Mode, one clean MainMenu, Game View index 3. Console cursor 4, zero errors, three warnings, zero logs. Recent history includes account access and Windows signature messages. The 00_Received.md receipt was returned and hash-checked before project edits.

## What changed

1. **Cold cross insert.** The frame in S3_CorridorStory now holds the two lines. TombCorridorSequence drives the insert independently of the ordinary page player. S3ColdPulse uses the existing caption and one temporary TMP sibling, aligned inward at 44% and 52% of frame width. Their common baseline is 76% down, moved slightly above the guide to clear the collar. Both borrow the Opening_Fondamento font from FirstIronPulseStory. OpeningSequencePlayer exposes the existing FP03 material recipe. At full visibility both lines measured 36, #655642 with a #F5CF80 edge at 0.12. The hint is #F1C1A2 with dark underlay. Text fades with the portrait and clears by full white. The second label is removed and the original font is restored. No edit to the forest asset or pulse timing. In the logs the insert still has the prior page index 0 because the custom sequence sets the picture directly. Identify it by S3_corridor_01b_U3_cold_v1.
2. **First viewing and replay.** HM01 retains its 44-point acquisition caption and centered 23-point prompt. HM02 adds “I made it for her.” at roughly 21% across and 75% down to favor the dark cloak. HM03 retains “She liked it that way.” and its prior position. Both have 45-point body text. The S3_HairpinReplay asset remains two frames. Both paths use the existing single-line NavigationHint, 20-point bottom-right at (0.60, 0.026) to (0.972, 0.073). Dark-background text is #EFE3C2 at full opacity for the body and 223/255 for the hint with underlay.
3. **Ground pin only.** Copied the supplied R06 transparent single prop from the local R11 input Art directory to `Assets/_Project/Art/Backgrounds/S3_TombCorridor/S3_Oisin_hairpin_r06_composite_v1.png`. SHA-256 of both files is `013609F3732C207D8FBE4CFDF64268F0A50B8D955C97F9D5E05A656460AEC14F`. New Sprite GUID `769bc314568dda6438e6a0df58c0d148`. Single, centered, 1200 × 1840, full rect, 100 pixels per unit, mipmapped, uncompressed. The old Hairpin.png (5F0431337F88…) and its meta remain. The corridor Hairpin root stayed at (23.8, −0.223), unrotated with the original 1.4-unit grounded interaction check. Only the new visual child turns 71° clockwise at uniform local XY scale 0.53. Petal flash is a sibling at (1.11, 0.38), reduced in size over the flower. See the [normal frame](References/S3_Corridor_Playtest_R11/Ground.jpg) and [5× detail](References/S3_Corridor_Playtest_R11/Flower_5x.png). The R08 satchel, HM01 and memory illustrations were retained.
4. **Memories.** SatchelPages and RelicSatchel return focus to the tab on entry and reopen. MemoryButton uses EventSystem selection for a single transparent or highlighted row, ignoring zero-motion pointer events. Keyboard navigation and pointer movement transfer that selection. Exiting a hovered row returns focus to the tab. Replay can restore the chosen row. Relics keeps its R10 scroller.
5. **Lit stones.** The S3_02_BlueFire_U4_R02 caption now centers at (24%, 53% from top) on the left wall. The single line remains size 42 with its four-second hold and original hint.

TombCorridorBuilder mirrors the two story placements and the ground prop. The original scene was edited selectively without a rebuild. Lighting bounds and unrelated TMP serialization changes from the Editor save were excluded. [Runtime and builder hashes](References/S3_Corridor_Playtest_R11/Changes.csv) include the scene, data, scripts and new art.

## Directed Play Mode evidence

Original Editor Game View with a temporary driver under Temp. No driver, synthetic pickup or recording component was saved into the scenes. The driver pre-set cross possession, learned pulse, cleared wall and unlocked iron memory on a fresh Core at the S2 spawn. Simulated Input System keys drove movement, jumps, G, E, Space, arrows, Enter and Esc. Simulated pointer events used actual uGUI raycasts, button handlers and wheel events. The driver called the level loader to enter S3. The first entrance then ran naturally. No physical keyboard or mouse session was recorded.

The count columns in the logs read shamrocks / fires. The first grass and first fire were dismissed with Space. Five grass carried into S3. The first fire showed 5 / 1 and later fires reached 5 / 3. E picked up the pin once. Re-crossing it and pressing E again did not trigger another sequence. The pin stayed owned through replay, with no new item or count change. The 720p repeat adds an S2 round trip and Esc during the next 01b to check cleanup and return to control.

## [Full-speed 1080p movie](References/S3_Corridor_Playtest_R11/Corridor_R11.mp4)

The linked seconds open individual frames. See [1080p input and text readings](References/S3_Corridor_Playtest_R11/R11.txt) and [720p repeat](References/S3_Corridor_Playtest_R11/Small.txt). Each clock starts at driver startup.

| Event | Movie seconds | 720p seconds |
|---|---:|---:|
| First shamrock | [5.083](References/S3_Corridor_Playtest_R11/Grass.jpg) | — |
| Grass revealed | [6.141](References/S3_Corridor_Playtest_R11/GrassAfter.jpg) | — |
| One memory, initial entry | [9.715](References/S3_Corridor_Playtest_R11/One.jpg) | [7.713](References/S3_Corridor_Playtest_R11/Small_One.png) |
| Down selects cross | [9.976](References/S3_Corridor_Playtest_R11/OneKey.jpg) | [8.064](References/S3_Corridor_Playtest_R11/Small_OneKey.png) |
| Enter starts replay | [11.267](References/S3_Corridor_Playtest_R11/IronReplay.jpg) | — |
| Esc returns to one item | [11.968](References/S3_Corridor_Playtest_R11/EscReturn.jpg) | [10.324](References/S3_Corridor_Playtest_R11/Small_EscReturn.png) |
| 01b split caption | [21.861](References/S3_Corridor_Playtest_R11/Cold.jpg) | [20.346](References/S3_Corridor_Playtest_R11/Small_Cold.png) |
| Full white, no text | [23.762](References/S3_Corridor_Playtest_R11/White.jpg) | [22.210](References/S3_Corridor_Playtest_R11/Small_White.png) |
| 02 left wall | [28.430](References/S3_Corridor_Playtest_R11/Stones.jpg) | [26.923](References/S3_Corridor_Playtest_R11/Small_Stones.png) |
| First fire | [36.313](References/S3_Corridor_Playtest_R11/Fire.jpg) | — |
| Fire revealed | [37.372](References/S3_Corridor_Playtest_R11/FireAfter.jpg) | [35.882](References/S3_Corridor_Playtest_R11/Small_FireAfter.png) |
| Ground pin at normal scale | [42.094](References/S3_Corridor_Playtest_R11/Ground.jpg) | [40.666](References/S3_Corridor_Playtest_R11/Small_Ground.png) |
| Within E range | [43.145](References/S3_Corridor_Playtest_R11/Near.jpg) | [41.798](References/S3_Corridor_Playtest_R11/Small_Near.png) |
| HM01 retained | [45.928](References/S3_Corridor_Playtest_R11/Card.jpg) | [44.611](References/S3_Corridor_Playtest_R11/Small_Card.png) |
| HM02 first play | [47.773](References/S3_Corridor_Playtest_R11/Made.jpg) | [46.557](References/S3_Corridor_Playtest_R11/Small_Made.png) |
| HM03 first play | [51.377](References/S3_Corridor_Playtest_R11/Liked.jpg) | [50.267](References/S3_Corridor_Playtest_R11/Small_Liked.png) |
| Walk back and press E again | [56.765](References/S3_Corridor_Playtest_R11/Recross.jpg) | [55.521](References/S3_Corridor_Playtest_R11/Small_Recross.png) |
| Two memories, initial entry | [57.528](References/S3_Corridor_Playtest_R11/Pair.jpg) | [56.353](References/S3_Corridor_Playtest_R11/Small_Pair.png) |
| Relics bottom | [58.958](References/S3_Corridor_Playtest_R11/RelicsBottom.jpg) | [57.854](References/S3_Corridor_Playtest_R11/Small_RelicsBottom.png) |
| Relics top | [59.974](References/S3_Corridor_Playtest_R11/RelicsTop.jpg) | [58.809](References/S3_Corridor_Playtest_R11/Small_RelicsTop.png) |
| Re-enter with idle pointer | [60.820](References/S3_Corridor_Playtest_R11/Reenter.jpg) | [59.731](References/S3_Corridor_Playtest_R11/Small_Reenter.png) |
| Down selects cross | [61.080](References/S3_Corridor_Playtest_R11/First.jpg) | [60.065](References/S3_Corridor_Playtest_R11/Small_First.png) |
| Pointer selects pin | [61.625](References/S3_Corridor_Playtest_R11/Hover.jpg) | [60.685](References/S3_Corridor_Playtest_R11/Small_Hover.png) |
| Up returns to cross | [62.112](References/S3_Corridor_Playtest_R11/Keyboard.jpg) | [61.240](References/S3_Corridor_Playtest_R11/Small_Keyboard.png) |
| Pointer exit | [63.201](References/S3_Corridor_Playtest_R11/Exit.jpg) | [62.402](References/S3_Corridor_Playtest_R11/Small_Exit.png) |
| HM02 replay | [64.330](References/S3_Corridor_Playtest_R11/ReplayMade.jpg) | [63.627](References/S3_Corridor_Playtest_R11/Small_ReplayMade.png) |
| HM03 replay | [67.754](References/S3_Corridor_Playtest_R11/ReplayLiked.jpg) | [67.151](References/S3_Corridor_Playtest_R11/Small_ReplayLiked.png) |
| Return to active pin row | [71.808](References/S3_Corridor_Playtest_R11/Back.jpg) | [71.002](References/S3_Corridor_Playtest_R11/Small_Back.png) |
| Reopen with neither row lit | [73.311](References/S3_Corridor_Playtest_R11/Reopen.jpg) | [72.578](References/S3_Corridor_Playtest_R11/Small_Reopen.png) |
| G close and movement | [74.551](References/S3_Corridor_Playtest_R11/Restored.jpg) | [73.902](References/S3_Corridor_Playtest_R11/Small_Restored.png) |
| Revisit during 01b | — | [87.289](References/S3_Corridor_Playtest_R11/Small_PreSkip.png) |
| Esc clears the insert | — | [88.200](References/S3_Corridor_Playtest_R11/Small_Skipped.png) |
| Movement and no repeat pickup | — | [89.139](References/S3_Corridor_Playtest_R11/Small_Moved.png) |

## Results and limits

- One-item entry measured 0.00 fill. Down selected Iron Cross, Enter began replay, and Esc returned to the bag. At double entry, tab re-entry, a zero-delta pointer event on Iron Cross and full reopen, both fills measured 0.00. Down, movement to the pin, then Up changed the highlight from cross to pin to cross. At each step the selected fill was 0.17 and the other 0.00. Moving out after hovering cleared both. A click on Silver Hairpin replayed HM02 and HM03, with the active row retained on return. G closed the bag and movement resumed. Both wheel limits were reached in Relics.
- The close-up showed one line on either side of the cross, with no caption at peak white. The stones text cleared the door and the figure. Both memory images showed one hint on first play and replay. At gameplay size the new pin showed the red flower on the right, a visible silver loop and a leftward point near the stone surface. The prompts remain small over detailed artwork. Final legibility and pin identification are owner decisions.
- [Movie measurements](References/S3_Corridor_Playtest_R11/Media.json) record 2,175 source frames with zero failed readbacks. The movie preserves elapsed time at 30 fps, holding samples across gaps up to 0.113 s. Full decode passed, 1920×1080 H.264, 75.13 s, non-silent 48 kHz stereo AAC from the game listener. [Checksums](References/S3_Corridor_Playtest_R11/SHA256SUMS.txt) cover the evidence.
- Updated Docs/AI/UnityProjectContext.md and Docs/CH1_UNITY_PROGRESS.md. No staging, commit, push, LFS, full scene rebuild, standalone build or automated test suite. End-to-end menu progression, physical controls and subjective sound and image quality remain unverified. The directed checks are separate from owner acceptance.

[Editor state](References/S3_Corridor_Playtest_R11/Editor.txt) at 11:43 CST shows successful compilation, zero Console errors and seven warnings. The four additional entries after cursor 4 were Account API timeouts. No new runtime exception observed. Original MainMenu restored as the only scene, clean and stopped, Game View index 3. Replay data contained two frames. After Esc on the 720p revisit the insert was gone, the ground sprite remained absent, counts stayed at 5 / 3 and movement resumed. The shared delivery marker records verified copies.
