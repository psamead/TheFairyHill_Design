# N19 · Stone door and epilogue

Received 2026-12-23T04:22:13+08:00 on workstation 06. Dispatch SHA-256 EF38A43909E706283C9157B7BC8186662F761E917103B661DDA40538881BFA3A. All 8 files matched the manifest by size and SHA-256. Manifest SHA-256 073C3CE1914C2858783CBBC116394CBADEA3A93A4B02568292795D67350A4FD9. The only new runtime artwork is the approved 1920 × 1080 S5_back_v3.png.

Unity 6000.3.24f1 PID 20716 in Edit Mode with a clean MainMenu, Game View 9. Console cursor 60, zero errors, two warnings and two logs. Local main 947d1fd, empty index, 23 tracked edits and 1,949 untracked files. Verified pre-edit copies include the three current TMP assets and affected N18 files. The earlier font investigation is paused.

## Result

The ancestor memory now fades to white before the carving returns. Crossing the open left door blends the gallery into the vines through olive green. After the flower, **To be continued…** appears on black, followed by the approved stone circle and the playable MainMenu. The question about Niamh’s name remains unanswered.

[Watch the 1080p Play Mode recording with sound](References/Epilogue_N19/N19.mp4) · [Time index, screenshots, manual advance, Escape and restart](References/Epilogue_N19/Feedback.md)

## Changes

- In SectionTwoPages.cs the white overlay covers both figures, the palm effect, captions and navigation over 0.60 s. The memory layers are disabled at full white. The overlay and camera push recede over 0.70 s to show the original live mural. E at the carving works again for replay.
- The existing left-door coroutine retains the pause, input lock and single crossing event. SectionTwoPages.cs fades the gallery and its music over 0.50 s. The corridor holds #91926B through additive loading. EpiloguePlayer.cs starts behind the same opaque color and reveals the vines over 0.65 s on the original cue clock.
- The red flower, captions, prompt and cue fade together over the final 0.90 s. A fresh advance on the flower also fades into the closing sequence. The 2.70 s black card uses Opening Fondamento, 73.5 reference units at 1080p, equivalent to 49 at 720p. Its U+2026 title fades in from 0.20 to 0.70 s and out from 2.15 to 2.60 s. The 3.60 s teaser fades in and out over 0.65 s at each end. Both shots accept a fresh advance or Escape.
- Ch2_S3_Epilogue.unity gained a centered title and full-frame image above the curtain. S5_back_v3.png contains the figure, foot shadow and ground. The PNG and generated .meta are the only new runtime files. The PNG matches the input byte for byte. Existing GUIDs, N17 portraits, N18 artwork, score and storyboard were checked against intake. [Unity file list with hashes](References/Epilogue_N19/UnityFiles.tsv) · [Preserved files](References/Epilogue_N19/Preservation.tsv)

## Original Editor checks

Five door crossings each produced one BeyondDoor event and one menu load. In the 1080p and 720p natural runs, E activated the actual wall interaction. The 1080p run also revisited the carving and advanced with Space. Each returned control to the corridor. A temporary driver supplied prerequisites and positioned Niamh near the carving or on the upper gallery. Simulated Input System keys operated the inscription puzzle, walked left through the real trigger, navigated the epilogue and restarted the game. Camera and HUD states came from the game.

Holding A and E through entry left the vines on page one. A fresh tap during approach reached the back figure. Holding Space to advance the title left the stone circle visible. Releasing and pressing again returned to MainMenu. Escape on the title reached the menu in 0.430 s, and Escape on the stones in 0.429 s. These times include scene loading. The natural run selected Settings and then Start, skipped the opening, and moved Niamh 1.68 world units in the village. The menu and restart samples show one listener, one EventSystem, normal time scale and released pause.

The glint at cue 12.373 s and withdrawal at 13.867 s matched the existing beat. Four source comparisons, including the window from 11 to 12 s, measured the same 24.546 s offset against the uncut capture clock. The listener mix fell to zero during the closing shots. Only the menu track played at the menu check. [Audio and frame measurements](References/Epilogue_N19/Timing.txt)

## Handback and review

The original Unity Editor returned to a clean MainMenu in Edit Mode, Game View index 9. Compilation succeeded. Console counters changed from 0 errors, 2 warnings and 2 logs to 0 errors, 3 warnings and 2 logs. Entry 61 (warn) — Account API did not become accessible within 30 seconds. This may be due to network issues or editor focus. [Console since cursor 60](References/Epilogue_N19/Console.json) · [Editor status](References/Epilogue_N19/Editor.json)

Unity serialized Opening_Fondamento and the Liberation fallback during authoring. Both were restored and reimported from this round’s verified copies before playback. All three current fonts match N19 intake. The earlier N18 font investigation remains paused. Git stayed on local main at 947d1fd with an empty index. No publication occurred.

The review video uses a single cut at five seconds, with original elapsed time on both sides. It is 52.57 s long. The 51.2 s design edit has a different door lead-in. The observed cue-to-menu interval was 42.06 s. With timestamped capture, brief frame holds are possible. The longest sample interval in the main cut was 128 ms and the separate restart clip includes a 566 ms interval during loading. Physical controls, a full campaign and a standalone build remain unverified. Owner approval of picture, pacing and sound is pending.
