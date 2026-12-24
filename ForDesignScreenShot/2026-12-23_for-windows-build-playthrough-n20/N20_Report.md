# The Fairy Hills · N20 Windows playthrough

23 December 2026 · Workstation 06 · Windows x64 · Game version 1.0

[Download the Windows ZIP](<//Haoxi-SurfaceP/Users/Administrator/Documents/MyFlie/AsArtPortfolioTeaching/Animation_yichun/ShareWorkFolder/ForDesignScreenShot/2026-12-23_for-windows-build-playthrough-n20/Build/TheFairyHills_N20_Win64.zip>) · [Watch the full playthrough](<//Haoxi-SurfaceP/Users/Administrator/Documents/MyFlie/AsArtPortfolioTeaching/Animation_yichun/ShareWorkFolder/ForDesignScreenShot/2026-12-23_for-windows-build-playthrough-n20/Video/TheFairyHills_N20_Full_Playthrough.mp4>)

## Start a game

Extract the **entire ZIP** into a new folder. Double-click `./TheFairyHills.exe` at its root and choose **Start**. Keep `TheFairyHills_Data`, `UnityPlayer.dll`, `MonoBleedingEdge` and the remaining runtime files together. The archive includes `Readme.txt`. Choose Quit on the main menu to exit.

| Input | Action |
| --- | --- |
| A / D or left / right | Run. Hold Shift to walk. |
| Space | Jump. Hold for height. Advance pickup cards when prompted. |
| E | Push the gate, inspect clues, pick up relics, touch the carving or place a stone. |
| G and mouse | Open the satchel after finding the cross. Click tabs, use the scrollbar and press G to return. |
| Q | Use Iron Pulse at the thorns and reveal the way at the cross carving. |
| Left / right, then E | Select and place the matching Ogham stone. |
| Any key or Escape in story scenes | Advance or skip. Let them play for the full sequence. |

## Recording

A fresh Start in the extracted standalone player. The recording uses real-time Windows keyboard and mouse events, including timed holds and clicks. The route earns its own inventory. There are no debug commands, scene jumps, injected progress, Editor inserts, cuts or speed changes. Only this single take was used. An earlier rehearsal, with a long stop after the thorns, is excluded.

Windows Graphics Capture recorded the 2560 × 1440 game window, scaled to 1920 × 1080 at 30 fps. WASAPI loopback recorded the playback endpoint during the game without a microphone or added music. H.264 video and stereo AAC at 48 kHz. **06:53.767**, 12,413 frames.

## Video index

Times are elapsed minutes and seconds, rounded to the start of each beat.

| Time | What to watch |
| --- | --- |
| 00:00 / 00:02 | MainMenu, then Start and the prologue |
| 00:41 / 00:54 | Village, shamrock, jumps and gate |
| 01:13 / 01:22 | Forest path and Iron Cross pickup |
| **01:30** | First G. Relics shows the broken cord and the Iron Cross description |
| **01:38 / 02:02** | Q at the thorns, memory, then the pulse clears the way |
| 02:27 / 02:33 / 02:40 | Read the carved stone, inspect the prints and compare both notes |
| 02:44 / 03:18 | Enter the tomb, see the lights and collect Otherworld Fire |
| **03:24 / 03:28** | Jump across the first gaps, take the Silver Hairpin and watch its memory |
| 03:44 / 03:53 | Relics, then Memories with both unlocked entries |
| **04:04 / 04:08** | Pick up the fallen flower and see the meadow |
| **04:17 / 04:31** | Touch the wall, see the ancestral memory and its white return. G shows flower 1/1, fragment 1/1 and stones 0/3 |
| 04:44 / 04:59 | Examine the cross carving, then use Q to light the path |
| 05:01 / 05:10 / 05:17 | Pick up one cut below, three below and two above while jumping up the hidden platforms |
| **05:27 / 05:33 / 05:38** | All three patterns, Silver Hairpin detail and a second look at Stones 3/3, Available 3 |
| **05:46 / 05:51–05:55** | Read the inscription and place two above, one below, three below |
| **05:56 / 06:00** | The left door opens, Available falls to zero and Niamh walks through the olive transition |
| **06:20** | The stranger asks for Niamh’s name |
| **06:33 / 06:38** | Red flower and the fade to “To be continued…” on black |
| **06:41 / 06:44** | Niamh at the center of the stone circle, then MainMenu |
| 06:50–06:53 | Selection moves from Start to Settings and back. Quit was chosen after capture ended |

## Build and verification

Unity 6000.3.24f1 (4e7b9b5b6244), StandaloneWindows64, Mono, active global scene list. Build `build_4e2e0cbc4596` succeeded in 123.712 s. Unity reported 1,261,571,624 bytes, zero errors and 486 warnings. Of those, 460 concern ConvGeneric shader variants, 25 concern Sentis shaders and one indicates that Pipeline runtime support is disabled without RuntimePipelineConfig. The full route ran without a blocking fault. No gameplay, art, scene or build configuration fix was required.

The original Editor was stopped at a saved MainMenu. Local main at `947d1fd` had 23 tracked edits, 2,021 untracked files and an empty index. The build includes local N16–19, including the N19 central figure. It cannot be reconstructed from that commit alone. All 13 enabled scenes were present, in this build order.

1. MainMenu
2. Core_Persistent
3. Ch1_S1_Village
4. Ch1_S1b_ForestPath
5. ch1_S0_prologue
6. Ch1_S1b_ForestEntryStory
7. Ch1_S1b_IronPulseMemory
8. Ch2_S2_TombEntrance
9. Ch2_S2_TombApproachStory
10. Ch2_S3_ThresholdStory
11. Ch2_S3_TombCorridor
12. Ch2_S3_CorridorStory
13. Ch2_S3_Epilogue

The ZIP omits the non-shipping Burst debug folder. All 235 packaged files matched the source after extraction from the **shared ZIP** into a fresh folder. Launched that EXE through the Windows shell with no arguments, equivalent to double-clicking it. The separate player ran on Windows 10 build 19045 with Direct3D 12 and an RTX 4090. No additional PC or GPU was tested.

### Observations and limits

- The final Player.log spans the rehearsal and final take in the same process. It records a D3D12 info queue query failure (0x80004002) on startup, garbage collection of a ComputeBuffer at shutdown, and one unreleased 65,536-byte non-evictable D3D12 resource. No managed exception, missing scene or crash appeared. These diagnostics remain open for separate review.
- The mouse wheel input did not visibly move the Relics list during the first corridor visit. Clicking the lower scrollbar displayed the Silver Hairpin entry at 05:33. The Memories page also shows both items.
- FFmpeg decoded both complete streams with error handling enabled. The first export stalled while adding audio padding. The delivered file was muxed directly from the same recorded streams without padding. Both tracks start at zero. Video runs 413.767 s and audio runs 413.722 s, ending 45 ms earlier on the stationary menu. The stereo signal measured −22.2 and −21.6 dBFS RMS. Visual samples include the opening frame, the midpoint jump, the indexed items and the last menu frame. Sound was checked by decoding and measuring the output. Owner listening, picture and control review remain pending.
- Existing player settings and saves were left in place. No player preferences key or game save was found at intake. No settings were changed from the menu. Build-time rewrites of two font assets, project settings and three render settings were reversed from the baseline. All 93 protected files matched their intake SHA-256 before the documentation update. The earlier font investigation stays paused.
- No Git staging, commit, push or LFS upload. Local evidence is under `Docs/References/N20_Windows/` relative to the Unity project, including the extracted game, Run2/Player.log, input timestamps and stream metadata.

## Shared copies

Paths below are relative to the [N20 return folder](<//Haoxi-SurfaceP/Users/Administrator/Documents/MyFlie/AsArtPortfolioTeaching/Animation_yichun/ShareWorkFolder/ForDesignScreenShot/2026-12-23_for-windows-build-playthrough-n20/>). Both files were read back from the share and matched the local bytes and SHA-256.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `Build/TheFairyHills_N20_Win64.zip` | 483,195,957 | `B2051298BEC40CDDDB3DF746D843A8A3D07F0819B5B6FAA08F6C15D5FA840CD7` |
| `Video/TheFairyHills_N20_Full_Playthrough.mp4` | 258,119,939 | `2E0084EB3FC69956276BD67560779E1C5DC08EF2677BE58A306BD26ADBDDD356` |
