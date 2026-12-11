# Chapter II · Tomb Approach story R01

**10 December 2026 · TheFairyHill2D · Unity 6000.3.24f1**

Crossing the cleared Forest’s right boundary now plays two story pages, then the existing **CHAPTER II / THE RULES** cover, then returns control at the S2 slope. Natural playback, manual advance and Esc during the dissolve each completed once in the open Editor. All three kept the adventure balance and reached the slope with both investigations still incomplete.

[Watch the natural crossing with game audio](References/S2_Tomb_Approach_Story_R01/Natural.mp4) · [Manual advance](References/S2_Tomb_Approach_Story_R01/Manual.mp4) · [Esc during the dissolve](References/S2_Tomb_Approach_Story_R01/Escape.mp4) · [Design and Game View comparison](References/S2_Tomb_Approach_Story_R01/Design_and_Game_View.jpg)

## Scene and playback

The saved story scene is **Assets/Scenes/Ch2_S2_TombApproachStory.unity**, enabled at build index **8**. It owns the player, Story Pages canvas hierarchy, two picture layers during the dissolve, caption, NavigationHint and fade. During playback the loaded scenes were Core_Persistent, Ch1_S1b_ForestPath and Ch2_S2_TombApproachStory. At input release the list was **Core_Persistent and Ch2_S2_TombEntrance** on every route. Opening the story scene on its own in the Editor also played through to a usable S2 entrance. [Story scene](../Assets/Scenes/Ch2_S2_TombApproachStory.unity) · [Expanded live Hierarchy](References/S2_Tomb_Approach_Story_R01/Story_Hierarchy.png) · [Hierarchy components](References/S2_Tomb_Approach_Story_R01/Story_hierarchy.txt) · [Build registration](../ProjectSettings/EditorBuildSettings.asset)

Each movie starts in the Forest after the wall is clear. Times below are seconds from the start of that movie. “Input unlocked” is the first observed moment with the S2 cover complete and both gameplay and loader locks released.

| Route and actual input | Story loaded | Story unloaded | S2 loaded | Input unlocked | HUD at entry |
| --- | ---: | ---: | ---: | ---: | ---: |
| Natural, hold D across the boundary and through both pages | 3.181 | 11.388 | 11.443 | 15.082 | 2 |
| Manual, hold D and press Enter for the next page and again to finish. Repeat Enter during exit | 2.015 | 4.111 | 4.135 | 7.712 | 3 |
| Hold D, press and hold Esc 0.121 s into the page dissolve | 2.019 | 6.423 | 6.441 | 10.018 | 3 |

Each trace recorded one story load, one completion, one story unload and one S2 load with one chapter cover. The persistent HUD was hidden during the story. Niamh stood at (8.35, −0.261) on release. Keeping D held for another 0.35 seconds left X at 8.35 on all three routes, including the held-Esc run. Releasing and pressing D again moved her to X 9.022.

**Setup and persistence.** The driver started a new game from Main Menu, skipped the opening and collected a Village shamrock by contact. It used the level loader to enter the Forest and positioned Niamh at X 45.4 to reach the iron cross and Forest shamrock 09. The proximity lesson taught Iron Pulse. Keyboard Q started the wall sequence, Esc skipped its earlier memory, and the wall actually dispersed before filming. Every recorded crossing used the normal boundary trigger. Between recordings the driver reloaded the Forest and positioned Niamh near its exit to repeat it. S2 pickup 01 raised the first route’s balance from 2 to 3. Both Forest 09 and S2 01 remained collected on re-entry. [Playback, input, scene and audio traces](References/S2_Tomb_Approach_Story_R01/Play_Mode_traces.zip)

## Art and typography

| Page | Stable caption | Center from top left at 1920 / 1280 | Design size and stable duration | Game View frames |
| --- | --- | --- | --- | --- |
| 01 · Forest edge | Niamh followed the path out of the woods. | (943, 485) / (628.67, 323.33) | 30 px, 3.2 s | [1920 × 1080](References/S2_Tomb_Approach_Story_R01/Page_01_1920.png) · [1280 × 720](References/S2_Tomb_Approach_Story_R01/Page_01_1280.png) |
| 02 · Tomb door | A cold light shone beneath the hill. | (704, 968) / (469.33, 645.33) | 36 px, 3.8 s | [1920 × 1080](References/S2_Tomb_Approach_Story_R01/Page_02_1920.png) · [1280 × 720](References/S2_Tomb_Approach_Story_R01/Page_02_1280.png) |

Both PNGs matched the design drop by SHA-256. The sprite importers use the Forest entry settings, with a 4096 maximum. Unity rendered the full 2560 × 1440 and 2352 × 1323 source rectangles. Page 01 matched the v8 running silhouette and placed its single line to Niamh’s right against the dark trunks. Page 02 matched the hand-edited stone and grass line in the v6 review frame used by the v8 sequence. The low caption and right-hand navigation remained separate at both sizes.

Stable captions used Opening Fondamento, RGBA EFE3C2FF and group alpha 1. The navigation shared the caption material, with its dark underlay enabled, and used size 20 and RGBA EFE3C2DF. The data durations are 3.6 and 4.2 seconds including the incoming 0.4-second fade or dissolve. This leaves 3.2 and 3.8 seconds of stable art. The outgoing caption faded before the incoming one appeared. On the Esc route the caption group was at 0.395 when the key was pressed. The dissolve finished and the shared 0.4-second exit faded to black.

## Audio and investigations

The original Forest AudioSource continued advancing from its existing sample position through both pages. In the natural take its gain fell from 0.5 to silence over about two seconds late in page 02. *Under the Cold Canopy* began at about 14.23 seconds and reached its 0.30 target around 15.10. The faster routes shortened the Forest tail to the exit fade. The per-source trace showed zero overlapping music samples in the sampled updates, and the captured stereo mix contained digital silence between cues on all three routes. No corridor cue played. All three real-time H.264 recordings decoded with 48 kHz stereo AAC audio. Subjective listening approval remains with the owner.

At each arrival the shoeprints were hidden and both investigation flags were false. The satchel showed an empty Note page before investigation, one stone entry after E at the carved stone, and two entries after the shoeprint investigation. Walking over the threshold with the stone alone left it closed. After both entries it showed the existing end-of-preview panel, and E returned to Main Menu. [Empty Note](References/S2_Tomb_Approach_Story_R01/Note_0.png) · [Stone entry](References/S2_Tomb_Approach_Story_R01/Note_1.png) · [Both entries](References/S2_Tomb_Approach_Story_R01/Note_2.png) · [Threshold](References/S2_Tomb_Approach_Story_R01/Threshold.png)

## Changes and verification boundary

- Added the two-page [sequence asset](../Assets/_Project/Data/Storyboards/S2_TombApproach_v8.asset), story scene and enabled build entry. Updated the two preplaced painting importers in [S2_Tomb_Approach](../Assets/_Project/Art/Storyboards/S2_Tomb_Approach).
- Added a pre-level-change mode to the shared [sequence data](../Assets/_Project/Scripts/Gameplay/OpeningSequenceData.cs) and [player](../Assets/_Project/Scripts/Gameplay/OpeningSequencePlayer.cs). The [Core loader](../Assets/_Project/Scripts/Gameplay/ChapterSceneLoader.cs) retains the Forest and its music until the story reaches black, then unloads the story and continues to the existing S2 cover.
- The scoped pre-change checkpoint is `59cfd5b` on the existing `47ba479` base. Unity compiled successfully. During the three gameplay routes the Console logged the iron cross reveal and recorded no new warnings or errors. The Editor was restored to the clean MainMenu scene in Edit Mode.
- Owner visual and listening approval, standalone builds, non-16:9 displays and physical-controller input remain unverified.
