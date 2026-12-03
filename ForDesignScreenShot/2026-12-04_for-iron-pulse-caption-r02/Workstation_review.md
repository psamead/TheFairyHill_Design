# First Iron Pulse memory captions R02

2026-12-04. The four pages after the first forest pulse use the revised layout in `Assets/_Project/Resources/FirstIronPulseStory.asset`. The FP01 handoff sits below two centered lines between the girls. FP02 moves the two lines up by 7% of the reference height. FP03 uses warm iron ink beneath the pendant and peach navigation text with its own underlay. On FP04, “In its light,” and “the thorn fell away.” sit on the same line either side of the vertical beam. Both clauses share the page fade.

Review from the forest's first Q in Game view at 1920 × 1080. Check spacing around the girls' faces, the pendant tip and the horizontal light beam. Look at the lower-right navigation hint during the FP03 hold and after advancing to FP04. The runtime scripts compiled offline. The reference-canvas preview and four original markups are in the design collection under `ForDesignScreenShot/2026-12-04_for-iron-pulse-caption-r02/`. Workstation Play Mode review of this revision is pending.

## Workstation Play Mode review · 4 December 2026

HAOXI-RTX, Unity 6000.3.24f1, 01:45:00–01:46:34 Shanghai time (UTC+8). The Game View and all four original PNGs measured 1920 × 1080. Each run staged Niamh near the forest pickup, collected the cross, learned Iron Pulse and triggered the memory through the first valid Q using scripted Unity Input System events. On the natural run, all four pages played through to the forest. Each screenshot was taken about 0.72 s into its page at full caption opacity, before the FP03 and FP04 animated star pulses.

| Page and original screenshot | Observation |
| --- | --- |
| [FP01 · Entrusted cross](06_playmode_fp01.png) | Both warm dark-brown lines are centered in the sky between the girls. Both ends clear the hair, including the longer second line. The hands and cross sit directly below the words. TextMesh Pro reported two lines and no overflow. |
| [FP02 · Broken cord](07_playmode_fp02.png) | Both lines remain on the right, diagonally opposite the cross on the lower left. Against the previous 1080p capture, the top of each line moved up 76 pixels, or 7.0% of the frame height. |
| [FP03 · Chest light](08_playmode_fp03.png) | The warm brown-gray caption (#655642) sits below the pendant. A dark clothing contour crosses the words “to glow.” The line remains legible. The peach navigation hint (#F1C1A2) has a visible dark underlay, and both NEXT and SKIP can be read on the pale clothing at native size. |
| [FP04 · Forest release](09_playmode_fp04.png) | “In its light,” and “the thorn fell away.” appear on one baseline above the horizontal light. The singular *thorn* is visible on the right. The gap between clauses keeps the vertical beam clear. The navigation hint returns to its regular cream color. |

### Key advance and fade

A fresh E press on FP03 advanced to FP04. In a repeat run with frame-by-frame opacity sampling, the outgoing peach hint and FP03 text had faded to 1.3% opacity at 0.158 s. At 0.161 s, both FP04 clauses were present together at 0.6% opacity and the hint had switched to its regular tint. Both clauses reached full opacity by 0.322 s and faded out together under FP04's white pulse. The four pages showed their intended line counts (2, 2, 1, 1). No caption or hint reported overflow, and the captured frames showed no clipping.

### Console and handoff

From the pre-refresh Console cursor through the end of the checks, Unity recorded zero new errors, one Unity AI Toolkit account-access timeout warning before playback, and three iron-cross pickup messages. The final Editor Console showed zero errors and two warnings in total. The Editor returned to MainMenu in Edit Mode at 1920 × 1080 with a clean scene. The original FP03 frame preserves the clothing-contour overlap for owner visual review.
