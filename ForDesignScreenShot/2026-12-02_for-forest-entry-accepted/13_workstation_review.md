# Forest entry scene and caption parity

2 December 2026 · Implemented, compiled and exercised in the workstation Editor. Owner visual and sound review is pending.

## Scene handoff

[Ch1_S1b_ForestEntryStory.unity](<//haoxi-rtx/C/Users/Administrator/Documents/UnityProject/TheFairyHill2D/Assets/Scenes/Ch1_S1b_ForestEntryStory.unity>) contains the saved overlay canvas, ForestEntryV6 player, Story Pages, caption, navigation hint and fade. The village exit loads this scene additively before loading ForestPath. Awake covers the load and hides the HUD. The page clock waits for the forest bootstrap. The three completion routes fade the pages out and unload the story scene. Unity reported enabled build index 5, matching [EditorBuildSettings.asset](<//haoxi-rtx/C/Users/Administrator/Documents/UnityProject/TheFairyHill2D/ProjectSettings/EditorBuildSettings.asset>).

The [expanded Hierarchy](01_hierarchy.png) shows the forest story alongside Core and ForestPath. Each stable sample found one story player. After every exit the SceneManager list contained Core_Persistent and Ch1_S1b_ForestPath. The three recordings follow scripted pointer and Input System keyboard events through the real menu and village gate. Playback speed follows the captured unscaled clock. All three exports decoded with stereo audio.

| Route | Observed handoff |
| --- | --- |
| [Natural](10_natural.mp4) | Three pages. Final fade began at 13.22 s and control returned at 13.65 s. |
| [Manual](11_manual.mp4) | Fresh E presses advanced through the last page. Control returned at 3.61 s. Movement, jump, bag and Q inputs during the first dissolve left the player stationary, bag closed and pulse inactive. |
| [Skip](12_skip.mp4) | Esc arrived 0.081 s into the first dissolve. Control returned at 1.56 s with the pause menu closed. |

Every exit recorded one completion, zero horizontal drift, HUD visible, gameplay unlocked, forest music playing and the same spawn (3.50, 0.00). Fresh movement worked on all three. On the natural route, the player picked up the cross, opened and closed the satchel, triggered the Q story, advanced to its second page and skipped. The pending strike produced one beam. Wall dissolution began 3.00 s after contact, the collider disabled and the player passed through.

## Caption comparison

The forest pages now use the prologue's common TMP material and stable caption color #EFE3C2. The shared underlay is RGBA (0.02, 0.04, 0.06, 0.90), Y −0.35, dilate 0.45 and softness 0.24. All six forest samples measured caption and page group alpha 1 and the body and visible hint shared a material. The 20-point bottom-right hint reads **ANY KEY — NEXT · ESC — SKIP** at alpha 223/255. It fades with the caption during each 0.4 s dissolve. The forest body retains its 50-point size, original framing and 2/2/3 lines. Measured baseline spacing was 48 px at 720p and 72 px at 1080p.

| Stable frame | 1280 × 720 | 1920 × 1080 |
| --- | --- | --- |
| OP02 | [720p](02_op02_1280.png) | [1080p](06_op02_1920.png) |
| FE00 | [720p](03_fe00_1280.png) | [1080p](07_fe00_1920.png) |
| FE01 | [720p](04_fe01_1280.png) | [1080p](08_fe01_1920.png) |
| FE02 | [720p](05_fe02_1280.png) | [1080p](09_fe02_1920.png) |

Unity reported successful script compilation and zero Console errors after playback. The single warning came from the Unity AI Toolkit account-service timeout. The Editor was returned to the village in Edit Mode.
