# 第一章故事字幕与幸运草计数器

**2026-12-19　R09 工作站已回传，待负责人试玩。** 草与火分别累计，只显示前排数字。里火三种火形加白芯，蓝光范围 150，后排无光无动画。暂不充能。 0.35 秒可逆，中点换数字，拾取入账与飞行结束另记。森林断绳回忆 FP02 改用无字 v3。保留英文两行与 4 秒，原道具等比旋转，挂环透出林地。首播和回看均已复核。 [设计与开发记录](S3_CORRIDOR_DESIGN_R09_2026-12-19.md) · [影片时间与数据](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/README.md) · [当前任务](../STORYBOARD_RESUME.md) 以下按日期留档。

**2026-12-18　R08 已回传，待负责人验收。**　沿用原位和单个 46 号读数。0.35 秒翻转，中途换层和数字，后排 65% 大小、45% 不透明。里火只收集。实测例见制作记录第 4 节。　[制作记录与提示词](S3_CORRIDOR_DESIGN_R08_2026-12-18.md)　[录像与实测](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/README.md)　[当前任务](../STORYBOARD_RESUME.md) 下方保留各阶段记录。

**2026-12-18　[幸运草与里火 HUD R01](../TechArtAsset/UI/HUD/Shamrock_OtherworldFire_R01/README.md)**　幸运草用于今后购买物品，里火单独累计。共用原幸运草位置，分别计数。当前拾取的图标翻到前方并显示数量，另一枚退后、缩小、变淡且隐藏数字。原稿供布局参考，运行时由 Unity 实现。 [Word](../TechnicalArt/石廊拾取_R08_里火收集与翻转计数_2026-12-18.docx) · [PDF](../TechnicalArt/石廊拾取_R08_里火收集与翻转计数_2026-12-18.pdf)

2026-12-04 · 供制作、排版与 Unity 接续查阅。七页字幕已完成工作站复核；负责人选定托付、胸前发光与森林破障三镜沿用深色字心、细金边。幸运草数字 R04 已在村庄与森林实测，负责人已确认数字的位置与大小，本轮收尾。 [制作人员试玩图解](七页故事字幕与幸运草计数器_试玩图解_2026-12-04.docx)。

## 从试玩标注到字幕定稿

R02 先按四个标记调整阅读位置。托付页把文字移到女孩之间，断绳页上移画高的 7%，胸前发光页取十字架的铁色和脸部的桃色，破障页沿光柱拆句。R02 工作站在首次 Q 的正常触发入口实测，FP02 比上一版上移 76 像素，FP04 两句同步淡入。[R02 标注、排版预览与四张实机帧](../ForDesignScreenShot/2026-12-04_for-iron-pulse-caption-r02/README.md)。

R03 再根据负责人观感收窄托付页三行，统一断绳与入林页字号，并单独试三镜深字的边色。工作站在 1920 × 1080 用脚本模拟输入，七页 TMP 均无溢出。[R03 七张稳定帧与实机报告](../ForDesignScreenShot/2026-12-04_for-story-captions-r03-and-shamrock-hud/Workstation_review.md)。

| 镜头 | 实机字号 | 位置与用色 |
| --- | --- | --- |
| 入林 FE00／FE01／FE02 | 36 | 林口左侧两行，小径右侧两行，树后披肩左侧三行。使用开场 Fondamento，基线间距 51.8 像素。 |
| 托付 FP01 | 28 | 女孩之间的三行以 “was” 和 “Niamh” 收行，视线向下落向两人之间的铁十字。 |
| 断绳 FP02 | 36 | 两行浅色字置右，与左下角断绳构成对角。 |
| 发光 FP03 | 36 | 铁色字在吊坠下方，右下角提示为桃色并带深色衬影。 |
| 破障 FP04 | 34 | “In its light,” 与 “the thorn fell away.” 同高，分别落在垂直光柱两侧。 |

FP01、FP03、FP04 正文使用深色字心、#F5CF80 金边及 0.12 的 TMP 描边宽度。[金心黑边对比预览](First_Iron_Pulse_Story_v1/FP01_FP03_FP04_gold_ink_preview_r01.html)和[局部对照](First_Iron_Pulse_Story_v1/FP01_FP03_FP04_gold_ink_detail_r01.png)记录了负责人看过的试色。三镜沿用 R03。底图、手修源和动效时间轴见[四镜制作记录](IRON_PULSE_FOUR_PAGES_2026-12-03.md)。

## 幸运草从拾取到返场

R03 在村庄和森林复用现有幸运草图标与呼吸光晕，显示当前游戏的 `GameState.ShamrockCount`。工作站确认实物拾取触发加一、过场隐藏图标和数字，返场后延续累计。首次 Q 回忆在自然结束与 Esc 两条路线均于卸载后恢复 HUD，约六秒后角色才能移动。该时差保留为 R03 的实测观察；负责人本轮确认沿用现状。

R04 仅调数字。以图标右沿为参照，水平偏移 5 → 35，字号 40 → 46。在 1920 × 1080 比较同一个村庄数字 1，实际字芯高度由 20 增至 24 像素。在 0.61 倍界面对齐草叶后，森林数字 18 的左缘位于负责人红框左线内约 2 个显示像素。[红框、实机原图与核验报告](../ForDesignScreenShot/2026-12-04_for-shamrock-number-r04/README.md)。

工作站用脚本操作主菜单与按键，经真实拾取触发器走村门。入林前为 9，三页上整组隐藏，返回仍为 9，首次森林拾取变为 10；另一次路线采集到 18。R04 编译通过，新增错误 0，有一次 Unity AI Toolkit 账户超时警告。工作站已交图。12 月 4 日，负责人确认本轮效果满意，数字位置、大小及当前表现按现状收尾。

## 接手续查

| 用途 | 入口 |
| --- | --- |
| Unity 字幕与玩法 | 故事页使用 `Ch1_S1b_ForestEntryStory` 和 `Ch1_S1b_IronPulseMemory`。数字布局在 `Assets/_Project/Scripts/Gameplay/ChapterHUD.cs`。 |
| 工作站来源 | Unity 工程 `Docs/First_Iron_Pulse_Caption_Layout_R02.md`、`Docs/Story_Captions_R03_Shamrock_HUD.md`、`Docs/Shamrock_HUD_Number_R04.md`。每轮归档表保存原名、编号及 SHA-256。 |
| 本轮任务 | [R04 原单](../CommandForAgentToInitialRun/2026-12-04_Shamrock_HUD_Number_R04_Unity.md)。已验收；三段原速录像见 R03 归档。 |
