# 石门、里火与银簪的设计与实现记录

**2026-12-19　R09 工作站已回传，待负责人试玩。** 下文保留 R08 原始参数。R09 已换火形与蓝光，修 FP02。先前未推的 R08 运行素材已随工程提交一起推送，临时测试资料没有一同发布。 [设计与开发记录](S3_CORRIDOR_DESIGN_R09_2026-12-19.md) · [影片时间与数据](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/README.md) · [当前任务](../STORYBOARD_RESUME.md) 以下按日期留档。

2026-12-18　《妖精丘陵》第二章 S3，供关卡、美术、界面和接手 Agent 查阅。先读[八页图解 Word](石门、里火与银簪_设计与实测图解_R08_2026-12-18.docx) 或 [PDF](石门、里火与银簪_设计与实测图解_R08_2026-12-18.pdf)。当前任务只看[接续入口](../STORYBOARD_RESUME.md)。

## 1. 这次确认了什么

[上一轮](S3_CORRIDOR_DESIGN_R06_R07_2026-12-17.md)解决了封门、光脉和点火的先后。负责人认可 R07 声音与光照，森林宽坑的微光不妨碍读字。最右端防坠先通过，若再掉落再查。本轮[九张反馈图](../ForDesignScreenShot/2026-12-18_for-s3-corridor-r07-feedback/README.md)把问题落在门板、银簪和收集显示上。

[设计单](../CommandForAgentToInitialRun/2026-12-18_S3_Corridor_Playtest_R08_Unity.md)已经执行。工作站完成原工程接入、编译、模拟输入和回传。**负责人尚未验收 R08 的实际观感与手感**。下列实测值只描述这个版本。以[最新两页设计稿](石廊拾取_R08_里火收集与翻转计数_2026-12-18.pdf)为范围，早稿中的充能设想暂缓。里火只收集，幸运草留待将来购物。没有能量值、消耗、商店或新增存档，Q 和自动光脉保持原样。

## 2. 石门和光照

在 Ch2_S3_TombCorridor 里，原来的 Slab.png 同时承担显示和遮罩。直接换掉共享素材会牵连门洞。只给移动面换图，保留原遮罩、开口、排序、光照材质和封门插画。工作站从 U3 左上为原点的 (350, 830) 取 1426 × 4968 像素，得到 Assets/_Project/Art/Backgrounds/S3_TombCorridor/GateStone_R08.png。横纵等比 0.13043478，门面 1.86 × 6.48 世界单位。[导入记录](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/References/S3_Corridor_Playtest_R08/SpriteImport.txt)。

原速看 25.30 与 25.36 秒的门下亮缝，再对照 [48.07 秒返场](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/References/S3_Corridor_Playtest_R08/Corridor_GateClosed.jpg)。门下亮色正在收窄，石面上的斜纹在返场更清楚。完全落下即切黑，不把 48.07 秒当作合门耗时。若觉得仍像平板，先检查强暖光是否冲掉灰阶，再决定是否换 U1。

封门后先黑场和蓝点，后显人像和十字星芒，再回暗廊、转蓝火画、实景逐盏点亮。按 [CorridorEvents](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/References/S3_Corridor_Playtest_R08/CorridorEvents.txt) 的返场 age，第五盏在 1.630929 秒亮稳，暖光在 1.883483 秒首次非零，相差约 0.253 秒。不要用事件行首的驱动时钟和录像时间相减。

## 3. 火点何时属于玩家

| 阶段 | 原工程实现与检查 |
|---|---|
| 点亮 | S3CorridorLights 在五个光源根上绑定 S3FirePickup。横坐标为 4.7、12.6、19、28.6、35.5。演出中不得发放。 |
| 拾取 | 火点已亮稳、角色可控且没有暂停时，检查进入和停留。触发区 1.05 × 4，中心在火焰处，覆盖步行和跳跃。 |
| 记录 | GameState 按资源分两组保存场景路径与稳定点名或 ID。首次写入才加一并更新最近类型。旧点重入无效。改布局时保留 Fire 1 至 Fire 5 的身份。 |
| 余光 | 触发区立即关闭。火苗和火星约 0.32 秒收起，保留 32% 环境照明。再进场时已领点不恢复可拾火苗。 |
| 生命周期 | 本局 Core 内跨场保留，回菜单卸载后结束。幸运草的 0.25 秒飞行动画完成时不再改前排。 |

## 4. 最近拾到的资源在前

[负责人分层稿](../TechArtAsset/UI/HUD/Shamrock_OtherworldFire_R01/README.md)和[箭头标注](../ForDesignScreenShot/2026-12-18_for-shamrock-otherworld-fire-hud-r01/README.md)分别约束构图与方向。原稿的 5 是示例，图层透明度也不直接等于运行值。ChapterHUD 等 S3 提供 Wisp 后显示两枚图标，复用原幸运草位置的单一 46 号数字。后排向左 30、向下 27，尺寸 65%，不透明度 45%。约 0.35 秒沿相反弧线换位，中途同步交换上下层与数字归属。数字变化时跳动约 0.23 秒。连续同类不重复翻，暂停隐藏并冻结，反向可沿原路返回。

| 可观察事件 | 从记录中能确认什么 |
|---|---|
| 正常路线 48.3063 → 48.4799 秒 | 首团火已记入，约 0.174 秒后前排才显示火 1，对应换位中点。 |
| 交替录像 13.29 → 13.4665 秒 | 临时草使草从 5 到 6，前排从火 2 换成草 6。 |
| 交替录像 15.23–16.58 秒 | 火已到 3，中途开挎包。恢复后才换到火 3。 |
| 交替录像 20.5526 → 20.6521 秒 | 0.0995 秒内火 4 后又拾草 11。未到换层时刻就折返，显示草 11，火 4 仍保留。 |
| 正常路线 97.41 秒 | 草和火都为 5，前排仍为最后拾到的火。同数时不能只比较文本。 |

[Counts.csv](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/References/S3_Corridor_Playtest_R08/Counts.csv)记录触发后的目标，[Display.csv](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/References/S3_Corridor_Playtest_R08/Display.csv)记录实际可见的前排和数字。核对时先按 run 分组，再将两表各自的秒数对齐。不可把实际显示晚于触发的所有记录都判为丢数。

## 5. 一支银簪的三个画面

短花瓣让玩家认出两个人的共同经历。红花加大，左右保留圆弧，银带在花下呈 8 字穿插。四向外形和连结的关系可查[文化与故事参考](../StoryDesign/S3_CELTIC_MEMORY_HAIRPIN_2026-12-18.md)。这是本作的造型解释，不能据此断定古代符号的唯一含义，也不据此增加门刻或结局机制。

| 画面 | 设计仓来源 | 工作站使用 |
|---|---|---|
| [HM01 获得卡](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/References/S3_Corridor_Playtest_R08/Corridor_HM01.jpg) | [大花版](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-18_hairpin_r06/S3_Oisin_hairpin_r06_HM01_relic_v1.png)，顺时针 71°，透明卡 960 × 480 | 独立卡图，适配系数 0.48。地上 Hairpin、亮点与挎包缩略图保持原样。 |
| [HM02 画簪](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/References/S3_Corridor_Playtest_R08/Corridor_HM02.jpg) | [R05 v2](../MJ_ref/Slideshow/S3_Hairpin_Memory_v1/S3_hairpin_painting_r05_composite_v2.png)，手修原件约 72° 等比旋转 | 保留花宽，旧 v1 的压窄效果仅供对照。回看从这里开始。 |
| [HM03 戴簪](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/References/S3_Corridor_Playtest_R08/Corridor_HM03.jpg) | [R05 v1](../MJ_ref/Slideshow/S3_Hairpin_Memory_v1/S3_hairpin_wearing_r05_composite_v1.png)，青线只定位置 | 保留发卷遮挡。两张回忆均为 5824 × 3264，字幕另叠。 |

[源稿与图层](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-18_hairpin_r06/README.md)中 _m 表示负责人手修。保留 PSD、PhotoCraft 与原件哈希。TombCorridorBuilder 和 TombCorridorSequence 使用三张新图，S3_HairpinReplay.asset 只引用后两张。首次拾取约 60.82 秒有一次清晰的音源匹配峰，回看没有同等强峰。听感仍待原速试听。

## 6. 交付如何复查

[15 份输入与 11 项工程基线](unity_drop/2026-12-18_S3_Corridor_Playtest_R08/transfer_manifest.json)和[开工核对表](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/References/S3_Corridor_Playtest_R08/Intake.csv)对应。务必用开工快照比较旧的回看引用，接入后的该文件已经改变。输入从工作站本地导入，运行时不依赖设计机。保留在用图片、原 GUID 和分层源稿。确认无引用的弃用件移入 deprecated 并记录来源、替代、原因与哈希。

原工程 Unity 6000.3.24f1，起点 7d0ba2f，接单 f532b3b，实现和美术 5e712ef，交付记录所列本地 main 为 1ff5dc6。工作站报告未推 Git 或 LFS。编译通过，控制台新增一次首次导入命令超时和一次 Account API 警告，后续导入读回与运行成功。首轮 720p 因过早输入中止，复测等待可操作。模拟输入不能替代玩家手感检查。

## 7. 提示词怎样写，哪些交给手工

2026-12-17 石门 R01，[英文准备词原件](../MJ_ref/Scenes/S3_TombCorridor_v1/S3_gate_slab_r01_discord.txt)与[回图和下载档案](../MJ_ref/Scenes/S3_TombCorridor_v1/README.md)。下文按文件保留全文。Discord 截图只显示部分文字，无法核实完整实际提交、随机种子和全部参数。U1、U3 有真实下载原件，U3 的内部石面已接入，观感待审。

```text
One isolated massive rectangular stone slab used to seal the entrance of an ancient Irish passage tomb, straight-on orthographic elevation for a 2D side-scrolling game. A single tall solid monolith of weathered blue-grey slate, roughly three times taller than wide, straight vertical sides, a heavy flat horizontal bottom edge, slightly chipped corners and irregular hand-hewn edges. Broad uninterrupted stone face with a few subtle diagonal geological fractures, shallow mineral seams and small broken facets. Thick expressive black ink strokes around the chipped outer contour, tapering into fine sparse lines along the stone grain. Broad matte gouache planes in muted olive grey, dark blue slate and deep charcoal. Heavy, ancient, solid and imposing. Soft neutral diffuse lighting. Entire stone silhouette visible, centred against a flat pale blue-grey background with clear margins on all sides. --ar 1:3 --v 8.2 --raw --s 80 --sref https://media.githubusercontent.com/media/psamead/TheFairyHill_Design/0baf7edf33730a1abb628d8fdce975aa05e65992/MJ_ref/Slideshow/S3_Threshold_v1/S3_02_corridor_slate_U4_owner_ink_stones_v7.png --sw 90 --no doorway, opening, arch, pillars, masonry, bricks, handles, hinges, carvings, symbols, runes, lettering, scenery, floor, vegetation, people, perspective, glow, sunbeams, cast shadows
```

| 要控制的变量 | 做法与失败边界 |
|---|---|
| 交付物 | 先写单件、正投影、垂直边和平底。若写整座墓门，门框、砌块和透视会混进可动件。 |
| 线色 | --sref 指向入口第二镜 v7，只借黑色轮廓、稀疏细线和灰蓝色块。不要从参考中照搬洞口和光束。 |
| 选格 | 即使列出排除项，也可能出现底座和地影。先在目标门面比例下看可裁的连续石纹，再评估轮廓。U1 作厚度对照，U3 用正面。 |
| 只改物件 | 银簪位置、花宽和卷发遮挡已有负责人手稿。分层调整，分别检查布面和发间，保留人物身份、笔尖与眼神。本次银簪和 HUD 没有新增 MJ 任务。 |
| 时序 | 单张手稿标明前后位置。用换位前中后三帧、拾取表、显示表和有声录像说明节奏。静帧无法证明可逆、暂停或去重。 |

## 8. 复核入口与限制

[回传导读](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/README.md)按影片秒数列出两段录像和关键帧。[英文原报](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/S3_Corridor_Playtest_R08.md)保留控制台、计时和音轨处理说明。正常录像从具备先前进度的 S2 进入 S3，交替录像有六株临时草。720p 补查有九株临时草，计数测试后移到簪旁。均未保存为正式奖励点。

下一步由负责人按图解第 8 页看原速。重点记录暖光下的门面、两个翻转方向、快速反向、银簪在布与卷发中的关系、确认音与右端退出。若发现问题，按片名、时间、输入、预期和实际表现补记。保持原单和原始交付不变，收到新的开发指令再另开轮次。

## 9. 图解备案与复用

八页 Word 是可编辑源，PDF 为同名导出。两者均采用 A4、微软雅黑与项目统一表格样式。已复查 Word 与 LibreOffice 两套渲染。图 1、3、6–8 来自正常路线完整关键帧。图 2 为入口局部，图 4、5 为交替录像的两组三帧界面局部，原图嵌在 Word 中，可调整裁切。图 9 使用原始 U1、U3。截帧名称与时间见 [正常路线帧表](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/References/S3_Corridor_Playtest_R08/CorridorFrames.csv)与[翻转帧表](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/References/S3_Corridor_Playtest_R08/FlipFrames.csv)。复排时保留帧号和模拟输入说明。

较早的[两版银簪选用说明](银簪选版_获得卡与回忆画_附录B与提示词第7章_2026-12-18.pdf)记录分镜选择。第 4 节所用 HUD 设计图与 HM02 等比修订以本篇第 1 节的两页稿为准。原始参考与运行回传各自保留。
