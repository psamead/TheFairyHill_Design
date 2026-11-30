# 村庄入场、跳跃摆臂与森林背包教学返修
2026-11-28 · Haoxi-RTX Unity 工作站 · 已回报，见 Unity 工程 `Docs/Village_Jump_Satchel_HUD_Review.md`。后续跳跃与光束返修见[当前任务](2026-11-28_Niamh_Jump_Body_Iron_Pulse_Beam_Unity.md)。

发布时的实施要求如下。此前的编译与 Play Mode 结果见工程 `Docs/Niamh_Jump_Arm_Unity_Review.md`。以下素材路径相对于本共享设计库，工程路径相对于 Unity 根。

## 1. 从序章进入村庄
[入村反馈图](../ForDesignScreenShot/2026-11-28_for-village-jump-and-forest-hud/02_village_fade.png)。经序章和章卡进入 Ch1_S1_Village，黑幕保持全不透明直到角色、地面碰撞和镜头就绪。允许角色在黑屏期间完成落地与站立待机，之后才开始既有淡入。用实际站稳状态驱动放行，可留短暂黑场；避免暂停物理导致等待落地永远不能完成。保持转场输入锁直到既有交还控制节点。正常翻完与跳过序章两条路都检查。逐帧看第一个可见画面，妮芙已经脚踩地面，淡亮全程站稳；音乐平稳。

## 2. 起跳后摆，落地前摆
以[分相红线](../ForDesignScreenShot/2026-11-28_for-village-jump-and-forest-hud/07_jump_phases_markup.png)和[实机画幅](../ForDesignScreenShot/2026-11-28_for-village-jump-and-forest-hud/01_jump_in_game.png)为准。调整 NiamhMotionV8Presentation 的跳跃手臂曲线或对应分层姿势。保留 v8 肩部枢轴和前轮短拇指朝前的局部手型。面朝右时，起跳时手从身侧向左后摆，最高点仍在身后；下落顺势向右前方摆，落地时在身前，再自然回待机或跑步。向左按角色朝向镜像。落地那一帧能看见前摆，检查肩袖连接、披风遮挡及手势轮廓。录正常游戏大小的左右向完整跳跃，包含一次跨矮墙，附统一比例的 Rise / Apex / Fall / Before landing / Land 五帧。

## 3. 拾取后按 G 开包，到墙前再教 Q
复用第一章现有拾取入口和 GameState.HasIronCross、Core HUD、RelicSatchel、ChapterPause、PlayerController2D 与 ThornWall。同步运行时、Input System 绑定、预制体与重建工具。旧 F 开包和屏底独立 Satchel 小框移除。E 继续交互。键名使用已有下划线样式。

| 时机 | 游戏内行为与英文 |
| --- | --- |
| 新游戏、村庄和森林拾取前 | 顶部保留原有移动、跑、跳，最后是 E Interact。背包与 Q 提示均隐藏，G 无效。 |
| 首次拾取成功 | 一次显示 “Iron Cross found. Press G to open your satchel.”。顶部同一行紧跟 E Interact 加 G Satchel。取消底部独立小框。此时 Q 仍隐藏。布局见[橙线](../ForDesignScreenShot/2026-11-28_for-village-jump-and-forest-hud/04_pickup_hud_markup.png)。 |
| 自由游戏中按 G | 打开持有圣物页并暂停，G / Esc 或 Close 关闭并恢复，页脚改为 G / Esc　Close；F 不再开关。保留手柄 View 和已有暂停、跨场景与焦点处理。 |
| 已持十字架，走到未破红荆棘墙前 | 在[绿色标记区](../ForDesignScreenShot/2026-11-28_for-village-jump-and-forest-hud/05_wall_trigger_markup.png)设置角色能从左侧走入的世界触发区。用场景碰撞和地面校准，报告实际范围。此处才在顶部 G Satchel 后加入 Q Iron Pulse，同时给一次 “Press Q to release Iron Pulse.”。进入仅教操作，收到玩家有效 Q 才发射；拾取本身不触发破障。 |
| 初次破障及以后 | 合法 Q 与 G 同帧时以破障优先。举起、命中后持续照射三秒、荆棘消散至通路开放并恢复控制，全程拒绝开包及重复输入。锁定期按键不排队。返回自由游戏后重新按 G 可开包。避免重进区域、场景往返反复弹首次教学；新游戏按新会话重置。 |

测试正常走近和跳着接近、持物往返和新游戏。检查拾取点与触发区距离，能按顺序看见两节教学；留意紧贴触发边缘、开包后关闭与再进入的行为。已有持续按键不穿透、恢复先前时间倍率、主菜单及过场禁开等规则继续适用。

## 4. 皮面与内衬换成设计端试装贴图
对照[当前 Unity 截图](../ForDesignScreenShot/2026-11-28_for-village-jump-and-forest-hud/06_satchel_material_baseline.png)、[新版网页](../TechnicalArt/Satchel_v1/index.html)和[浏览器预览](../TechnicalArt/Satchel_v1/relics_unlocked.png)。从共享库复制这两张 1024² RGB 的 PNG 到现有项目 UI 素材目录并实际绑定 RelicSatchel.prefab，若有构建器生成同一层也同步修改。检查 Cloth bag、Woven shade 和 Lining 层。

- [皮面 U3](../TechArtAsset/UI/Satchel/Satchel_Leather_U3_tile_v1.png)铺棕色外包，保留细皮纹与圆弧包边，包沿阴影另层处理。
- [绿布 U4](../TechArtAsset/UI/Satchel/Satchel_Linen_U4_tile_v1.png)只铺在 HUD 金框内沿，织纹隐约可见，正文仍最清楚。可用 RawImage 的重复 UV 或等效平铺，蒙版裁形。纹理等比，按 1280 宽游戏视图先试约 410 px 与 358 px 一个重复单元。检查 Image tint、重复次数、压缩与缩放后的颗粒；避免拉伸整张宽面板或保留旧布罩导致变灰。
- 保留既有断绳图标、六颗金钉、细凯尔特框与标题、内文的独立层，无虚线。U2 皮和 U1 布在[候选档案](../MJ_ref/UI/Satchel_2026-11-28/README.md)，只供对照。试装首选尚待负责人确认。

## 5. 回报
通过正常 MainMenu → 序章 → 村庄 → 森林入口试玩。留入村淡入原速片段、五帧摆臂及左右跳视频、拾取→开包→关包→进入绿框区→按 Q→破障结束再按 G 的连续演示。两种分辨率 1280×720 / 1920×1080 各截持有页及各教学阶段，核对无重叠、无重复入口、贴图细节与边界。记录输入方式、实测结论、Console 新增问题、未验证项。结果写入工程 Docs/Village_Jump_Satchel_HUD_Review.md，附件放 Docs/References/Village_Jump_Satchel_HUD/。本轮由负责人最后确认动作和材质。
