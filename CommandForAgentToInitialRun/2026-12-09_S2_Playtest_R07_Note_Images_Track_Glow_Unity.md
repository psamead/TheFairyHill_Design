# S2 古墓入口 R07 · 线索图文与鞋印金光

2026-12-12 试玩后，鞋印金光从 1 秒延至 2 秒的要求与背身读石试装见 [R09 执行单](2026-12-12_S2_Playtest_R09_Unity.md)。以下保留 R07 原时序。

本轮已回传工程报告 Docs/S2_Playtest_R07.md。下一项为 [R08 古墓入口三叶草收集](2026-12-09_S2_Playtest_R08_Shamrocks_Unity.md)。

**2026-12-09 · TheFairyHill2D 工作站执行，负责人看片。状态为待接单。** 在实际打开的 Unity 工程内按项目 AGENTS.md 与设计仓 TechnicalArt/UNITY_AGENT_RULES.md 实施。上一轮[执行单](2026-12-09_S2_Playtest_R06_Satchel_Note_Unity.md)对应工程报告 Docs/S2_Playtest_R06.md。R06 已验证站姿俯身与恢复、两条文字笔记及门槛条件。派单时工程 HEAD 为 `47ba479`，工作区已有修改。开始前核对实际版本和手调值，保留已有角色、镜头、HUD 与场景布局。

## 1. Note 每条线索左图右文

按[负责人标注](../ForDesignScreenShot/2026-12-09_for-s2-r07-review/Note_markup.png)与[设计端排版预览](../TechArtAsset/UI/Satchel/Note_R01/S2_Satchel_Note_R01_panel.png)制作。复制[三旋纹石刻](../TechArtAsset/UI/Satchel/Note_R01/S2_Note_Stone.png)和[地面鞋印](../TechArtAsset/UI/Satchel/Note_R01/S2_Note_Shoeprints.png)两张 320 × 240 图到 Unity 项目。核对 RelicSatchel.prefab 的 Gold lining frame，复用其 UI_frame_thin 九宫格细金线和四角装饰。两幅画都保持 4:3，框内完整显示，图片等大、左边对齐。右侧两行英文使用现有字号、颜色、同一左边距，各自与本行图片垂直居中。整页采用实际 UI 元素，从现有调查状态更新。

| 完成进度 | 页面 |
| --- | --- |
| 新游戏，尚未读石 | 沿用 “No notes yet.” |
| 完成刻石调查 | 第一行显示石纹图及 “Three spirals are cut into the stone.” |
| 完成脚印调查 | 保留第一行；第二行显示鞋印图及 “Small shoeprints lead inside.” |

保持 Note 的标签位置、G 开关及暂停恢复。开关背包、换页和重复查看线索均能读回正确条目，未解锁行连同图框一起隐藏。

## 2. 按 E，先出正文，再闪鞋印，最后俯身

对照[图 16](../ForDesignScreenShot/2026-12-09_for-s2-r07-review/16.PNG)。读石后鞋印按原流程显现。以下时序在女孩靠近可调查鞋印并按 E 时开始。

1. 收起地面下的 E 提示，先在已有的头顶正文框显示 “Small shoeprints lead inside.”。让玩家能先看到这句提示，此时妮芙双脚站稳。
2. 随后让橙圈内地面上的鞋印沿自身形状闪烁金光约 **1 秒**。金光对齐鞋印的实际位置和透明轮廓，能在浅色路面上辨认。金光期间女孩保持站姿。
3. 金光收住，鞋印恢复原貌，才开始 R06 的低头、从腰部前俯、短暂停留和直起动作。保留已验证的 2.4 秒观察动作时长及双向站姿。直起后完成调查、恢复控制并按既有进度规则开放墓门。第一次完成时 Note 追加鞋印图文。

现行 TombEntranceSequence.InspectRoutine 在发出正文的同一段逻辑里调用 BeginTrackInspection。将金光插在正文可见与动作起始之间，沿用现有调查输入锁。重复调查、按住 E 或退出场景时应正确收束发光状态，避免叠加动作与重复入账。第一次读石时的显印和提示音仍由读石流程触发。

## 实机验收与一次回传

用同一段连续、原速、带游戏声的 Game View MP4 展示空 Note、读石后的第一行、只有石纹时经过门槛仍留在洞外、按 E 后的正文和站姿、约 1 秒金光、俯身与恢复、第二行及最终过门。记录正文首次可见、金光起止、开始俯身和完成调查的录像时间点，给出金光实测时长。另复查另一朝向、重复调查、新游戏重置，以及不打开 Note 也能在两项调查完成后进入现有门槛过渡。

报告写入工程 Docs/S2_Playtest_R07.md，MP4 与截图放入 Docs/References/S2_Playtest_R07/。附三种 Note 状态截图，以及同机位的「提示已出且仍站立、鞋印发金光、收光后俯身」对照。核对 1920 × 1080 和 1280 × 720 下两张图的细框、文字对齐和裁切。列出实际改动、检查结果及未验证项。
