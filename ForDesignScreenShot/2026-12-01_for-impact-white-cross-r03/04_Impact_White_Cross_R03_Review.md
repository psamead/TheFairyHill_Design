# R03 · White cross on the first forest thorn wall

1 December 2026 · Unity 6000.3.24f1 · Owner visual review pending

[Full Game View with game audio, 1280 × 720](References/Impact_White_Cross_R03/Forest.mp4) · [Normal-speed loop cropped from the same impact](References/Impact_White_Cross_R03/Impact.gif)

All four arms were distinguishable in the full Game View at first contact, at the first maximum beam width and just before dissolution. At maximum width, the lower-left arm is the hardest to pick out. It runs almost along the incoming beam but can be traced from the gold center to its white tip. The fixed crop shows the arms turning together around the same point.

| MP4 time | Observation |
|---|---|
| 0.500–1.525 s | Q starts the raise. The hand flashes at 1.350 s and emits the beam at 1.525 s. |
| 1.625 s | First contact. Two white lines cross the luminous center. One is about 10° clockwise from horizontal. |
| 2.100 s | First maximum width. The cross is at about 56° and the beam-side arm remains visible over the shaft. |
| 2.525 s | The cross passes nearly horizontal again. Each arm has advanced about a quarter turn since contact. |
| 4.600–4.625 s | Four tips are visible on the last frame before the wall starts dissolving, exactly 3.000 s after contact. |

## Cause and change

The [previous review](Walk_240_Rotating_White_Cross_Review.md) and its footage showed rotation was already synchronized. The old thin line faded along its length with the star's taper, so its outer section could disappear against the widening shaft. In the live scene, the contact sprite used material `M_FirstIronPulse` at sorting order 19, above the shaft at 18.

The only game file changed in R03 is [FirstIronPulse.shader](../Assets/_Project/Shaders/FirstIronPulse.shader). The white lines now extend past the pulsing gold rays, retain coverage at game resolution and have a narrow warm edge for contrast. Both use the star's existing rotated coordinates and 1.65 rad/s clock. A bound on filament antialiasing at the last 1% of the shaft removes the stationary dotted fringe visible across the old impact in some frames.

## Runtime and capture

The run used a scripted Start click and Input System keyboard events through the opening skip, village gate, forest jumps, cross pickup and Q lesson. The hit stayed at world (56.321, 6.038). Across center samples taken every four frames during the hold, the projected position stayed at (1128.09, 582.53) pixels measured from the lower left. The barrier opened and Niamh passed through.

The MP4 contains 8.70 seconds at 40 fps with 48 kHz stereo game audio. The GIF uses 121 frames from contact through the start of dissolution. It enlarges a fixed 180 × 180 crop to 360 × 360 at original speed. Both files decoded end to end. The imported shader reported no compile error, script compilation passed, and the final Editor Console showed zero errors and zero warnings.
