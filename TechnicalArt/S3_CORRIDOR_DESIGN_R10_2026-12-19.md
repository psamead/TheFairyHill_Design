# 首次拾取与遗物背包 R10｜设计与开发记录

**后续修订　2026-12-20**　[本轮试玩反馈](../ForDesignScreenShot/2026-12-20_for-s3-corridor-r10-feedback/README.md)已收齐。[R11](S3_CORRIDOR_DESIGN_R11_2026-12-20.md)已换地面银簪并修订回忆选择与字幕。下文保留 R10 当时的实施范围。

**2026-12-19　R10 已回传，待负责人试玩。** 编译及原工程定向测试完成，尚未人工验收。[实测导读](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r10/README.md) · [正式交付](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r10/01_Delivery.md) · [当前接续](../STORYBOARD_RESUME.md)。

[设计图解 Word](首次拾取与遗物背包_设计图解_R10_2026-12-19.docx) · [PDF](首次拾取与遗物背包_设计图解_R10_2026-12-19.pdf) · [开发过程 Word](首次拾取与遗物背包_开发过程_R10_2026-12-19.docx) · [PDF](首次拾取与遗物背包_开发过程_R10_2026-12-19.pdf)

## 1. 五项反馈改变了什么

[负责人原图和两次试排](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r09-feedback/README.md) · [认可版，从第 6 页打开](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r09-feedback/fire_v2.html) · [R09 实测基线](S3_CORRIDOR_DESIGN_R09_2026-12-19.md)

| 截图与场景 | R09 现场或旧决定 | R10 决定与限制 |
|---|---|---|
| 1、2 村口 Ch1_S1_Village | 草图和 0 提前出现 | 隐藏整个未解锁槽位。首草呈现 Shamrock，关闭后才见草 1。世界拾取物保持可见。 |
| 3、8 森林 Ch1_S1b_ForestPath 与石廊 | 黑底获得卡与回忆画分开，R09 只修 FP02 | 四种获得卡用拾取现场压暗模糊，物件、花框、英文、按键不模糊。禁止角色移动，允许推进和 Esc。退出恢复原暂停状态，防止关闭键触发玩法。FP02 v3 与 HM02、HM03 不套效果。 |
| 9 石廊 Ch2_S3_TombCorridor | 槽位后方提前露火 | 点亮五团火仍可为零。首次实际收取展示 Otherworld Fire，关卡片后火 1 在前，已有草在后。无草时只显示火。继续只收集，不消耗、不充能。 |
| 4、5、8 银簪 | R08 沿用小图，旧背包为长针 | 以获得卡 HM01 大花短簪为形状基准。检查遗物页和共用的回放缩略图，不换地面暖闪或两张回忆画。外观参考和实际贴图路径分开。 |
| 6、7 背包 | 双件时走紧凑行，6 实际选中 Memories | 恢复单件规格的大图、花边和全文。仅 Relics 绿色内容区纵向滚动，溢出时滚轮和滑块可达两端。页签固定，Memories 仍是回放行。草、火不占遗物位。 |

游戏内沿用英文。遗物按下表排列，说明与获得卡字幕不可互换。

| 名称 | 副题 | Relics 正文 |
|---|---|---|
| Iron Cross | Broken cord | I left it with her. The cord has snapped, but the iron is whole. |
| Silver Hairpin | Red flower | One petal was always shorter. |

## 2. 开发核对顺序

- **入账。** GameState.TryClaimShamrock / TryClaimFire 首次成功从 0 到 1，按本局、类型分别处理。按唯一点去重。世界点火、读档展示或再次进入同一点都不应弹卡。首收飞入与声音保留。
- **介绍。** 用独立的获得页处理当前场景，不能把 OpeningSequencePlayer 所有页面的底色一起改。记录入账、飞入结束、卡片打开和关闭时间。空中拾取、按住方向、快速跳过、同帧收两类、已有演出和嵌套暂停均要复核。避免漏计或提前闪数字。
- **读数。** ChapterHUD 先过滤未得与尚未介绍完毕的类型，再用最近收取顺序控制前后。已解锁的两类继续沿用 R09 的换位，前排火有白芯、三形、光晕和火星，后排静止无光。数字只属前排。例：草 23 火 0 → 草 23 火 1 → 草 24 火 1。预期依次读草 23、火 1、草 24。首火介绍期间尚不露出火图标。
- **背包。** SatchelPages 的双件判定、RelicSatchel.prefab 的单件大框和 Memories 引用要分查。以获取前后各一张截图比较。滚到首尾、换页、回放、回到游戏，逐步检查焦点、遮罩、说明与控制恢复。

这些是下发要求和查证位置。本次 Changes.csv 已列 GameState、ChapterHUD、SatchelPages、IronCrossPickup、TombCorridorSequence、RelicSatchel.prefab、AcquisitionCard、ResourceCard、里火 v2 和着色器等。正式范围以工作站 Changes.csv 为准。不能用设计 HTML 的静帧、数字或快捷键证明 Unity 行为。

## 3. 美术引用与交付

| 对象 | 输入及证据 |
|---|---|
| 幸运草 | 复用工程 Art/FX/Shamrock/FX_shamrock_256.png。设计预览同文件内容。 |
| 红花短簪 | 预览 S3_Oisin_hairpin_r06_HM01_relic_v1.png 与工程 Art/Storyboards/S3_Hairpin_Memory/S3_HM_01_Relic_R08.png 的 SHA-256 同为 CA6796CE85D57DA1DB92DF34F495BAFCBE67FB3599BAC629EA14D93B6CF09C91。仅文件名相似的地面 Hairpin.png 是另一份内容。 |
| 里火获得卡 | [分层母版说明](../TechArtAsset/UI/Satchel/OtherworldFire_R01/README.md) · [透明 v2](../TechArtAsset/UI/Satchel/OtherworldFire_R01/OtherworldFire_Card_R01_v2.png)。唯一新增运行图。保留宽高比，可见火焰约占框高 78%，不叠加第二遍强光。 |
| 对照 | 截图 10 是被替换的 SVG 试排。预览中的小图只表示位置，游戏保留 R09 的 Wisp / WispB / WispC。静态大图、动态小图与世界火分别取材。 |

## 4. Prompt 集第 7 章与附录 B 的续记

先比较 [v1 反馈](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r09-feedback/Originals/10_fire_v1.png) 和 [v2 卡片](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r09-feedback/Fire_Card_v2.png)。负责人认可其余预览，指出矢量大图缺少原画笔触，要求用已生成的火焰组合并加光晕。只换卡片里的焰形，保留金框、字号、暗化程度和取景，便于比较。v2 已认可。

[12 月 14 日 R03 准备词第 5 节](S3_Corridor_Playtest_R03_MJ_2026-12-14.md) · [四格、实机参考和 12 月 15 日归档原图](../MJ_ref/Scenes/S3_TombCorridor_v1/Playtest_R03/README.md) · [项目 Prompt 经验](../MIDJOURNEY_PROJECT_LESSONS.md)

共用实机图作形状尺度参考。固定单焰、浅蓝白芯、薄蓝边、深板岩底和完整轮廓。B 准备词为 “A compact rounded body with its upper tongue splitting into two unequal tips.”，C 为 “A compact rounded body leaning to one side, with a long curling tip and a short lower tongue.”。准备参数相同，`--ar 2:3 --v 8.2 --raw --s 65 --no torch, tray, candle, lettering, scenery`。保留原稿链接，不用准备词替代未经核实的历史提交记录。R10 没有生成任务、模型调用或新提示词。

两组各选左下 U3。PhotoCraft 用反选暗部蒙版分离原图，C 留白芯与细尾在前，B 水平翻转压低红绿后在后补分叉，光晕按焰形独立分四层。PSD 存储会把浮点不透明度舍入。v2 采用相同精度后，重开 1024 方形六层 PSD 与 PhotoCraft，图层与导出 PNG 一致。母版说明列有尺寸、坐标、模糊半径与校验码。

## 5. 从接单到验收

[唯一执行单](../CommandForAgentToInitialRun/2026-12-19_S3_Corridor_Playtest_R10_Unity.md) · [输入清单](unity_drop/2026-12-19_S3_Corridor_Playtest_R10/transfer_manifest.json) · [工作站原回执](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r10/00_Received.md)

工作站核对 main 5b38480、同名任务单字节、28 份复制件和 12 项已有基线。接单时原 Editor 为 MainMenu 编辑状态，Console 游标 5，未见日志、警告或错误。此数据仅作比较起点。保留现场改动和本机输入。已接单，不重发、不更新已投递正文。R10 未授权提交或上传，R09 的远端记录仅属上轮。

## 6. 原工程实施和验证结果

[原报](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r10/S3_Corridor_Playtest_R10.md) · [影片与时间索引](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r10/README.md) · [交付清单](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r10/01_Delivery.md)。15:35:33 回传 73 项，105,320,730 字节。设计端复算两层哈希，三段完整解码并核对关键帧。制作记录和设计图解均已用 Microsoft Word 与 LibreOffice 复查，分别 6 页、4 页。

| 五项改动 | 工作站实现与证据 |
|---|---|
| 资源首收 | GameState 各自入账，延迟 0.36 游戏秒等待飞入，剧情、加载或暂停时排队。ChapterHUD 另查是否已介绍。村口 1.057 秒入账，1.802 秒见卡，3.239 秒显示 1，5.591 秒显示 2。 |
| 首火与换位 | 石廊 31.244 秒首火入账，31.991 秒出现介绍，33.665 秒读火 1。保留 0.35 秒双向换位和原 Wisp。无草测试空中收取后仅火 1。里火未改用途。 |
| 背景与暂停 | AcquisitionCard 在帧末取景，经双线性缩至 1/16，再恢复至 1/4 压暗。只释放自己持有的暂停。森林的 IronAfter 背景属于排队草卡。FP02 仍是 v3。FireCard.shader 专门衰减线性混合时的低透明度硬边，火图可见约 420/538。 |
| 银簪 | RelicSatchel.prefab 的一个引用改为 HM01，Relics 与 Memories 共用。保留地面、剧情与手修画。 |
| 完整浏览 | SatchelPages 用单件布局生成完整行，RectMask2D 裁切，ScrollRect 限位和自动隐藏滑条。1080p 与 720p 均复测滚轮、拖块到两端。 |

主片用临时输入驱动，森林临时起点，进入 S2 前预置进度，石廊临时第六株用于反向换位。嵌套暂停和同帧收取用直接调用验证。0 错误、4 警告。八次重复开卡是短时释放检查。石廊尾部约 0.25 秒静音，精确同步未核。无实体键鼠完整通关、独立构建或长期性能结论。工作站未暂存、提交或推送。下一步负责人复核背景、火形、滚动、节奏和声音。
