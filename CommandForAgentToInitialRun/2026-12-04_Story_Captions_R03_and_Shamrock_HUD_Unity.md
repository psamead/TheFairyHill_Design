# 2026-12-04 · 七页故事字幕与幸运草 HUD 的 R03 实机试玩

**后续状态**　工作站已回报自然播放与 Esc 两条路线。三镜字幕沿用 R03，当前执行入口为[幸运草计数数字 R04 实机核对](2026-12-04_Shamrock_HUD_Number_R04_Unity.md)。

**项目与读者**　《The Fairy Hills》。Unity 工作站 Codex 执行，项目负责人看实机画面并反馈。

**用途与目标**　在 Unity Play Mode 走一次从村庄到森林首次按 Q 的流程，核对七页字幕、幸运草光晕和收集数，以及计数器在玩法与故事之间的显隐。完成后回传截图、短录像和逐项结果。

**状态与依据**　R02 已完成工作站试玩。负责人随后提交了七页字幕反馈、两张计数器位置标注和一张游戏参照。R03 已接入，运行时与 Editor 程序集已离线编译通过，本轮实机待核验。[本轮标注和光晕示意](../ForDesignScreenShot/2026-12-04_for-story-captions-r03-and-shamrock-hud/README.md) · [R02 历史执行单](2026-12-04_Iron_Pulse_Caption_R02_PlayMode.md)。

**输入与保护现场**　使用实际工作站上的 TheFairyHill2D，Unity 6000.3.24f1。编写时 HEAD 为 e7c6faa，R03 位于该提交之后的工作区。Core_Persistent 场景有修改，两个字幕数据文件为未跟踪文件。开跑前读工程 AGENTS.md 并看当前 Git 状态，保留现有场景、字体、素材与人工调整。用现有工作区试玩，交付范围为本单末尾的实录和报告。

| 工程输入 | 本轮用途 |
| --- | --- |
| Assets/_Project/Resources/ForestEntryV6.asset | 入林三页字幕 |
| Assets/_Project/Resources/FirstIronPulseStory.asset | 首次 Q 后四页字幕 |
| Assets/Scenes/Core_Persistent.unity 中的 ChapterHUD | 左侧操作提示下方的幸运草图标、光晕与数字 |
| Assets/_Project/Art/FX/Shamrock/ 下的 FX_shamrock_128.png 和 FX_shamrock_glow.png | 玩法 HUD 采用的原图与光晕；数量来自 GameState.ShamrockCount |

## 试玩顺序

1. 打开实际工程，等 Editor 编译结束，记录 Console 起点。Game View 设为 1920 × 1080，从新游戏进入村庄。开场故事播放时看左侧标注位置，进入可操作状态后截取初始计数。
2. 在村庄逐枚拾取两株幸运草。新游戏起始应为 0，两次拾取后依次为 1、2。观察图标至少一个完整明暗周期，约两秒。黄绿色光晕轻微起伏，数字稳定，能在村庄亮背景上读清。
3. 正常进入森林，依次核对下面前三页；记录从玩法进入幻灯片时图标、光晕和数字一起隐藏的画面。恢复操作时计数应为 2。在森林暗背景上再拾一株，计数应变为 3。如果途中多拾了草，记录真实前后读数，每株应只增加一次。
4. 拾取铁十字、学会 Iron Pulse，首次有效按 Q。依次核对下面后四页。让回忆自然播完，再用一次新的首次 Q 流程按 Esc 跳过，分别检查白场、幻灯片和恢复操作的第一段画面。播放期间图标、光晕和数字应全程隐藏，恢复玩法后显示该次进入回忆前的累计数。
5. 七页各留一张字幕完全显现的原尺寸截图，FP03、FP04 在星芒扩满屏前取帧。记录实际分辨率、自然播放和跳过的结果、新增 Console 错误或警告。遇到问题时保留原帧，注明镜头、操作及实际表现，供负责人看样。

## 七页字幕逐页验收

以开场常用的 Fondamento 36 对照断绳与入林三页的实机字高。表中斜线表示换行。FP01、FP03、FP04 的细暖金边只用于深色主字幕，另看普通浅色字幕及右下导航的边色。

| 镜头 | 屏幕文字 | 在画面上核对 |
| --- | --- | --- |
| 入林 FE00 林口 | Beyond the meadow, the path / disappeared into the trees. | 36 号，左侧两行 |
| 入林 FE01 小径 | At the edge of the wood, / the last light lay across the path. | 36 号，右侧两行，行距与林口一致 |
| 入林 FE02 披肩 | Niamh saw a flash / of Oisín’s red shawl. / Then the trees hid her. | 36 号，左侧三行，右侧披肩仍清楚 |
| 回忆 FP01 托付 | The iron cross was / a family heirloom. Niamh / had asked Oisín to keep it safe. | 28 号，三行居中；两端与头发之间有留白，下方双手和十字架清楚 |
| 回忆 FP02 断绳 | The cord Oisín had woven was torn. / She had come this way. | 36 号，右侧两行，与左下方道具形成对角 |
| 回忆 FP03 胸前发光 | The iron cross began to glow. | 36 号，吊坠下方铁色字配细金边；原尺寸核对衣纹经过 “to glow.” 时的可读性及右下肤色提示 |
| 回忆 FP04 森林破障 | 左侧 “In its light,”　右侧 “the thorn fell away.” | 34 号，单数 thorn；两段在横光上方同一高度，一起淡入淡出，中央光柱清楚 |

## 回报与交付

- 把七张字幕截图、村庄与森林的计数证据及实机短录像放在 Unity 工程 Docs/References/Story_Captions_R03_Shamrock_HUD/。录像需看得到光晕明暗、拾取时数字变化，以及切入幻灯片和返场时的显隐。
- 在工程 Docs/Story_Captions_R03_Shamrock_HUD.md 末尾追加本次 Play Mode 结果。写明逐页结论、两段玩法的实际读数、自然播完与跳过的返场读数、新增 Console 消息及未验证项，并给出证据相对路径。
- 完成后在工作站 Codex 对话回传结果摘要，附可直接打开的截图、录像和报告链接。画面是否最终采用由负责人看样确认。
