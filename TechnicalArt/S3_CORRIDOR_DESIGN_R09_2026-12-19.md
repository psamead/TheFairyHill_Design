# 森林铁十字与石廊里火｜设计与开发记录 R09

**后续修订**　[试玩反馈已进入 R10](S3_CORRIDOR_DESIGN_R10_2026-12-19.md)。黑底获得卡、紧凑双件和未收火的后排图标现有新要求。本篇实测仅描述 R09。

2026-12-19 · 《妖精丘陵》第一章森林和第二章 S3。供负责人、美术、开发、教学和接手 Agent 使用。对应[人读 Word](森林铁十字与石廊里火_设计与开发图解_R09_2026-12-19.docx)与[PDF](森林铁十字与石廊里火_设计与开发图解_R09_2026-12-19.pdf)。工作站已交付，负责人确认了设计预览，原工程的最终观感、听感和实际手感仍待反馈。

[本轮反馈与预览](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r08-feedback/README.md) · [上版设计](S3_CORRIDOR_DESIGN_R08_2026-12-18.md) · [原执行单](../CommandForAgentToInitialRun/2026-12-19_S3_Corridor_Playtest_R09_Unity.md) · [实录导读](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/README.md) · [接续入口](../STORYBOARD_RESUME.md)

## 1. 反馈怎样改变了设计

| 负责人指出的问题 | 保留的基准 | 本轮修改与可见结果 |
|---|---|---|
| [计数器里的火用了草的光](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r08-feedback/01_Fire_front.png) | [草的尺度与数字](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r08-feedback/03_Shamrock_scale.png) | 沿用读数和范围。改用蓝火自身的三张轮廓、白芯、Glow 和火星，略大于场景火。 |
| [后排只需静态图形](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r08-feedback/05_Fire_rear_markup.png) | 两类分别累计，按最近一次有效拾取换位 | 后排缩小、变淡，隐藏对应数字和效果。换位可反向。 |
| 希望收取后也有飘粒 | 森林幸运草的收取节奏、石廊的冷色 | 光跟到衣领再散开，墙边保留余光。待机火星和拾取光点各有用途。 |
| [落叶旁的十字架变形且挂环有底](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r08-feedback/06_FP02_cross_markup.png) | 原道具、落叶、英文两行与四秒时长 | FP02 用等比合成的 v3。获得卡、其他三页、银簪和挎包小图未改。 |

负责人认可[13 秒演示](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r08-feedback/preview_v1/Fire_HUD_R09.mp4)、[粒子四分之一速](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r08-feedback/preview_v1/Fire_particles_025x.mp4)与[森林整画](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r08-feedback/preview_v1/FP02_view.png)。预览用静止底画与模拟事件。交付的两段有声影片来自工作站。演示用的放大窗、进度条和中文说明不进游戏。里火目前只收集。充能、扣能和商店均未实施，Q 维持原逻辑。

## 2. 美术修改如何落实到游戏

森林的获得卡用独立道具，FP02 已把道具合在整张图里。先查 FirstIronPulseStory.asset 的 FP02 引用，才能找到要修的画。复用 [v2 分层母稿](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP02_U3_fallen_cross_composite_v2.psd)的林地底层和[原道具](../TechArtAsset/Scenes/S1b_ForestPath/props/F_prop_cross_src.png)。[预览脚本](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r08-feedback/preview_v1/review.cjs)记录挂环孔、绳端与叶缘遮罩。道具挂环中心从 (366, 278) 对到画布 (863, 1263)，等比 42.3%，逆时针 68°。孔内透出林地，叶沿遮绳，保留贴地阴影。

[无字 v3](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP02_U3_fallen_cross_composite_v3.png) 与预览候选、[输入清单](unity_drop/2026-12-19_S3_Corridor_Playtest_R09/transfer_manifest.json)及工程回执同哈希。原工程 Assets/_Project/Art/Storyboards/Iron_Pulse_Memory/ 下独立新 GUID `aec751dec66d4dfba9baee7d00422c15`。Single Sprite，4096 上限，100 PPU，不压缩、不开 mipmaps，读回 2912 × 1632。保留 v2 与 .meta。首播、挎包回看和跳过都测过。旧版文字、时长和遮挡问题分开核验。

## 3. 三个时刻不能合成一条记录

1. **记账**　S3FirePickup 确认点位未领后立即累计。五盏依次点亮的演出不发奖励。收取时只移动可见部分，触发器和微弱光留原地。角色移动中也追到衣领。
2. **换位**　ChapterHUD 和 FireCounterIcon 保留素材，跨场无需持有场景渲染器。64 单位槽、46 号单个读数、0.35 秒可逆弧线，过中点更换数字归属。后排位移 (−30, −27)，比例 0.65、不透明度 0.45。前排高度 97.18（0.86 × 100 × 1.13），蓝光范围 150。S3FloatingFire 共用三帧、95 毫秒交叉过渡、9° 摆动及四颗火星。后排只留完整静态轮廓和白芯。
3. **到达**　飞行约 0.25 秒，M_FX_SoftDotAdditive 一次发出 12 点，寿命 0.4 秒、速度 1–2、大小 0.06–0.12。S3CorridorLights、TombCorridorSequence 和 TombCorridorBuilder 保持一致。开包暂停冻结动画，切场卸载中止飞行，已入账的数量不回滚。

例一，石廊首拾 27.4868 秒入账，27.6620 秒读数转火，27.7580 秒记到散开。例二，42.4032 秒火 4，42.5024 秒草 11，相距 99.2 毫秒，短于约 175 毫秒的换位中点。界面来得及折返，火 4 未单独成为前排。看[领取表](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/References/S3_Corridor_Playtest_R09/Counts.csv)、[显示表](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/References/S3_Corridor_Playtest_R09/Display.csv)和[事件](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/References/S3_Corridor_Playtest_R09/CorridorEvents.txt)时要分别读数。事件行首为驱动时钟，复看用捕获相对秒数。

## 4. 写给下一位制作者的提示词经验

本轮沿用现有画和场景素材，没有新的 MJ 投递、模型参数、种子或选格。下列为需求写法示例，不能登记为 Discord 提交记录。此前石门的实际准备稿与证据见 [R08 制作记录](S3_CORRIDOR_DESIGN_R08_2026-12-18.md)。

> 森林回忆第二页只改落叶下的铁十字。用原道具等比旋转，让中央圆饰保持圆形，挂环内能看到林地。保留叶沿遮挡和两行英文的留白，同时交无字底图与带字示意。
>
> 幸运草只规定位置、数字和光晕范围。形状、颜色、摆动和火星取自石廊里火。前排跃动，后排只留静态轮廓。请分别展示首拾、连拾、反向和暂停恢复。

先说明每张参考管什么，再限定只改变的属性和验证镜头。已有透明道具能保住笔触时，优先修遮罩与变换。图标动作、数字归属和事件时序交给引擎，静态概念图无法证明换位或计数正确。[提示词索引](../MIDJOURNEY_PROJECT_LESSONS.md)

## 5. 交付与复查

工作站以 main 1ff5dc6 为起点，核过 14 份复制件和 9 份已有引用。Unity 6000.3.24f1 编译后执行模拟按键和界面点击。控制台错误 0 → 0、警告 3 → 4，新增为账号服务警告。1080p 测试含六株临时草，720p 含九株，使用预置进度。两片最长捕获间隔分别约 133 和 157 毫秒，音频做过起尾对齐。实体键鼠、独立包、最终美术与听感未验收。[实测原报](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/S3_Corridor_Playtest_R09.md)

设计端复算两层清单、两段完整解码与可见图标采样。交付时间与远端结果分别见 [03:52 实测](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/01_Delivery.md)、[03:54 工程 Git](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/02_Git.md)、[03:57 工程 LFS](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/03_LFS.md)。工程 main 7d0ba2f → 1f2f68c → 5b38480，七个对象由工作站独立回读，六个首推提交包含前轮在内的工程历史。此记录仅描述 Unity 仓。

七页图解的图 2 为设计试排，图 1、3–8 为实测整帧或局部。Word 中保留可编辑文字与表格，图 5 按同一窗口裁看三帧。Word 与 LibreOffice 均导出七页 A4，逐页核图、表格和页码，Word 标题、正文与表格确认微软雅黑。R08 图解作为旧版留档，当前火形与 FP02 按本篇查。
