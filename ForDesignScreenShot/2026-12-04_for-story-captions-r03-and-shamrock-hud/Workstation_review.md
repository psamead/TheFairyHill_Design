# Story captions R03 and gameplay shamrock HUD

Archive note · The three full MP4 recordings are available in the shared R03 evidence directory. The Git edition includes the original stills and the three recordings via Git LFS. The archive index lists their checksums.

4 December 2026. Runtime and Editor assemblies compiled offline using this project's Unity 6000.3.24f1 compiler and Bee references. Workstation Play Mode review of this revision is pending.

FP01 uses three centered lines at 28. FP01, FP03 and FP04 use a separate fine gold outline material for the caption. FP02 and the three forest-entry pages use Fondamento at 36, matching the opening's common size. The forest-entry line spacing scales with the font.

The counter belongs to ChapterHUD. It uses the existing clover sprite, halo and pickup pulse curve and displays the persistent session's ShamrockCount. Its root starts hidden and only appears during village or forest free exploration, outside story playback and chapter pause. The scene builder supplies the same sprite references as the authored Core scene. Review the first pickup, additive scene changes, slides, skip and return to gameplay before accepting.

## Workstation Play Mode review · 4 December 2026

HAOXI-RTX, Unity 6000.3.24f1, 03:01–03:04 Shanghai time (UTC+8). Both runs started a new game through the MainMenu Start button, entered the village, passed through the gate into the forest, collected the cross, learned Iron Pulse and used the first valid Q. The workstation supplied scripted pointer and keyboard input through the existing game handlers. The seven linked PNGs are original 1920 × 1080 Game View captures at full caption opacity. FP03 and FP04 were captured roughly 0.77 s into their pages, before the star expanded.

### Seven story captions

| Original screenshot | Play Mode finding |
| --- | --- |
| [FE00 · Forest entrance](11_playmode_fe00.png) | Two light lines on the left. Opening Fondamento at 36 matched the opening's BG02 reference. The runtime text line measured 49.8 px high, with 51.8 px between baselines. |
| [FE01 · Forest path](12_playmode_fe01.png) | Two right-aligned lines, size 36, with the same 51.8 px baseline spacing as FE00. The illuminated path stays visible below. |
| [FE02 · Red shawl](13_playmode_fe02.png) | Three lines on the left at 36, both baseline intervals 51.8 px. The small red fold peeking from behind the right-side trunk is clear of the text. “Oisín’s” retains its accent and curly apostrophe. |
| [FP01 · Entrusted cross](14_playmode_fp01.png) | Three centered lines at 28, breaking after “was” and “Niamh”. The longest line clears both girls' hair. The hands and cross remain visible below. The warm gold edge is fine against the sky. |
| [FP02 · Broken cord](15_playmode_fp02.png) | Two light lines on the right, diagonally opposite the cross at lower left. At 36, the 49.8 px line height matches BG02 and all three forest-entry pages. |
| [FP03 · Chest light](16_playmode_fp03.png) | One line at 36 below the pendant. The iron-colored letters and fine gold edge keep “to glow.” legible at native size where the dark clothing contour crosses it. The peach lower-right hint retains its dark underlay. |
| [FP04 · Forest release](17_playmode_fp04.png) | At 34, “In its light,” and “the thorn fell away.” share a baseline above the horizontal light. The gap leaves the vertical beam clear. Both clauses gain opacity together at about 18.3–18.5 s in the natural clip and disappear together into white at about 21.6–21.8 s. |

The dark captions on FP01, FP03 and FP04 used the warm gold outline (#F5CF80, material width 0.12). FE00–FE02, FP02 and all seven navigation hints measured zero outline width. The regular cream hint returned on FP04. TextMesh Pro reported no caption overflow on any of the seven pages. The reported line heights are runtime text-layout measurements at 1080p.

### Shamrocks in the village and forest

The opening had no counter. At the start of village control, the clover and count appeared below the left-side controls. On the natural run, a 2.57 s stationary observation covered a full halo cycle. Its rendered alpha ranged from 0.600 to 0.850 while the digit stayed at 0. The yellow-green pulse was subtle on the bright village wall and more apparent against the dark forest. The outlined digits remained readable on both backgrounds. [Opening](18_playmode_opening.png) · [Village at 0](19_playmode_village_start.png) · [Village at 1](20_playmode_village_1.png) · [Village at 2](21_playmode_village_2.png)

Both routes collected additional shamrocks along the path. Each observed pickup increased the displayed number by one and matched GameState.ShamrockCount. The icon, halo and number disappeared together before the forest-entry slides. Village through first forest pickup · 26.8 s ([28_playmode_village_to_forest.mp4](28_playmode_village_to_forest.mp4))

| Fresh run | Village, start to exit | Forest return from entry slides | First forest pickup | Before Q | After memory / after control returned |
| --- | --- | --- | --- | --- | --- |
| Natural memory | 0 → 1 → 2 → … → 8 | [8](22_playmode_forest_entry.png) | [9](23_playmode_forest_9.png) | 16 | 16 / 16 |
| Esc on FP01 | 0 → 1 → 2 → … → 5 | 5 | 6 | 13 | 13 / 13 |

### First Q, white transition and return timing

Both entrances reached full-screen white. Each capture contained two consecutive source frames with every RGB channel at least 254. The counter was absent from the chest-light effect, white field, visible slides and exit fade. On natural playback FP04 revealed the forest through white. Esc on FP01 used the early dark fade. Neither route lost or duplicated the stored count.

**The counter reappears before movement unlocks.** It becomes visible as the memory scene unloads, while the original first-strike sequence is still running. In the natural clip, 16 reappears at about 23.04 s and movement unlocks at 29.14 s. In the Esc clip, 13 reappears at about 6.32 s and movement unlocks at 12.51 s. The same number remains visible when the player can move again. Both original return frames are preserved for the owner's timing decision.

| Route | Recording | First frame sampled after unload | After movement unlocked |
| --- | --- | --- | --- |
| Natural | 30.1 s recording ([29_playmode_natural_return.mp4](29_playmode_natural_return.mp4)) | [16 during strike](24_playmode_natural_reveal.png) | [16 in gameplay](25_playmode_natural_return.png) |
| Esc | 13.4 s recording ([30_playmode_esc_return.mp4](30_playmode_esc_return.mp4)) | [13 during strike](26_playmode_skip_reveal.png) | [13 in gameplay](27_playmode_skip_return.png) |

### Console and review status

From the pre-refresh Console cursor to the end of both runs, Unity added **zero errors, one warning and two informational messages**. The warning came from Unity AI Toolkit's account API timing out before playback. Each forest run logged one iron-cross reveal. Compilation finished successfully. The final Editor Console showed zero errors and three warnings in total. MainMenu was clean in Edit Mode at 1920 × 1080 after playback.

All three H.264 recordings with stereo AAC decoded end to end. This review covers the requested workstation resolution and scripted input. Final visual approval, including return timing and FP03 legibility, remains with the owner.
