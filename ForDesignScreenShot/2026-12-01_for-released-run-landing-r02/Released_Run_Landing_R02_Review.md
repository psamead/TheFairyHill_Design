# Released running jump landing · round 2

1 December 2026 · Unity 6000.3.24f1 · Village paving

All three trials start at a 5.60 units/s run and use the same jump on the same paving. Releasing direction early gives Niamh time to plant both boots. Releasing later produces two or four alternating supports, with shorter steps as she settles. The first contact is about **0.87 s** into each loop. Compare the boots against the paving and the angle of the upper body as the last foot comes down.

| Normal-speed Game View | D released before contact | Last airborne sample → first grounded-contact speed | Supporting steps | Distance after contact | Time to idle |
|---|---:|---:|---:|---:|---:|
| [Very low residual](References/Released_Run_Landing_R02/Tiny.gif) | 0.58 s, early ascent | 0.56 → 0.00 units/s | 0 | 0.000 units | 0.42 s |
| [Medium residual](References/Released_Run_Landing_R02/Medium.gif) | 0.37 s, near the apex | 2.54 → 2.36 units/s | 2 | 0.506 units | 0.72 s |
| [High residual](References/Released_Run_Landing_R02/Fast.gif) | 0.12 s, late descent | 4.88 → 4.70 units/s | 4 | 1.448 units | 1.00 s |

The capture used Input System key events. D starts the run, Space initiates the jump and stays held, and only the release time of D varies. The capture helper positioned Niamh at the same start between takes. Each GIF contains the approach, touchdown and settled idle at original speed, sampled from the 60 fps Game View at 30 fps.

Speed samples bracket the collision, one recorded frame apart. The second sample is the first frame on which the physics landing callback has run. In the very-low case the body advanced 0.0076 units on its last 0.020 s physics step, equivalent to about 0.38 units/s before the callback planted the feet. The upper body leaned forward about 7° at contact and returned upright with both feet in place. In the moving cases, step counts include the first identifiable supporting foot. The medium case alternated near–far and the high case near–far–near–far before settling. The body reached rest in approximately 0.65 s and 0.93 s respectively, followed by idle.

## Implementation and regression check

The [controller](../Assets/_Project/Scripts/Gameplay/PlayerController2D.cs) now lets released run-jump momentum decay during flight and samples horizontal velocity on first supporting contact. Below 0.55 units/s it plants immediately. Above that threshold it eases the remaining velocity down to zero. The [presentation](../Assets/_Project/Scripts/Gameplay/NiamhMotionV8Presentation.cs) uses distance travelled to place alternating boots and times the existing upper-body landing pose across the stop. The previous recordings and measurements are in the [first-round report](Walk_230_Run_Landing_Review.md).

With D held through touchdown, the separate running recovery again went from 5.60 to 4.82 and back to 5.60 units/s. It covered 0.842 units in 0.17 s and stayed in Run. Walking speed remains 2.30 units/s. The walking-jump recovery and hand-adjusted wall collider retain their first-round settings.

Compilation passed. Unity returned to the clean MainMenu scene in Edit Mode. The final Console showed zero errors and four warnings. All three looping GIFs decoded through their final frames. Owner review of the released steps and torso recovery is pending.
