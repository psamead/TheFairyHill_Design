# S2 Tomb Approach R02 · Tomb caption and slope arrival

**11 December 2026 · TheFairyHill2D · Unity 6000.3.24f1**

The second story caption sits 64 reference pixels higher. After the Chapter II cover, Niamh starts on the flat path facing right, with a new optional shamrock between her and the original four. [Owner references and final Game Views](References/S2_Tomb_Approach_R02/Owner_reference_and_Game_View.jpg)

## Caption and arrival framing

| Game View | Page 02 caption center, from top left | Niamh and new pickup, from left edge | Stable page | Slope before movement |
| --- | --- | --- | --- | --- |
| 1920 × 1080 | (704.00, 904.00) | 25.00% and 41.15% | [Tomb door](References/S2_Tomb_Approach_R02/TombDoor_1920.png) | [Arrival](References/S2_Tomb_Approach_R02/Slope_start_1920.png) |
| 1280 × 720 | (469.33, 602.67) | 25.00% and 41.15% | [Tomb door](References/S2_Tomb_Approach_R02/TombDoor_1280.png) | [Arrival](References/S2_Tomb_Approach_R02/Slope_start_1280.png) |

Only the two vertical anchor values of `02_TombDoor` changed in the loaded sequence asset, to 0.12222222 and 0.20370370. “A cold light shone beneath the hill.” rendered on one line at size 36 in Opening Fondamento, with full caption opacity and the dark underlay. The lower-right navigation used the R01 wording and position.

The suggested X values of 4.5 and 7.7 placed Niamh’s feet at 23.44% and the light at 40.10% of the frame. Registering the trial Game View against the owner’s annotated landscape placed the red and blue centers near world X 4.81 and 7.92. The final positions below round those to one decimal place. The stationary screenshots show Niamh’s boots on the flat verge and the new light ahead of her, before the slope.

## Final layout and balance

| Object in travel order | World X | Authored world Y | Full-collection route |
| --- | ---: | ---: | --- |
| Spawn_FromForest | 4.8 | −0.176 | Entered with 2 |
| ShamrockLight_05 · new | 7.9 | 0.734 | 2 → 3 |
| ShamrockLight_01 | 10.8 | 0.734 | 3 → 4 |
| ShamrockLight_02 | 14.4 | 1.373 | 4 → 5 |
| ShamrockLight_03 | 17.4 | 2.156 | 5 → 6 |
| ShamrockLight_04 | 20.9 | 2.300 | 6 → 7 |

On both crossings, the controller reported grounded on **Bright soil**, facing right. Niamh settled at Y −0.261 above the flat floor at −0.266. Holding D through the transition and then releasing it kept X at 4.8 and the HUD at 2. A fresh rightward walk collected 05 first. A separate direct-S2 check observed its icon reaching the chest target and its detached burst emitting 12 live particles at pickup. [After the new pickup](References/S2_Tomb_Approach_R02/New_shamrock_collected.png) · [After all five](References/S2_Tomb_Approach_R02/All_five_collected.png)

**Reload.** With 7 in the HUD, the driver reloaded the Forest and crossed its normal east exit again. All five S2 points remained collected. Retracing the path through the last pickup kept the HUD at 7. [Slope on re-entry](References/S2_Tomb_Approach_R02/Reentry.png)

**Optional route.** A separate adventure jumped past 05, collected the original four, completed the stone and shoeprint investigations in sequence, and entered the threshold with 6. The new light was still present after both investigations. [End of preview](References/S2_Tomb_Approach_R02/Optional_threshold.png)

## Implementation and verification

- Edited the [sequence data](../Assets/_Project/Data/Storyboards/S2_TombApproach_v8.asset), [S2 layout](../Assets/_Project/Data/Layouts/S2_TombEntrance_layout_r03.json) and [saved S2 scene](../Assets/Scenes/Ch2_S2_TombEntrance.unity). The existing builder and pickup code supplied the sprite, pulse, fly-in, particles and adventure-scoped claim record.
- Rebuilt the scene from the final layout in the open Editor. Compared by object path, component and serialized values, the rebuild added 14 records for 05 and changed only the spawn position and root child list among the 158 existing records. The delivered scene retains all 158 original local IDs and matches the rebuilt content. The scoped pre-change checkpoint is `098e9ab`.
- Both final runs began at Main Menu. The driver collected a Village shamrock, used the level loader to enter the Forest and positioned Niamh near the iron cross. Player input collected Forest 09 and triggered the wall sequence. Esc skipped its memory. Each S2 arrival used normal rightward movement across the cleared Forest boundary, natural two-page playback and the Chapter II cover. The reload check used a debug return to the Forest and staged its repeat approach near the east exit.
- Unity reported successful compilation and returned to a clean MainMenu in Edit Mode. The Console recorded iron-cross reveals and four informational no-listener messages during the session. An early temporary feedback observer read a destroyed particle system across an additive scene change. A scene-specific repeat measured the S2 pickup successfully. The recorded exception originated in the temporary observer. [Play Mode and rebuild traces](References/S2_Tomb_Approach_R02/Play_Mode_traces.zip)
- Owner visual approval, standalone builds and other aspect ratios remain unverified. [R01 story baseline](S2_Tomb_Approach_Story_R01.md)
