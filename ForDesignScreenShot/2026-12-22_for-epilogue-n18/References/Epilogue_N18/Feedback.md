# Owner review · The name beyond the stone door

[Implementation and validation](../../Epilogue_N18.md) · [Transition frames](Seams.jpg) · [Changed Unity files](UnityFiles.tsv) · [Console delta](Console.json)

## Door, music and exits

Start with the [1080p natural route with game audio](Natural.mp4). The video begins at the stone puzzle. The character crosses at 3.74 s, the cue begins near 4.30 s, and MainMenu loads at 40.05 s. The last second shows the menu. The capture uses the original elapsed time and stereo listener mix. A 30 fps video holds the preceding captured image between samples. The time index below is relative to each clip.

| Route | Runtime result | Recording | Trace |
| --- | --- | --- | --- |
| Natural | Door 3.74 s; menu 40.05 s | [Natural](Natural.mp4) | [Log](Logs/Natural.txt) |
| Quick | Door 3.76 s; back figure 6.27 s; flower 10.71 s; menu 11.17 s | [Quick](Quick.mp4) | [Log](Logs/Quick.txt) |
| ZoomEsc | Door 3.75 s; Esc at 9.08 s; menu 9.54 s | [ZoomEsc](ZoomEsc.mp4) | [Log](Logs/ZoomEsc.txt) |
| DialogueEsc | Door 3.71 s; Esc at 16.60 s; menu 17.06 s | [DialogueEsc](DialogueEsc.mp4) | [Log](Logs/DialogueEsc.txt) |
| FinalEsc | Door 3.72 s; back figure 6.27 s; flower 10.71 s; menu 11.16 s | [FinalEsc](FinalEsc.mp4) | [Log](Logs/FinalEsc.txt) |
| ClickFinal | Door 3.71 s; back figure 6.30 s; flower 10.77 s; menu 11.24 s | [ClickFinal](ClickAndAdvance.mp4) | [Log](Logs/ClickFinal.txt) |
| ChordFinal | Door 3.71 s; menu 5.93 s | [ChordFinal](HeldDoorEscape.mp4) | [Log](Logs/ChordFinal.txt) |
| Restored | Directly opened scene, natural playback to menu | 720p stills below | [Log](Logs/Restored.txt) |

## Stable frames and cue clock

The 1080p run enters through the door. The 720p run starts directly inside the saved epilogue after reimporting the intake copies of Opening Fondamento and the Liberation fallback. Times in the second column are the 44.1 kHz source sample clock in the 1080p run. Each trace also records the sample position, DSP time, page, zoom, prompt opacity and animated layer opacities.

| Beat | Cue (s) | Natural clip (s) | 1920 × 1080 | 1280 × 720 |
| --- | ---: | ---: | --- | --- |
| Vines | 1.451 | 5.74 | [Frame](1080p/Vines.jpg) | [Frame](720p/Vines.jpg) |
| Approach | 4.864 | 9.16 | [Frame](1080p/Approach.jpg) | [Frame](720p/Approach.jpg) |
| End | 6.251 | 10.55 | [Frame](1080p/End.jpg) | [Frame](720p/End.jpg) |
| Back | 7.659 | 11.96 | [Frame](1080p/Back.jpg) | [Frame](720p/Back.jpg) |
| Offer | 11.029 | 15.33 | [Frame](1080p/Offer.jpg) | [Frame](720p/Offer.jpg) |
| Glint | 12.373 | 16.66 | [Frame](1080p/Glint.jpg) | [Frame](720p/Glint.jpg) |
| Withdraw | 13.803 | 18.11 | [Frame](1080p/Withdraw.jpg) | [Frame](720p/Withdraw.jpg) |
| Question | 18.667 | 22.95 | [Frame](1080p/Question.jpg) | [Frame](720p/Question.jpg) |
| FirstThought | 24.107 | 28.41 | [Frame](1080p/FirstThought.jpg) | [Frame](720p/FirstThought.jpg) |
| Fork | 26.560 | 30.85 | [Frame](1080p/Fork.jpg) | [Frame](720p/Fork.jpg) |
| FlowerHold | 31.467 | 35.75 | [Frame](1080p/FlowerHold.jpg) | [Frame](720p/FlowerHold.jpg) |
| Flower | 33.109 | 37.40 | [Frame](1080p/Flower.jpg) | [Frame](720p/Flower.jpg) |

On approach, the empty doorway reaches the end framing before Niamh and the second line appear. The welcome, withdrawal, fork and flower frames show the caption positions relative to the pendant, path divide and flower. The seven R06 stills were compared against the Unity output. The right-hand thought waits for the left. The flower hold shows only the navigation prompt.

## Sound and handoff

The 48 kHz stereo capture contains the game mix. Four one-second windows of the source OGG were compared with downsampled mono listener audio. The constant offset below is relative to the capture clock in the log. Subtract 3.704 s to locate it in the natural video.

```text
Cue 2.000 s -> capture clock 10.019 s, offset 8.019 s, mono normalized correlation 0.9403
Cue 11.000 s -> capture clock 19.019 s, offset 8.019 s, mono normalized correlation 0.9246
Cue 22.000 s -> capture clock 30.019 s, offset 8.019 s, mono normalized correlation 0.9872
Cue 32.000 s -> capture clock 40.019 s, offset 8.019 s, mono normalized correlation 0.9822
```

Each trace ends at FINISHED for that Play Mode session. The logs show one active listener and EventSystem on the door route and at the menu. Natural playback returns without a key. A separate run advanced with a fresh left click, then E and Space. With A and E still held at the door, pressing a fresh Escape reached a fully black frame and stopped the cue before release. The menu loaded once after release. Repeated Space advances keep the early back figure readable, then advance through the flower to the menu. Esc was exercised during the zoom, noble sentence change and final page. Menu navigation selected Settings and then Start, and the [new village run](1080p/Restart.jpg) accepted movement.

Owner review remains open for the framing, caption readability, music balance and pacing on the target display and speakers. The checks used simulated keyboard input and the original Unity Editor. A standalone player build and physical-input playthrough remain unverified.
