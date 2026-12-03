# Unity workstation report

Four-page sections from Unity Docs/First_Iron_Pulse_Story_2026-12-01.md. Media links point to the archived copies.

## Four-page integration · 3 December 2026

The accepted chest-light entrance reveals four pages where the two placeholder illustrations previously appeared. FP01 uses the entrusted cross v4, FP02 the fallen cross v2, FP03 the selected chest close-up with its v2 pulse, and FP04 the U3 forest with the U1 pose and its v1 pulse. Timings are 4.5, 4.0, 4.2 and 4.2 seconds. The last two captions read “The iron cross began to glow.” and “In its light, the thorns fell away.” The final two pages allow 1.5 seconds of reading time before the 2.70-second native overlay animation. FP03 dissolves from white to FP04, and FP04 reveals the retained forest through white before the original first strike.

The `Assets/_Project/Resources/FirstIronPulseStory.asset` references `Assets/_Project/Art/Storyboards/Iron_Pulse_Memory/`. The pulse layers share the image transform and use each cross's own anchor. The caption group fades with the white cover. Nine PNG digests match the design files. Scene registration, the forest trigger and all ten sprite references were checked. The gameplay assembly compiled with the project Bee response and Unity 6000.3.24f1 Roslyn to a scratch directory. Editor import, visual playback, manual advance, skip and return to the first strike still await workstation review.

## Workstation Play Mode review · 3 December 2026

The first valid forest Q opened FP01 → FP02 → FP03 → FP04 in Unity 6000.3.24f1. All three exits resumed the first strike once and restored movement. Two visual issues remain open for owner review.

### Forest return and page navigation

Each recording starts just before Q. In the actual workstation Editor, Niamh was positioned near the pickup, collected the cross and learned Iron Pulse. The capture used scripted Unity Input System key events and the normal gameplay handlers. Holding the initiating Q kept FP01 selected. The forest stayed loaded throughout.

| Recording | Route | Story completions / beam instances | Contact to wall dispersal start | Movement after control returned |
| --- | --- | --- | --- | --- |
| [Natural · 1280 × 720](01_natural_720p.mp4) | All four pages timed out | 1 / 1 | 3.01 s | +2.46 world units |
| [Advance · 1920 × 1080](02_advance_1080p.mp4) | Fresh E presses advanced each page, including FP04 | 1 / 1 | 3.03 s | +4.70 world units |
| [Esc · 1920 × 1080](03_skip_1080p.mp4) | Esc about 0.10 s into the 0.32 s FP02 → FP03 dissolve | 1 / 1 | 3.01 s | +5.15 world units |

In each run the memory scene unloaded, the wall dissolved, its blocking collider disabled, and a fresh D press moved Niamh. All three H.264 recordings decoded end to end with stereo AAC audio.

**Forest reveal discrepancy.** The brief calls for FP04 to reveal Niamh already holding up the cross. At 21.16–21.40 s in the natural clip, the veil reveals her standing with her arm down. The raised pose appears at about 21.43 s, before the beam. The current ThornWall coroutine calls TryShowRaisedCross after the story unloads. [Frame sequence](04_forest_reveal.jpg)

### FP03 and FP04 effects

Compared the natural playback against the FP03 v2 and FP04 v1 design movies at matching effect times. After the 1.5 s caption lead-in, the star brightened, contracted and brightened again at each illustrated cross. The broken arc and circular ring expanded over stationary, sharp artwork. The ring passed the frame edges as the white cover rose. FP03 then revealed FP04. For each page, all 23 source frames sampled between page times 3.70 and 4.20 s measured RGB 255 throughout the frame. FP03 begins at 12.32 s in the natural recording and FP04 at 16.52 s. [Design and Unity frames](05_pulse_comparison.jpg)

### Captions and lower-right hint

FP01 and FP02 each showed both complete English lines, including the accent in Oisín, at 1280 × 720 and 1920 × 1080. FP03 and FP04 each displayed their single authored line. TextMesh Pro flagged FP01's caption rectangle as overflowing at both sizes, although all words and punctuation remained visible. [Caption crops at both resolutions](06_two_line_captions.jpg)

**FP03 hint contrast.** The lower-right navigation hint fits on one line on all four pages. Its pale lettering is difficult to distinguish against FP03's cream background at both resolutions. [Hint crops on all four pages](07_navigation.jpg)

### Import and Console

After an asset refresh, the Editor resolved all four page sprites and both sets of effect layers, including the shared ring. All nine local PNGs matched the design originals by SHA-256. Unity reported successful compilation, zero Console errors and one pre-existing warning. The three runs added three pickup messages and zero warnings or errors. The Editor returned to the clean MainMenu scene in Edit Mode. This workstation pass produced the recordings and review documents. Runtime edits and owner visual acceptance remain outstanding for the two visual findings.
