# S2 试玩 R10 · 正背面读石、鞋印持续闪烁、坡顶草垛

**派发后状态**　2026-12-12 负责人已派发，工作站已回传两条实机路线，待负责人试玩。[原报与证据](../ForDesignScreenShot/2026-12-12_for-s2-playtest-r10/README.md) · [开发记录](../TechnicalArt/S2_PLAYTEST_R09_R10_DEVELOPMENT_2026-12-12.md)。以下保留派发时要求。

2026-12-12，TheFairyHill2D 工作站 Codex 执行，负责人试玩。设计端已备素材和[站位预览](../TechnicalArt/S2_Stone_R10/index.html)，待接单。依据[负责人标注](../ForDesignScreenShot/2026-12-12_for-s2-playtest-r10/README.md)及 [R09 实机原报](../ForDesignScreenShot/2026-12-12_for-s2-playtest-r09/S2_Playtest_R09.md)。按工程 AGENTS.md 与设计仓 TechnicalArt/UNITY_AGENT_RULES.md，在当前实际工程核对 Git、未保存场景和 R09 工作区实现，保护手调值。以下试排数值供首轮实机对位。

## 1. 刻石正中用正背面

复制[已清左缘的透明人物](../TechnicalArt/S2_Stone_R10/StoneInspectionCenter.png)到 Assets/_Project/Resources/Niamh/StoneInspectionCenter.png。按 R09 单张角色 Sprite 导入，轴心约 (0.48, 0.01)，可见人高 2.10u，双靴底与原站位齐平。参考[正中试排](../TechnicalArt/S2_Stone_R10/R10_center.png)。

在 NiamhMotionV8Presentation.BeginStoneInspection 入口按传入的实际横向偏差选一次姿势。先试绝对偏差 ≤ 0.25u 为正中，覆盖标记 23.65 周围的 23.40–23.90，含图 9 的 23.50。两侧沿用 R09 朝石头的斜背影。正中从两边进入都呈现同一个正背面，抵消父级翻转，双脚原地。共用显隐与恢复逻辑，随文字显示 2.4 秒，结束或中断时还原原朝向、部件和控制。居中石纹遮挡留实机供判断。保留原调查范围、石位和摄像机。

## 2. 鞋印持续闪到侧身站稳之后

TombEntranceSequence 当前在 FlashTracks 收光后才调用 BeginTrackInspection。改为同一条时间线。正文显示 0.65 秒后亮起，站立闪烁 2 秒即开始 2.4 秒俯身、停留、直起。闪烁跨过动作起点，保持 R09 的闪烁节奏（原亮度峰值间隔约 1 秒），按实际经过时间连续计算，2 秒处无熄灭或重启。站稳后才开始短淡出，首试 0.16 秒。以恢复侧立为准，约 4.4 秒持续发光再收尾。

在恢复时按原流程记录第二份 Note 并允许松键后操作。处理 ClearInspection 的关光顺序，避免正常收尾被提前截断。退出、禁用或中断立即清理。重复调查或长按 E 时保证只有一条发光流程，旧淡出不能关掉新一轮。维持先读石再查脚印的门槛规则。

## 3. 用草垛遮住坡顶拼接线

对照[图 9](../ForDesignScreenShot/2026-12-12_for-s2-playtest-r10/09.PNG)及预览的草垛开关。复制[透明草垛 B](../TechArtAsset/Scenes/S2_TombEntrance/2026-12-07_road_stitch_preview/S2_L3_verge_r01_B.png)。按当前画面试放中心 x≈18.22，底 y≈1.38，宽 2.25u，等比，落在坡面上方、路面和现有 R05 草灌后方。与拼接地形同步移动。网页试色为亮度 88%、饱和度 115%、轻微软化，实机以邻草的明暗和边缘为准。沿用现有分层方式，将新增摆位同步到 S2 有效布局、TombEntranceBuilder 和场景，保护手调层与碰撞。

## 工作站回传

- 在 1080p、720p 检查左右、正中和近边界的姿势与脚底，含反向进场、重复及中断恢复。记录实测 x。给出上坡、正对刻石、回走时接缝的对照。
- 原速带声录像从上坡走到读石、查鞋印、过门进入 S3。记录金光起始、俯身开始、恢复侧立、开始收光及完全熄灭的时间点。检查两条 Note、幸运草余额及拾取 ID、过门与结束页。
- 回报写入 Docs/S2_Playtest_R10.md，录像、截图和时序证据放 Docs/References/S2_Playtest_R10/。列出实际改动、编译、Console、验证范围和待负责人看样事项。
