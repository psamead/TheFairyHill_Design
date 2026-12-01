# 森林入口三镜 v6 · Unity 制作与实机核验

**2026-12-02 归档状态**　后续要求合入 [独立 Scene 与字幕任务](2026-12-02_Forest_Entry_Slideshow_Scene_Unity.md)，已完成。 [实机归档](../ForDesignScreenShot/2026-12-02_for-forest-entry-accepted/README.md)。下文保留派单时的记录。

2026-12-01。本单供 Haoxi-RTX 上 TheFairyHill2D 工程的 Codex 执行。负责人同意按 v6 制作。设计端已备三张无字 PNG，待工作站接入、实播与回报。工作区派单时 HEAD 为 d1fdc70，有现存改动。接单先读工程 AGENTS.md、共享设计端 TechnicalArt/UNITY_AGENT_RULES.md，重查当前分支、改动及现有场景手调值，按项目规则保护现场。

## 放在哪里

从 Ch1_S1_Village 正常进入 Ch1_S1b_ForestPath，在森林入口和玩家第一次取得森林操作权之间播放一次。以本次入林为触发单位，交接应只发生一次。末镜退到同一小径入口的妮芙，玩家继续向右探索。森林中稍后拾取铁十字、查看挎包、Q 教学和首次出射前另有一段故事，继续使用各自已有触发点。R05 归档/推送仍由其独立任务负责。

## 素材与对版

从[运行图目录](../TechnicalArt/unity_drop/2026-12-01_Forest_Entry_v6/Assets/_Project/Art/Storyboards/Forest_Entry)复制三张无字 PNG 到工程同名 Assets/_Project/Art/Storyboards/Forest_Entry/。均为 1920 × 1080、16:9，导入设置参照开场五镜。第一张取林口 r03 U3；第二张取林内 r01 U1，预览要求的裁框已烘入运行图；第三张取负责人手修 v2。使用整幅运行图。核对 [v6 原速 GIF](../MJ_ref/Slideshow/Forest_Entry_v1/Forest_Entry_slideshow_soft_fade_preview_v6.gif) 与[三镜定格](../MJ_ref/Slideshow/Forest_Entry_v1/Forest_Entry_caption_layout_v6.png)。

| 运行图 | 居中排在此矩形内（960 × 540，左上为原点，x0/y0/x1/y1） | 水平对齐及手动换行 |
| --- | --- | --- |
| FE00_Meadow.png | 144 / 192 / 497 / 301 | 左对齐。Beyond the meadow, the path<br>disappeared into the trees. |
| FE01_Forest_Path.png | 479 / 172 / 825 / 312 | 右对齐。At the edge of the wood,<br>the last light lay across the path. |
| FE02_Oisin_Shawl.png | 168 / 181 / 522 / 314 | 左对齐。Niamh saw a flash<br>of Oisín’s red shawl.<br>Then the trees hid her. |

沿用开场的 TMP 文本独立于画面的做法。上述矩形垂直居中，按表对齐左右边缘，逐行落实真实换行。v6 参照为暖白字 #FCEFD0，960 宽样片字级 28 px、基线间距 36 px；在 1920 宽画面目标基线间距约 72 px，在 1280 宽约 48 px。预览字体 Adobe Garamond Pro Regular；优先复用工程已有的故事字体与 TMP 材质方式，按实录字面、行长及行距匹配 v6，不直接把预览像素当 TMP 行距字段。投影参考为 18%、下偏 1 px、模糊约 0.8 px（960 宽）。使用入口故事专属覆盖值。第三镜请确保披肩和靴跟清楚，字形、弯引号及重音可辨。

## 播放与 fading transition

1. 沿用五镜的 OpeningSequenceData、OpeningSequencePlayer、双画面叠层与独立字幕。工程已有 OpeningSequencePlayer.PlayInLevel(sequence, scene) 和同场景退场路径。先核对当前实现及关卡切换的遮画，再接独立森林序列。保留序章自身章卡和首次十字光自己的故事数据。
2. 正常路线为 0.4 秒首镜淡入 → 4 秒完整首镜 → 0.4 秒平滑交叉淡化 → 4 秒完整第二镜 → 0.4 秒平滑交叉淡化 → 4 秒完整第三镜 → 0.4 秒淡回可玩森林。自动播放目标约 13.6 秒，核对现播放器把 fade 计入页时长的位置。镜间两图叠化，旧字幕于前半段隐去、新字幕于后半段显现。与场景加载遮画接好，避免双重黑场、闪出 HUD 或先闪一帧游戏。沿用森林音景。
3. 沿用已有手动翻页与 Esc 跳过。进入时锁住移动、跳跃、挎包和施放；转场期间接受跳过；自然结束、手动翻过末页和跳过都走同一个退场与释放路径。处理村门交互键的按住/松开，避免自动翻掉首镜或跳过键传给暂停菜单。恢复后无残余画面、遮挡或输入锁。

## 验收与交付

在工作站当前真实工程 Play Mode 从村庄进森林核查。各走一次自然播完、手动翻过末页和镜间按 Esc；记录黑场、页面顺序、是否单次归还输入、森林入口落点及 HUD 恢复。自然路线继续到拾取、G、Q 以及原首次十字光前故事，确认同一次首次出射只有一束，原命中、湮灭和输入恢复仍正常。在 1920×1080 和 1280×720 留三张稳定帧，检查 2/2/3 行、排位、投影和行距；留至少一段包含村门到森林可操作的原速录像与跳过实录，注明是否实际键鼠。核对 Console 和受影响脚本编译。

在工程 Docs/Forest_Entry_v6_Unity_Review.md 回报实际改动、源图对应、实测时长、字幕实际参数、跳过和恢复结果、遗留项；实录放 Docs/References/Forest_Entry_v6/。区分接单、接入、实机检查和负责人试玩。供设计端对版后归档。
