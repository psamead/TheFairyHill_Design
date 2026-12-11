# 第二章 S2 · 森林出口到墓丘的两镜独立故事 Scene

**2026-12-11 接续**　R01 已收到[工作站实机回报](../ForDesignScreenShot/2026-12-10_for-s2-tomb-approach-story-r01/S2_Tomb_Approach_Story_R01.md)。本轮返修见[R02 执行单](2026-12-11_S2_Tomb_Approach_R02_Unity.md)。

**项目与用途**　TheFairyHill2D 工作站 Codex 接入，负责人试玩。基准为 2026-12-10 设计样片 v8 及已试玩的森林出口、第二章章封与 S2 坡脚入口。两张运行图已预置并核对散列，Unity 接入、编译、实机和负责人验收待回报。

开工先读本工程 `AGENTS.md`、设计仓 `README.zh-CN.md`、[Unity 工作规则](../TechnicalArt/UNITY_AGENT_RULES.md)及[幻灯片制作规则](../TechnicalArt/SLIDESHOW_PRODUCTION_RULES.md)。派单时工程 main 指向 `47ba479`，请按实际工作区及打开的 Editor 核对场景、未提交和未保存的手调值。在当前工程 Play Mode 按下述路线验证。

## 1. 流程和 Scene 归属

玩家在 `Ch1_S1b_ForestPath` 破障并恢复操作后，照常向右越过森林出口。把这次现有切场接成 **森林右侧越界 → 两页故事画 → 现有 CHAPTER II / THE RULES 章封 → Ch2_S2_TombEntrance 左侧可操作坡脚**。越界即进入转场，持续按方向键或连按翻页也只触发一次。

新增并保存 `Assets/Scenes/Ch2_S2_TombApproachStory.unity`，将其加入项目实际启用的构建场景列表。两页共同使用这一个可在 Editor 独立打开的故事 Scene。参照 `Assets/Scenes/Ch1_S1b_ForestEntryStory.unity`，复用 OpeningSequenceData / OpeningSequencePlayer。播放器、Story Pages 画布、正文 TMP、NavigationHint 与淡化层均由新 Scene 持有，打开 Hierarchy 可直接找到。Core_Persistent 负责调度，沿用现有角色、相机、音频与 EventSystem。S2 玩法 Scene 单独保有出生点、地形和调查物。

接管输入并隐藏玩法 HUD，沿用项目现有故事 Scene 加载、遮画与卸载流程。自然播完、手动翻过末页、Esc 跳过三条路线汇合为同一出口。结束时卸载故事 Scene，调用既有章封与 S2 入口各一次；S2 坡脚就绪再交回操作。检查按住的移动键和跳过键不会穿透到 S2。播放、卸载与载入期间保留同次冒险的三叶草余额和已收集状态。

## 2. 两张画及排字

Unity 输入目录为 `Assets/_Project/Art/Storyboards/S2_Tomb_Approach/`。[共享素材包](../TechnicalArt/unity_drop/2026-12-10_S2_Tomb_Approach_v8/Assets/_Project/Art/Storyboards/S2_Tomb_Approach/)内有同名副本。两张 PNG 都是无字整画，按 16:9 整幅展示，沿用已验收入林故事图的 Sprite 导入设置，最大尺寸足以保留源画。故事页逐层绘制画面、正文和导航。工程内已存在章封和乐曲，复用现有资源。

| 页与运行图 | 唯一英文正文 | 1920 × 1080 排版、稳定展示时长 |
| --- | --- | --- |
| 01　`S2_Tomb_Approach_01_ForestEdge.png`，2560 × 1440。负责人放大的 U2 背面跑姿，人物高 465 源像素 | Niamh followed the path out of the woods. | 单行居中，中心 (943, 485)，30 px 设计字号，3.2 秒。字幕位于妮芙右侧的暗树干上。 |
| 02　`S2_Tomb_Approach_02_TombDoor.png`，2352 × 1323。负责人手修矮刻石与石脚前草 | A cold light shone beneath the hill. | 单行居中，中心 (704, 968)，36 px 设计字号，3.8 秒。字幕贴近左下路面，右下留给导航。 |

坐标原点为左上角。按游戏 Canvas 比例换算，以同分辨率实机画面对版。[第一镜 v8](../MJ_ref/Slideshow/S2_Tomb_Approach_v1/S2_Tomb_Approach_01_caption_review_v8.png) · [第二镜手修版](../MJ_ref/Slideshow/S2_Tomb_Approach_v1/S2_Tomb_Approach_02_caption_review_v6.png) · [两镜有声样片 v8](../MJ_ref/Slideshow/S2_Tomb_Approach_v1/S2_Tomb_Approach_preview_v8.mp4)。样片尾部的坡脚为取景参考，玩法 HUD 显示当次余额。

沿用序章 Opening Fondamento 与共用 TMP 材质，正文稳定态 `#EFE3C2`、alpha 1，启用项目规则中的深色 underlay。右下角 `ANY KEY — NEXT · ESC — SKIP` 沿用序章锚点、20 号及 alpha 223/255。首镜约 0.4 秒淡入，镜间 0.4 秒交叉淡化，前半退旧字幕、后半进新字幕。末镜约 0.4 秒淡暗后交给章封，章封沿用现有展示逻辑。

## 3. 声音与既有关卡

越界后延续当前森林循环的播放位置，两镜之间保持连续。自然播放时从第二镜后段起约 2 秒收掉森林曲，章封留一拍安静，揭开坡脚时约 0.85 秒渐入洞外循环《Under the Cold Canopy》。快速翻页或跳过时按实际退场收声，避免残留森林循环或叠播。洞内《Threshold of the Cairn》保留给入墓后的段落。

本轮终点是既有 S2 坡脚。回归检查从 S2 继续走上坡，石上三旋纹、鞋印依序调查并分别写入 Note 后才可过门。本轮故事只表现“发现墓口”，两镜播放本身不揭示鞋印、不触发调查、不代写 Note。[已试玩基线](../TechnicalArt/S2_VILLAGE_PLAYTEST_CLOSEOUT_2026-12-09.md)

## 4. 实机验收与回报

1. 在 1920 × 1080、1280 × 720 留两镜稳定帧，与参考帧比人物比例、字幕位置、石脚草线和右下提示。附播放中展开的 Hierarchy、退场后场景列表，以及构建登记和实际 Scene 路径。
2. 从森林自然越界完整播放一次；再分别手动翻过末页、在镜间淡化中按 Esc。报告每条路线的实际操作、章封次数、故事 Scene 卸载与 S2 恢复输入的时机。听两段配乐交接，检查 HUD 和跨场余额。
3. 工程内报告写入 `Docs/S2_Tomb_Approach_Story_R01.md`，稳定帧及带声音的原速转场录像放 `Docs/References/S2_Tomb_Approach_Story_R01/`。列出实际改动、编译及 Console 结果、Play Mode 已测与未测项，留给负责人试玩。设计端接收回报后更新共享索引。
