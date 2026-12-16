# 2026-12-16　石廊第一节 R05 与森林铁十字拾取展示

**历史单，已执行。** 负责人已试玩，后续仅执行 [R06](2026-12-16_S3_Corridor_Playtest_R06_Unity.md)。以下保留当时要求。

**2026-12-16　森林拾取与石廊试玩 R05 已回报，待负责人试玩**　[R05 录像导读](../ForDesignScreenShot/2026-12-16_for-s3-corridor-playtest-r05/README.md) · [原报](../ForDesignScreenShot/2026-12-16_for-s3-corridor-playtest-r05/S3_Corridor_Playtest_R05.md)。正文保留派发时要求，归档后不重复执行。

**The Fairy Hills · TheFairyHill2D 工作站 Codex 执行，负责人试玩。** 派发时的唯一入口。在原工程登记、接入、编译、检查 Play Mode，交回两段有游戏声的录像和一份报告。负责人确认的是 01b 冷光、森林拾取和水纹试片。02 为标注要求。四项都待实机复核。

[本轮原图与预览](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/README.md) · [四张冷光素材及校验清单](../TechnicalArt/unity_drop/2026-12-16_S3_Corridor_Playtest_R05/README.md) · [R04 原报](../ForDesignScreenShot/2026-12-15_for-s3-corridor-playtest-r04/README.md) · [R04 历史执行单](2026-12-15_S3_Corridor_Playtest_R04_Unity.md)

## 0　接单前核对

- 网络工程 main 基线为 R04 实现 4ac024e、报告 63c0dca、运行媒体与实录 LFS 归档 7b383551438f4f0e2a27aacccdf4baea04126a6b。负责人要求先推网络工程 Git 和 LFS，设计端已在派单前完成。确认 origin/main 包含该提交，检查 LFS 实体可读。保留现场后续提交，勿回退或强推。R05 分批本地提交，本轮新改动未另获推送要求。设计仓只读。
- 读工程 AGENTS.md、Docs/AI/UnityProjectContext.md 和[项目规则](../TechnicalArt/UNITY_AGENT_RULES.md)。记录 HEAD、暂存、工作树、Console 起点和未存场景。保护 Core、菜单及生成器、Opening_Fondamento、字体、VillageGate、已有文档和其他未提交内容。先比对手调并固化布局，再按需局部重建。分批保留检查点，只提交本轮改动。不建临时工程，不跑自动测试。
- 范围为 Ch2_S3_TombCorridor、Ch2_S3_CorridorStory、S3_CorridorStory.asset、TombCorridorSequence、S3CorridorLights、TombCorridorBuilder、局部效果与第 03 项必要的 Ch1_S1b_ForestPath 拾取逻辑、UI 和生成器。保持常驻 Core、全局播放器默认值、S2 到 S3、银簪三页、两沟位置与碰撞、跳跃手感、手调镜头和混音。禁止用试片替代实机动作。复用工程现有素材，按清单校验再复制四张 PNG，保留旧 GUID。

## 01 与 02　石门合拢后，铁十字回应里火

**自然顺序**　暖门急闭和原石门声 → 封门 U1 → 新增 01b 铁十字冷光特写 → 横版实机黑场同一次脉动的余波 → 第二轮 U4 里火照廊 → 回到未亮的实机走廊 → 五处火自动依次亮起。01b 紧接 U1，本次先按特写切回实机的方式试装。两个视角共用一次回应声，避免两次独立蓄力。三镜连播样片只示意故事画，保留实机黑场。

1. [01b 单镜与节奏](../MJ_ref/Slideshow/S3_Corridor_v1/01b_pulse_v1/README.md) · [逐帧曲线](../MJ_ref/Slideshow/S3_Corridor_v1/01b_pulse_v1/pulse.cjs)。U1 和 U4 字位、时长、英文及右下提示沿用 R04。加页后同步更新 PresentPage 序号、生成器、数据与跳过分支。01b 无正文，等高居中裁切，沿用冷蓝底图。原图左上起光心 (2864,1656)，1080p 约 (944,548)，一倍光效边长约 424 px。底图固定，断弧、光环、星芒从下往上叠，缩放围绕同一交点。森林原版金光不变。
2. 单镜约 2.70 秒。星芒 0.24 秒起，0.50 秒第一峰、0.72 秒收，0.98 至 1.96 秒由 1 倍到 8.6 倍，全段顺时针转约 30°。断弧 0.92 至 1.40 秒，光环 1.00 秒起、1.23 秒 1.3 倍、1.96 秒 6.9 倍。1.63 至 2.16 秒渐白，用尾段切回暗场。禁止把峰值截图当成底图。
3. [黑场标注](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/02_corridor_pulse_markup.png) · [森林光形](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/02_forest_cross_flash.png)。改 ChestPulse 和遮幕层级，实机先闪略斜的细长四芒星，再从同一胸前位置向外晕开、衰减。青白光心、淡蓝边缘。下巴、头发和衣领被微光照见，脚不动。保留约 1.75 秒窗口，周围很暗，不能只剩黑底圆环，不能提前点火或显板。无 Q、无消耗。
4. U4 仍为有远路的选图。淡完后实机先保持约 0.40 秒未点火，再按 0.28 秒间隔、各 0.34 秒渐亮，火形、火星、灯、声音同步。保留回望和最终面向右侧。无需走第一步。按键只推进一次，Esc 在任意阶段统一收尾至五火已亮、遮幕解除、故事只卸载一次，松键恢复 HUD 和操作，不残留音效或重复播放。

## 03　第一章森林首次拾取铁十字

[8 秒核准试片](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/03_iron_cross_pickup_v1.mp4) · [金框单页](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/03_iron_cross_card_v1.png)

- 在 IronCrossPickup.TryCollect 第一次成功时，保留发现闪光、入包、拾取音和地面道具消失。用银簪第一页的黑底、细金框、四角和 Fondamento 展示完整断绳铁十字，保持比例。先对照工程 Art/UI/IronCross_BrokenCord.png 与森林高清道具，按单页核对断绳、方向与清晰度。框下居中一行 **The cord has snapped, but the iron is whole.** 底部沿用银簪的下一页和跳过提示。用独立 UI、图和字。
- 试片 1.4 秒前为拾取前景，不强加拾取等待。展示淡入 0.4 秒、稳定 3.6 秒、淡出 0.4 秒。展示时冻结移动和交互，隐藏 HUD，按键推进或 Esc 关闭，防长按穿透。正常、跳过均只能获得一次。返场再开始 PlayerController2D.CollectIronCross 当前的 4 秒教学与提示 **Iron Cross found. Press G to open your satchel.**，确保 G 可打开。保持后续 Q 教程、森林金色脉动回忆和红墙原行为。石廊不再弹此卡。

## 04　两道隐板保留石纹，脚下泛起水纹

[12 秒核准试片](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/04_ripple_v1/S3_04_ripple_v1.mp4) · [窄沟落脚](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/04_ripple_v1/S3_04_landing_v1.png) · [宽沟行走](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/04_ripple_v1/S3_04_walk_v1.png) · [动画参数](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/04_ripple_v1/render.cjs)

- 两处都改。TombCorridorBuilder 保留碰撞及 StoneRim，去掉每块板原四颗 Glow 点，复用 HiddenStone 的轮廓和层理。空板只留一丝低亮水纹。着地约 0.15 秒内显出细青边、半透明暗石纹、缺角、里火冷色反光，鞋底有扁平柔和的青白光斑。替换当前仅 0.56 秒闪边的退场逻辑，站多久都隐约可见，站定水纹更轻，亮度低于实体地面。
- 只在实际踩中这一块板时响应。脚下光斑随人移动，涟漪中心固定在当次触地的板面坐标。每次着地和行走换脚从鞋底扩出略有起伏的扁椭圆，纵横半径约 0.16，第二圈延后约 0.21 秒，约 0.9 至 1.2 秒淡尽。临近板端渐隐，左右往返自然叠加。落脚按动画触地或实际移动距离触发，禁止逐帧生成、随角色拖动整圈、每步重播重落地音。站定仅留很弱的缓波。
- 离开后约 0.7 秒退回空板提示。暂停、离场和重入正确清理。两沟互不干扰。保持沟壁、已有落地声与站立安全，不给 Q 新增实体显形或伤害，试片推近镜头仅供看细节。

## 交回与验收

在 **Docs/S3_Corridor_Playtest_R05.md** 登记接单、基线与最终报告，证据放 **Docs/References/S3_Corridor_Playtest_R05/**。更新 Docs/AI/UnityProjectContext.md 与 Docs/CH1_UNITY_PROGRESS.md。记下实际提交、导入哈希、时序、输入方式、编译结果、Console 增量、证据和未测项。请分别交两段原工程 1080p 带游戏声音的连续录像。

1. 石廊从 S2 进入，放开方向键完整录到五火、两道沟、拾簪及返场。标明特写、黑场星芒、光晕中可辨人物、U4、未亮实机、第一和第五处点火的时间。两块板都录落下、静站至少 3 秒、左右走和跳离。另查翻页、各切点 Esc、折返、暂停和长按，核对无 HUD 泄漏、音效重复、卡锁、误显另一块板或新异常。
2. 森林从拾取前录到金框、返场 G 提示、打开书包及后续 Q。另查自然播完、手动关闭、Esc、重入和新冒险重置。补 720p 与 1080p 的卡片和隐板稳定帧。标明模拟输入和真实键鼠的区别，不能运行的项目明确留待验证。最终画面、声音和手感由负责人试玩确认。
