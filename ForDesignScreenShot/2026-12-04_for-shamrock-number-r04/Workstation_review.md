# Shamrock HUD number R04

4 December 2026, 03:40–03:43 Shanghai time (UTC+8). Workstation Play Mode in TheFairyHill2D, Unity 6000.3.24f1, HEAD 47ba479 with the R04 working-tree changes. At 1920 × 1080, the forest count of **18** lands at the owner's marked position and reads clearly beside the halo. Final visual approval is pending.

| Original Game View | Result |
| --- | --- |
| [Village · 1](05_playmode_village_1.png) | A fresh game started at 0. The first clover changed both the HUD and GameState count to 1. The pale numeral is readable on the sunlit blue wall, with a visible gap after the leaves. |
| [Forest · 18](06_playmode_forest_18.png) | Nine village and nine forest pickups produced the reference count. Both digits are complete on the dark background. The leading 1 clears the visible halo. TextMesh Pro reported no overflow in either capture. |

## Position and actual glyph height

The live Fondamento SDF label reported size 46 and an offset of (35, 0) from the icon's right edge. The canvas scale was 1. The icon was 64 × 64 px and the glow image 150 × 150 px. The 30 px increase in horizontal offset corresponds to 18.3 display pixels at the owner's 0.61× Game View scale.

For comparison, the same village digit's cream fill measured **20 px high in R03 and 24 px in R04**. Its left edge moved from x=140 to x=171. The R04 forest “18” measured 33 px high, from y=318 to 350 inclusive. Its vertical midpoint was y=334, against y=334.8 for the clover center. Measurements use the original PNGs, top-left origin, and fill pixels within 28 RGB levels per channel of the authored cream color. [R03 village comparison](../2026-12-04_for-story-captions-r03-and-shamrock-hud/20_playmode_village_1.png)

I scaled the R04 forest frame to 0.61× and aligned the clover artwork with the owner's original marked screenshot. In that screenshot's coordinates, the red stroke spans approximately x=99–123 and y=249–273. The new digit fill spans approximately x=101–123 and y=251–269. Its first stroke is about **two display pixels inside the left edge** of the red mark. This comparison uses the clover as the common landmark because the markup includes Editor chrome.

## Forest-entry slides and return

The route used scripted Start-button and keyboard input, physical pickup triggers and the village gate. All three forest-entry slides played naturally. The icon, halo and label were inactive on every sampled end-of-frame during those pages. The displayed count was 9 before entry, 9 on return, and 10 after the first forest pickup. A second new-game traversal supplied the matched “18” screenshot after the first traversal reached 16.

## Compilation and Console

The refreshed Editor finished compilation successfully. From the pre-refresh cursor to the end of both runs there were **zero new errors**, one Unity AI Toolkit account-access timeout during the first opening, and one informational iron-cross reveal during the second forest traversal. The final Console held zero errors and four warnings, three of which predated this review. Unity returned to the clean MainMenu scene in Edit Mode.

The first-strike counter return timing remains the open observation from the [R03 report](../2026-12-04_for-story-captions-r03-and-shamrock-hud/Workstation_review.md). This R04 review covered the gameplay number and forest-entry transition at the requested resolution.
