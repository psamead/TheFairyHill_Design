# 妖精丘陵 · 背包系统（妮芙的小挎包）设计 v1（2026-10-26）

<!-- N20-story25 -->
**2026-12-24 · 故事 v2.5**　门前嵌字使 Available 从 3 变 0。门后问名不扣姓名、存在或能力，短瓣不二次入包。下文交易栏仅供历史系统参考。　[背包复查时码](TechnicalArt/N20_UNITY_REVIEW_2026-12-24.md)
<!-- /N20-story25 -->

<!-- N14-current -->
**2026-12-21　第二节 · Ogham Stones**　三枚石字分别入包。站稳自动或 E 收取，每枚出双金框，E 或 Esc 关。G 按实际取得顺序回看并恢复焦点。常规取得 132，嵌入 213。放置仅扣可用数，保留记录。花、碎片和三枚石字全部到齐才允许嵌入。当前只承诺本局。下文旧版字母名称、空槽设想和消耗方案不用于此次门谜。

[位置与判定](StoryDesign/S3_SECTION2_N14_2026-12-21.md) · [实机背包](ForDesignScreenShot/2026-12-21_for-s3-section2-n14/References/S3_Section2_N14/Pouch.jpg) · [续放](ForDesignScreenShot/2026-12-21_for-s3-section2-n14/References/S3_Section2_N14/Resumed.jpg)
<!-- /N14-current -->

## R11　回忆列表的主动选择（2026-12-20）

进入、切回或重开 Memories 时只标记页签，所有行底透明。忽略未发生移动的指针。键盘或鼠标主动选择后仅一行高亮。移出悬停行恢复无选中。回放结束可保留刚才的选择，关包重开则清空。HM02、HM03 只回放两幅，不重发物品。遗物页仍为完整大卡和竖滚动。R10 换背包图，R11 补地面独立图。[选择实测](ForDesignScreenShot/2026-12-20_for-s3-corridor-playtest-r11/README.md) · [开发记录](TechnicalArt/S3_CORRIDOR_DESIGN_R11_2026-12-20.md)。

## R10　首次获得和浏览遗物（2026-12-19）

**2026-12-19　R10 已回传，待负责人试玩。** 下列规则取代 R08 小图沿用和 R09 未获得类型仍露出的位置表现。保留已有计数、最近拾取在前、后排静止和回放逻辑。

| 持有与事件 | 左侧读数和操作 |
|---|---|
| 本局未收任何资源 | 整组隐藏，世界中的拾取物正常显示。 |
| 任一类型首次从 0 到 1 | 先入账，再给该类型单页。关闭后才加入图标滚动系统。只有一种时无后排。 |
| 两种均已首收 | 最近收取者在前，数字只属前排。已有草时首火为火 1、草在后。再获草翻回草累计数。 |
| 回访或新局 | 同局不重复介绍，真正新局重新判定。里火不充能，草与火不列入 Relics。 |

Relics 每件保留大图、花边、副题与完整说明，按 Iron Cross、Silver Hairpin 排列。仅绿色内容区按需竖滚。Memories 保留回放行，检查共用短簪缩略图。获得页背景压暗模糊，隔离移动和玩法输入。回忆页保持原图。[完整文案、截图与验证次序](TechnicalArt/S3_CORRIDOR_DESIGN_R10_2026-12-19.md) · [试玩图解](TechnicalArt/首次拾取与遗物背包_设计图解_R10_2026-12-19.pdf)。

### 先前版本记录

**2026-12-19　R09 工作站已回传，待负责人试玩。** 草与火分别累计，只显示前排数字。里火三种火形加白芯，蓝光范围 150，后排无光无动画。暂不充能。 G 暂停时冻结飞行，恢复后才散开。跨场保留数量，销毁旧飞行效果。 [设计与开发记录](TechnicalArt/S3_CORRIDOR_DESIGN_R09_2026-12-19.md) · [影片时间与数据](ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/README.md) · [当前任务](STORYBOARD_RESUME.md) 以下按日期留档。

**2026-12-18　R08 已回传，待负责人验收。**　里火和幸运草按本局分别计数，前排跟最近拾取类型，挎包暂停期间冻结。里火不充能。银簪首播三页，回看两页，小图不改。　[制作记录与提示词](TechnicalArt/S3_CORRIDOR_DESIGN_R08_2026-12-18.md)　[录像与实测](ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/README.md)　[当前任务](STORYBOARD_RESUME.md) 下方保留各阶段记录。

**2026-12-17　回忆与遗物**　收断绳只开遗物，荆棘墙首次 Q 后打开 FP01–04。拾簪首播含 HM01，回看仅 HM02、HM03。回放暂停关卡，返回原行，不重复发物品、点火或播放获得音。新冒险清空。 [制作记录](TechnicalArt/S3_CORRIDOR_DESIGN_R06_R07_2026-12-17.md) · [回传](ForDesignScreenShot/2026-12-17_for-s3-corridor-playtest-r07/README.md)。R07 已接入并完成工作站模拟输入复测，待负责人试玩。较早状态按日期保留。

**2026-12-16　Memories 回看 · 待 R06 实机验证**　[R06 唯一执行单](CommandForAgentToInitialRun/2026-12-16_S3_Corridor_Playtest_R06_Unity.md)。Relics 保存物品，Memories 按回忆分条。Iron Cross 收录四页。Silver Hairpin 收录画花、戴簪两页，首次拾取卡仅用于首播。退出回放回到暂停的挎包，不重复发物或推进剧情。

## 2026-12-14　牵挂与挎包（v2.4）

[存在值规则](StoryDesign/S3_OVERLAP_EXISTENCE_2026-12-14.md)。沿用存在值和三叶草心形。牵挂是妮芙对家和朋友的联系，不增设第二条资源。每累计十枚三叶草恢复一格，交易后的上限仍有效。余额、拾取 ID 和累计里程分别保留。

暂时遗忘只影响演出。有发簪才演握簪，否则用发扣或呼唤。核对两份 Note、铁十字、能力、发簪、落花、远古记忆、欧甘石牌、真名、交易结果与上限。恢复时避免再次发放或扣除。查看不消耗碎片。Remember 的次数方案另定，拾簪不自动回血。

## 2026-12-13　故事 v2.3 补充

[设计确认记录](StoryDesign/S3_STORY_DECISIONS_2026-12-13.md)。N14 以发簪和落花引出奥伊芯的线索，发簪唤起妮芙的亲历。触墙时另记石灵见证的第一段远古记忆。查看时能分辨来源，保留一句话。重复查看不重复给物。后文的次数换算与消耗仅为原 Remember 方案，主线不消耗证据。暂不定新增页签。

**2026-12-09 实装进度。** R07 已接入下文的 Note 图文和调查时序；R08 已验证同一次冒险的三叶草余额跨关与按拾取点去重，后续交易系统仍待设计。[村庄与古墓入口试玩收尾](TechnicalArt/S2_VILLAGE_PLAYTEST_CLOSEOUT_2026-12-09.md)。

## 2026-12-09　Note 记录古墓入口线索

**脚印调查时序（R06 后反馈，待接入）**　已读石纹、鞋印显现后，玩家在鞋印旁按 E，先显示调查文字 “Small shoeprints lead inside.”。妮芙保持站姿，[图 16 圈出的地面鞋印](ForDesignScreenShot/2026-12-09_for-s2-r07-review/16.PNG)沿印迹轮廓闪烁金光约 1 秒。金光收住后，妮芙才从腰部前俯、低头看鞋印，然后直起身。调查结束时，Note 追加鞋印图文，墓门按两项调查的完成状态开放。

R06 的文字版已由工作站回传，见 Unity 工程 `Docs/S2_Playtest_R06.md`。负责人随后要求逐条配图。设计端用 PhotoCraft 在该版实机画面上完成[图文排版预览](TechArtAsset/UI/Satchel/Note_R01/S2_Satchel_Note_R01_panel.png)，待工作站接入。两行左侧依次为[石面三旋纹](TechArtAsset/UI/Satchel/Note_R01/S2_Note_Stone.png)和[地上的鞋印](TechArtAsset/UI/Satchel/Note_R01/S2_Note_Shoeprints.png)，均裁自 S2 洞外 v13 正式合成图。每张图沿用绿色内衬外框的 `UI_frame_thin.png` 九宫格细金线和角饰，右侧放对应英文，按图片中线垂直居中。每次调查完成后显示该行的图片、边框及文字。未发现任何线索时沿用 R06 空页。游戏内文字仍由现有调查状态和英文文案驱动。

在 Memories 与 Niamh 之间增加 Note。妮芙按 E 查看石纹后记下三旋纹，完成脚印调查后追加鞋印通向墓内的观察。重复查看同一线索只保留一条。墓门按这两项调查的完成情况开放，翻阅笔记由玩家自行决定。此为负责人确认的设计，待 [R06 工作站试玩](CommandForAgentToInitialRun/2026-12-09_S2_Playtest_R06_Satchel_Note_Unity.md)。

## 2026-11-28　拾取、开包与红墙教学（现行）

**后续工作站回报**　前段隐藏并禁用 G，拾取后 G 开包并暂停。进入红墙前教学区才解锁 Q。褐皮 U3 与绿布 U4 已接入并核对两种分辨率，最终纹理对比仍待负责人确认。[实录、截图与验证范围](ForDesignScreenShot/2026-11-28_for-village-jump-and-forest-hud/README.md#工作站回报)

首次拾取显示 “Iron Cross found. Press G to open your satchel.”，顶部在 E Interact 后增加 G Satchel。自由游戏中 G 开关，Esc 与 Close 可关包。持物进入红墙前指定区域才显示 Q Iron Pulse 并提示 “Press Q to release Iron Pulse.”；有效 Q 启动首次破障，演出全程锁定。褐皮 U3 和绿布 U4 已在[网页原型](TechnicalArt/Satchel_v1/index.html)试装。Unity 返修与验收见[当前任务](CommandForAgentToInitialRun/2026-11-28_Village_Entry_Jump_Satchel_HUD_Unity.md)。

## 2026-11-28　森林拾取解锁与 F 键教学（前一版实机记录）

第一章第二段森林中首次取得铁十字架后，小挎包才解锁。拾取前隐藏入口，按 F 无效。首次拾取显示 “Iron Cross found. Press F to open your satchel.”，由玩家按 F 打开，重按 F 收回。持有状态随本次游玩跨场景保留；主菜单、设置、序章、加载与剧情锁定期间均禁开。新游戏重新等待拾取。

圣物格六处边条接缝使用金色实心圆。包内同时包住图标和详情的大框复用村庄 HUD 的细金框。见[现行交互原型](TechnicalArt/Satchel_v1/index.html)、[设计草稿](TechnicalArt/Satchel_v1/Unity_implementation_draft.md)和[本轮标注](ForDesignScreenShot/2026-11-28_for-satchel-unlock/README.md)。[人读图解](TechnicalArt/妖精丘陵_第一章试玩与小挎包图解_2026-11-28.docx)与[执行单](CommandForAgentToInitialRun/2026-11-28_Niamh_Jump_Arm_Unity.md)已更新，待工作站实机回报。下方 11 月 26 日的拾取前空页和当日 Word 图解为历史试排。

**2026-11-26 · 小挎包圣物页首轮可审阅**　[拾取前后交互原型](TechnicalArt/Satchel_v1/index.html) · [两页 Word 图解](TechnicalArt/妮芙的小挎包_圣物页首轮图解_2026-11-26.docx)。设计端已核对两种窗口的浏览器交互。背包继续在设计对话中完善，定稿后再派给 Unity。

本次英文试排用 Empty pocket 对应拾取前，用 Iron Cross / Broken cord 对应拾取后。图标来自森林透明道具源图，保留原铁件与红绿缠饰；结局前一直显示断绳。关闭背包后的“走近”按钮模拟自动拾取。其余三页保留 Demo Must，首轮仅预留标签。

## 2026-11-26　第一轮制作从铁十字架开始

背包在 10 月 26 日已列为 Demo 必做项。当前森林拾取由 `IronCrossPickup` 调用角色的 `CollectIronCross()`，`GameState.HasIronCross` 保存本次游玩中的持有状态。工作站进度记录尚未交付可打开的背包界面。原规格的圣物、石牌、记忆与妮芙四页继续作为 Demo 范围。

下一轮先完成一条可试玩路径：拾取前查看圣物空位 → 在森林发现并拾取铁十字架 → 打开小挎包看见圣物图标、英文名及当前断绳状态 → 关闭后继续走动 → 换场回来仍能查看。背包读现有持有状态，避免另存一份容易失同步的标记。梳理暂停、恢复、过场禁用、首次破障全程锁定与旧存档兼容边界；系绳状态跟随已有叙事触发。英文文案、图标和布局先做可审阅试排。下一对话在设计端继续，Unity 实现按共享任务单接手。[试玩修订与验收](CommandForAgentToInitialRun/2026-11-26_Prologue_and_Thorn_Wall_Unity.md)。


> 用户 2026-10-26 确认加入。参考《空洞骑士》的物品栏：随时可打开，少数情况禁用。
> 本作没有战斗，背包只用来**查看与回忆**，不做护符配装。

## 1. 为什么加

游戏里本来就有很多要「拿在手上」的东西，但没有地方集中查看：欧甘石牌（拼字解谜要查）、记忆碎片、铁十字、三叶草光点、四叶草，以及交易付出的代价（名字、存在值上限、被封印的能力）。背包把这些集中显示，是**整合已有系统**，不是新增玩法。

## 2. 与故事的关系

- **界面 = 妮芙的小挎包**：她的造型本来就背着挎包；打开背包就是翻开布包（图像化，不是抽象菜单）。
- **旧交易方案，已归档**：交出名字后，名字一栏变空白；存在值上限降低、能力被封印，都在背包里看得见。呼应主题「救朋友的每一步都在付出代价」。
- 不做配装，不与「没有魔法、不会战斗」冲突。

## 3. 内容（Demo 版：第一、二章）

| 分页 / 区域 | 内容 | Demo |
|---|---|---|
| 圣物 | 铁十字（状态：断绳 / 重新系好；冷却说明） | Must |
| 欧甘石牌 | 已收集的字母（石牌图 + 字母名 + 含义）；未收集显示空槽 | Must |
| 记忆碎片 | 发簪、炭画与灵的记忆分别标出来源，点开看一句回忆。已看标记与可消耗次数分开考虑 | Must（Remember 为 Should 时，仍显示收集物） |
| 妮芙 | S4 不改名字或上限。其余显示项按实装另核 | v2.5 |
| 四叶草 | 已获得 / 未获得 | Could |
| 图鉴 / 地图 / 普卡与妖精记录 | — | Won't（第三章后） |

## 4. 什么时候能打开

- 现行：持有铁十字架后在可操作场景按 F 开关，打开时**游戏暂停**。
- **禁用**：交易对话、过场动画、结尾卡、Boss 战、第五章原路返回逃脱段、场景切换加载中。
- 实现：统一一个 `CanOpenInventory` 开关（由 GameState 根据当前状态给出），不在各处分别判断。

## 5. 技术分层（Unity）

1. **数据层（跨场景持续）**：一个总的 `GameState`（`DontDestroyOnLoad`，或运行时 ScriptableObject），下面挂：
   - `Inventory`：物品 ID → 数量 / 状态
   - `NarrativeFlags`：章节和后续设想的同化度。S4 不记交易选择
   - `Existence`：当前值 / 上限
   只做**一个**总单例，其余系统作为它的成员，不各自做单例。
2. **物品定义（数据驱动）**：每种物品一个 `ItemDefinition`（ScriptableObject）：ID、英文名、描述、图标、分类、是否唯一。文本集中在数据表（以后可加中文）。
3. **界面层**：`InventoryUI` 只读取数据层并显示；场景切换时可以重建，数据不受影响。
4. **存档**：Demo 不做存档，但 `GameState` 要可序列化（JSON），以后直接存这一份。
5. 事件：物品增减时发事件（如 `OnItemChanged`），HUD 和背包 UI 订阅刷新。

## 6. 美术与 UI 资产（加入制作清单）

| 资产 | 说明 | 优先 |
|---|---|---|
| 背包底图 | 打开的布挎包 / 皮革内衬，手绘，1920×1080 全屏或居中面板；与对话框同一套凯尔特结纹边框 | Must |
| 分页标签 | 圣物 / 石牌 / 记忆 / 妮芙，4 个小标签（普通 / 选中两态） | Must |
| 物品格子 | 空槽、已拥有、选中三态（9-slice 或单图） | Must |
| 物品图标 | 铁十字（断绳 / 系好两态）、欧甘石牌（Demo 用到的字母各一）、发卡、涂鸦碎片、三叶草光点、四叶草；约 128px，透明底 | Must（四叶草 Could） |
| 详情框 | 选中物品的大图 + 英文名 + 描述 | Must |
| 名字栏 | 空白或划掉的布签为旧交易草案 | 归档 |
| 选中光标 | 可沿用菜单的三曲枝图标（`TechArtAsset/UI/ICON_triskele.png`） | Must |
| 开关音效 | 打开 / 关闭布包、翻页、选中 | Should |

风格：沿用现有游戏风格（两位女主 v3、开始菜单）；十字架图标可参考 `MJ_ref/AUTHOR_L7_66/CROSS_AUTHOR_REF.png` 的细节，简化成图标。

## 7. 与现有文件的关系

- 物品图标与 `DEMO_IMPLEMENTATION_PLAN.md` §6.3「道具图标」是同一批，做一次，两处共用（HUD + 背包）。
- 系统规格写入 `handoff.md` §3.3（Inventory）与 §8 架构模块。
- 美术待办写入 `ART_HANDOFF.md` §6。
