# R05 · White cross pulse on the forest thorn wall

1 December 2026 · Unity 6000.3.24f1 · Ready for owner visual review

[Full Game View with game audio](References/White_Cross_Pulse_R05/Forest.mp4) · [Normal-speed impact loop](References/White_Cross_Pulse_R05/Impact.gif) · [R04 comparison](Impact_Cross_Layers_R04_Review.md)

The four white arms now taper continuously from a broader base to a point. They extend and retract together while rotating between the gold tips. For the clearest comparison in the full recording, watch **9.30–10.10 s**. The visible white radius goes from about **62 to 30 to 63 pixels** over one 0.80-second cycle.

| MP4 time | GIF time | What to compare |
|---|---|---|
| 7.70 s | 0.00 s | First contact at 62% overall scale. The white arms start extended, about 37 px from the center. |
| 8.10 s | 0.40 s | First contraction, about 20 px. All four tips remain visible as the entire flash grows. |
| 8.50 s | 0.80 s | First re-extension, about 60 px. The surrounding gold star and halo are approaching full size. |
| 9.30, 9.70, 10.10 s | 1.60, 2.00, 2.40 s | Full-size impact. The white tips extend, retract and extend again around the same bright center. |
| 10.70 s | 3.00 s | The wall starts dissolving. |

At 1280 × 720, the red background makes the pointed ends easy to follow. The arm nearest the incoming beam has lower contrast when they line up, particularly during contraction. In the fixed crop, its taper remains visible up to the shared bright center.

## Measurement and implementation

The radii above are approximate screen measurements from the decoded MP4. For each sampled frame, the visible tip was estimated from its brightness against pixels on either side of the ray. The reported radius is the median across the four arms. The closest repeat of the full-size radius trace was **32 frames at 40 fps**, or **0.80 s**. The contact center projected to (1128.09, 582.53) pixels from the lower left in every four-frame sample during the hold.

The only game file changed for R05 was [FirstIronPulse.shader](../Assets/_Project/Shaders/FirstIronPulse.shader). The white arm length oscillates from 0.48 to 0.98 of the current halo radius. Its width falls linearly to zero at the moving tip, with pixel coverage calculated at both edges. This pulse runs inside R04's one-time growth from 62% to full size. The gold and white axes still turn at 1.65 rad/s with a 45° offset.

## Play Mode and media

The capture used the open project and scripted Input System events through the normal route. Niamh picked up the cross at 1.075 s and received the Q lesson at 5.075 s. Q was pressed at 6.575 s, the beam appeared at 7.600 s, and contact lasted 3.000 s before dissolution. Niamh then passed the former wall.

The 14.80-second MP4 contains 1280 × 720 H.264 Game View video at 40 fps with stereo 48 kHz game audio. The looping GIF uses 121 consecutive frames from contact through the start of dissolution, enlarging a fixed 180 × 180 crop to 360 × 360. Both exports decoded end to end. The shader imported without errors, script compilation passed, and the final Console showed zero errors and zero warnings.
