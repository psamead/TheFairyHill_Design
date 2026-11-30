# Walk 2.30 and running landings

1 December 2026 · Unity 6000.3.24f1 · Compared with d1fdc70 and its normal-speed tall-wall jump.

[Full village Game View with audio](References/Walk_230_Run_Landing/Village.mp4) · [Walking jump loop](References/Walk_230_Run_Landing/Walk.gif) · [Slow and fast released-run loops in sequence](References/Walk_230_Run_Landing/Released.gif) · [Two consecutive held-run jumps](References/Walk_230_Run_Landing/Held.gif)

## What to compare

The 60 fps recording uses the village paving for the speed comparison and the same stretch for the flat landing trials. A capture helper resets the starting position between independent cases. Both consecutive running jumps use uninterrupted direction input. The GIFs play at the original speed, sampled at 30 fps.

| Case and contact time | Last driven speed → first contact speed (units/s) | Foot plants | Travel and elapsed time after contact | Outcome |
|---|---|---:|---|---|
| Walking jump, 2.200 s | 2.30 → 0 | Planted Land pose | Stationary for 0.20 s | Walk resumes at 2.30 while Shift and direction remain held. |
| Slow released run, 4.317 s | 2.30 → 1.98 | 1 | 0.307 units in 0.333 s | Idle |
| Fast released run, 6.433 s | 5.60 → 4.82 | 4 | 1.885 units in 0.817 s | Idle |
| Continuous run, 8.400 and 9.117 s | 5.60 → 4.82 each | 2 each | 0.842 units in 0.150 s each | Both recover to 5.60 without a zero-speed contact frame. |
| Release during recovery, 10.350 s | 5.60 → 4.82 | 5 including the initial held steps | 2.621 units in 0.967 s | Carries the remaining momentum to idle. |
| Tall-wall top, 12.450 s | 5.60 → 4.82 | 2 during recovery | 0.842 units in 0.167 s | Returns to run, clears the edge and enters Fall. |

The slow sample uses ordinary keyboard controls. Start running, jump, hold Shift while still moving in the air, then release direction before touchdown. Both released samples had zero horizontal input at contact. The controller remembers their last driven horizontal velocity. Plant counts use changes in the lower of the two visible boot outlines during the buffer, including the first identifiable supporting foot. Distances use the first contact frame and the first sample back at the requested speed.

Against the village paving, the near boot moved **0.460 units forward** over a matched 0.20-second walking stance, compared with 0.480 at the previous 2.40 setting. Some forward slip remains. Both the village and forest reported walk 2.30 and run 5.60 in Play Mode.

## Implementation and verification

[PlayerController2D.cs](../Assets/_Project/Scripts/Gameplay/PlayerController2D.cs) records the takeoff gait and last driven horizontal speed. A running landing starts at 86% of that speed. With direction released it brakes by 6 units/s². With direction held it returns toward the requested speed at 5 units/s². Walking and standing jumps retain the authored 0.20-second planted recovery. [Core_Persistent.unity](../Assets/Scenes/Core_Persistent.unity) supplies the serialized walking speed. [NiamhMotionV8Presentation.cs](../Assets/_Project/Scripts/Gameplay/NiamhMotionV8Presentation.cs) starts the running step cycle on contact and adjusts its playback rate to the measured body speed during recovery.

The Game View and physics samples were captured in the open project with scripted input. The forest check used the chapter loader. Compilation passed. The final Editor Console reported zero errors and two warnings. The wall collider was preserved. Owner review of the weight transfer and walking feel is pending.
