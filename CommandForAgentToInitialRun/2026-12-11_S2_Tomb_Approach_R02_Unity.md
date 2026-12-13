# S2 到达 R02 · 墓口字幕与坡脚起步

本轮已回报。负责人试玩后要求移出第二镜，见 [S2 试玩 R09](2026-12-12_S2_Playtest_R09_Unity.md)。以下保留原任务。

2026-12-11，负责人已确认本轮范围，供 TheFairyHill2D 工作站 Codex 实施并回报。基线为[R01 执行单](2026-12-10_S2_Tomb_Approach_Story_Unity.md)与[实机回报](../ForDesignScreenShot/2026-12-10_for-s2-tomb-approach-story-r01/S2_Tomb_Approach_Story_R01.md)。字幕位置在独立故事 Scene `Ch2_S2_TombApproachStory` 使用的序列数据中调整；出生点和新增幸运草在章封之后的可操作关卡 `Ch2_S2_TombEntrance` 中调整。运行素材沿用 R01。开工先按工程 AGENTS.md 核对当前数据、保存场景及未提交的手调值。

## 1. 第二镜字幕上移

按[图一红框](../ForDesignScreenShot/2026-12-11_for-s2-tomb-approach-r02/01_tomb_caption_raise_owner.png)试排。1920 × 1080 参考画幅以左上为原点，正文中心从 (704, 968) 上移到 (704, 904)，即向上 64 px；在 1280 × 720 下约为 (469.33, 602.67)。在实际加载的 `Assets/_Project/Data/Storyboards/S2_TombApproach_v8.asset` 中，只平移 `02_TombDoor` 的正文锚框：`captionAnchorMin.y ≈ 0.12222222`、`captionAnchorMax.y ≈ 0.20370370`。横向坐标、原句、36 号 Fondamento、材质及右下 NavigationHint 沿用 R01。[设计试排静帧](../MJ_ref/Slideshow/S2_Tomb_Approach_v1/S2_Tomb_Approach_02_caption_review_r02.png)

## 2. 女孩从更靠左的位置起步，前方新增一枚幸运草

[图二](../ForDesignScreenShot/2026-12-11_for-s2-tomb-approach-r02/02_slope_spawn_shamrock_owner.png)是章封退去后的可操作画面。按红框放女孩，按蓝十字放新增幸运草。让女孩面向右，在原入口平路站稳；向右走几步先遇新增的一枚，再接原先四枚。按截图可见游戏画面，新起点约在画宽 25%，新草约在 41%；以石坡、草丛和现有第一枚草作摆位参照。

| 对象 | 当前布局 | 本轮试摆 |
| --- | --- | --- |
| 从森林进入的出生点 | X 8.35、Y −0.176；入口平地 Y −0.266 | 先试 X 4.5，沿用平地出生高度。按实际入场镜头核对红框、脚底接地和前草遮挡。 |
| 新增幸运草 | 原第一枚 X 10.8 | 先试 X 7.7、Y 0.734，位于出生点与原第一枚之间。使用新 ID `ShamrockLight_05`，沿用现有拾取反馈。 |

世界 X 是按标注与原有点位估算的试摆值。同步修改 `Assets/_Project/Data/Layouts/S2_TombEntrance_layout_r03.json` 及保存场景中对应的出生点和拾取物，使 `TombEntranceBuilder` 重建后能复现。保留原四个 ID 和各自的位置。新草在同一次冒险只计一次，漏拾仍可继续调查。

## 3. 实机核对与回报

从森林越界，留第二镜稳定帧与章封退去、尚未移动的坡脚全景。核对两种参考分辨率的字幕和落点。松开再按右键，验证在起点静止时不自动吸取，向右走能拾到新草，入场余额增加 1；五枚收齐应为入场余额加 5，重入已收点不重复计数。记录最终世界坐标、实机画面与编译结果到工程 `Docs/S2_Tomb_Approach_R02.md`，证据放 `Docs/References/S2_Tomb_Approach_R02/`。
