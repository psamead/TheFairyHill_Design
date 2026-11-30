# R04 · Gold star and white cross on the forest thorn wall

1 December 2026 · Unity 6000.3.24f1 · Ready for owner visual review

[Full Game View with audio, 1280 × 720](References/Impact_Cross_Layers_R04/Forest.mp4) · [Fixed impact crop, normal-speed loop](References/Impact_Cross_Layers_R04/Impact.gif) · [R03 comparison](Impact_White_Cross_R03_Review.md)

Four thin white rays extend between the four broader gold points. Both sets turn at 1.65 rad/s, with a 45° offset around the same bright center. In the full frame, the white arm nearest the incoming beam loses some contrast as they line up, but its pointed end and narrow edges remain visible. Compare **7.65 s** and **8.65 s** in the MP4 for the small and large forms.

| MP4 time | What to look for |
|---|---|
| 1.025–7.550 s | Niamh collects the cross, approaches the wall and receives the Q lesson. Q is pressed at 6.525 s; the beam appears at 7.550 s. |
| 7.650–7.850 s | The small flash holds at 62% scale. A gold axis turns from about 10° to 29° clockwise from horizontal, while the neighboring white axis turns from about 55° to 74°. |
| 8.125 s | The beam reaches its first maximum width as the star grows. The gold points have broad roots and the white tips extend beyond them. |
| 8.570–10.625 s | The contact reaches full scale. At 8.650 s the gold and white axes are about 15° and 60° respectively, measured modulo the 90° between like arms. At 10.625 s the incoming beam comes close to a white arm again. |
| 10.650 s | The wall starts dissolving exactly three seconds after contact. The full recording continues through passage. |

## Implementation

Figure 04 in the brief identifies a second set of axes between the gold tips. In R03 the white spines lay along the gold axes. The smaller and larger appearances use one runtime impact sprite. Its material is `M_FirstIronPulse`, drawn at sorting order 19 above the beam at 18. The earlier presentation varied contact alpha and tip length on a fixed-size sprite.

The sole game-file edit in R04 was [FirstIronPulse.shader](../Assets/_Project/Shaders/FirstIronPulse.shader). The contact shader draws the tapered white arms on diagonal axes in the gold star's rotating coordinate system. It retains a broad gold base and a soft halo, and grows the combined shape smoothly from 62% to full size between 0.20 and 0.92 s after contact.

## Verification

The open project ran from MainMenu through the village, forest jumps, cross pickup and wall lesson, using a scripted Start click and Input System keyboard events. The camera kept the hand, beam and wall contact in frame during the strike. Every four frames during the impact hold, the same contact renderer reported a 2.05 × 2.05 world-unit footprint and the same center at (1128.09, 582.53) screen pixels, measured from the lower left.

The 14.75 s MP4 has 40 fps H.264 video and 48 kHz stereo game audio. The looping GIF uses 121 consecutive frames of that MP4, beginning at contact and ending as dissolution starts. A fixed 180 × 180 pixel crop is displayed at 360 × 360. Both files decoded end to end. The shader imported without errors, script compilation passed, and the final Editor Console showed zero errors and zero warnings.
