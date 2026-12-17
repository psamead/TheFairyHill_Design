# 妮芙的挎包与石廊光脉 · 设计和开发记录

**2026-12-18　R08 已回传，待负责人验收。**　R07 声音、光照与森林提示已认可，右端暂通过。下方为 12 月 17 日快照。　[制作记录与提示词](S3_CORRIDOR_DESIGN_R08_2026-12-18.md)　[录像与实测](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/README.md)　[当前任务](../STORYBOARD_RESUME.md) 下方保留各阶段记录。

2026-12-17　[十页图解 Word](石廊光脉与拾取回忆_设计开发复盘_R06-R07_2026-12-17.docx) · [同版 PDF](石廊光脉与拾取回忆_设计开发复盘_R06-R07_2026-12-17.pdf) · [接续入口](../STORYBOARD_RESUME.md) · [上一轮制作与原词](S3_CORRIDOR_DESIGN_R03_R05_2026-12-16.md)

**R07 已接入并完成工作站模拟输入复测，待负责人试玩。** 三片获认可的是设计节奏。工作站在 Unity 6000.3.24f1 原工程排入键盘状态与 UI 事件，录制 1080p 原速游戏声，另测 720p。设计端核对回传原件、抽帧与采样记录。工作站接单 379c3ae，拾取与提示 29a1064，石廊 de1baa0。工程和设计仓分开发行。

## 1　先让玩家发现石面，再让他们读提示

[R05 试玩反馈](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r05-feedback/README.md)要求保留环境微光，去掉无人时的圆圈。R06 用真实承重碰撞判断，森林两坑沿用幸运草 #CFF0A0，石廊两沟沿用冷蓝。空置只留 0.055 环境微光。落地或累计走过 0.42 单位留下固定接触点，双圈最多 1.16 秒。站定 0.45 秒后用 2.2 秒减至 24%，移动后 0.12 秒内恢复。离开收板，保留原碰撞。

[R06 标注](../ForDesignScreenShot/2026-12-17_for-s3-corridor-r06-feedback/06_corridor_hint.png)指出提示位置偏低。R07 只把 “You are standing on a stone from the Otherworld.” 金边框的锚点和轴心改成 (0.5, 0.5)，偏移归零，保留承重 0.12 秒的条件，暂停和剧情时隐藏。[四处落脚数据](../ForDesignScreenShot/2026-12-17_for-s3-corridor-playtest-r07/References/S3_Corridor_Playtest_R07/StoneChecks.csv)记录两个分辨率的中心 (960,540) 与 (640,360)。[森林宽坑](../ForDesignScreenShot/2026-12-17_for-s3-corridor-playtest-r07/References/S3_Corridor_Playtest_R07/Forest_rest1.jpg)还需确认幸运草透光是否妨碍读字。

## 2　物件入包与回忆解锁

| 场合 | 第一次 | Memories 回放 |
| --- | --- | --- |
| 铁十字 | 森林先收断绳遗物，第一回在荆棘墙按 Q 才有回忆 | FP01–04 四页，依次 4.5、4、4.2、4.2 秒，溶接 0.32 秒 |
| 银簪 | 先看 HM01 获得卡，随后上色、戴花 | 仅 HM02、HM03，3.4、4.6 秒，溶接 0.4 秒 |

R06 使用独立解锁标记，选中行与暂停状态在结束、Esc 后保留，松键后再关包。不得重复授予物品、解锁、过场、点火、结算或播获得音。R07 快跳与跨场景复测每项只有一行，新冒险重置。原始时长与路由见 [R06 原报](../ForDesignScreenShot/2026-12-17_for-s3-corridor-playtest-r06/S3_Corridor_Playtest_R06.md)，实际回放见石廊 R07 的 93.12–118.82 秒。

[残底圈注](../ForDesignScreenShot/2026-12-17_for-s3-corridor-r06-feedback/01_cross_clasp.png) → [深浅底复核](../ForDesignScreenShot/2026-12-17_for-s3-corridor-playtest-r07/References/S3_Corridor_Playtest_R07/ClaspComparison.jpg)。展示卡 BrokenCordImage 以网格避开挂环内孔，保留 731 × 1230 纹理。挎包 SatchelPages 单独遮罩 128 × 128 图标。仅把洞涂黑会在浅底暴露。原画和早期方案保留。

[原音](../TechArtAsset/Audio/SFX/SFX_cross_pickup.ogg) → [获认可的 WAV](../ForDesignScreenShot/2026-12-17_for-s3-corridor-r06-feedback/preview_v1/Pickup_front_v1.wav) → [工程 OGG](unity_drop/2026-12-17_S3_Corridor_Playtest_R07/Audio/SFX_pickup_front_R07.ogg)。从 0.395 秒起淡出，到 0.490 秒结束，避开约 0.50 秒起的上行旋律。R06 石廊拾簪段与背景音乐高度相关，负责人明确要求新增森林同款独立声。R07 两处音量均为 0.70，森林保留音乐半秒降至一半，石廊配乐继续。两片各匹配到一处，快跳复测见 [SkipMix](../ForDesignScreenShot/2026-12-17_for-s3-corridor-playtest-r07/References/S3_Corridor_Playtest_R07/SkipMix.txt)。混音匹配不能拆分同时叠放的音源，仍需试听。

## 3　石门后的光，分清谁先回应

| 画面 | 设计主片秒数 | R07 石廊录像与实现 |
| --- | --- | --- |
| 封门、纯黑、蓝点 | 0–4.04 | 25.07–29.86 封门和字幕同退。30.18 起一点蓝，30.69 仍无人像 |
| 01b 与白闪 | 4.04–7.60 | 30.96–32.29 人物淡入，32.43 起旋转。交点 (944,532)，只在特写结尾闪白 |
| 实景扫光 | 7.60–10.25 | 34.89 起转到胸口 (288,399) 附近。36.89 半径约 1804 px，超最远角 1769 px。环外黑，环内暗廊 |
| 插画与返场 | 10.25–14.82 | 37.87–42.64 用黑幕隔开 U4 和游戏人物。先看画中火，再回无火暗廊 |
| 五处里火 | 14.90–16.53 | 43.32 首处采到正值，44.86 第五处全亮。横坐标 4.7、12.6、19、28.6、35.5。固定机位仅见前三处 |
| 阳光恢复 | 16.78–23.40 | 45.11 首次测得非零，55.05 走远，57.21 折返。观察入射光束和入口补光 |

[同拍对照](../ForDesignScreenShot/2026-12-17_for-s3-corridor-r06-feedback/preview_v1/R07_flare_comparison.mp4)左为森林实录，右为石廊模拟。实装的 S3ChestSweep 沿用森林的两拍 0.96 秒，星芒半长占画高 0.22 和 0.32，角速度 2.3 rad/s，线宽系数 0.032、柔光 0.095。环从 0.68 至 2.06 秒扩大，按宽高比算最远角并留 0.14 画高余量。只换冷蓝与显影方式，森林着色器不动。

五火间隔 0.32 秒，单处升亮 0.35 秒，共 1.63 秒。再等 0.25 秒才允许阳光用 2.28 秒渐入。3.75 秒一呼吸，近处包络从旧版 0.24 调至 0.052–0.086，三束光同步，入口灯乘 0.72，保留 6.5 单位衰减。[采样](../ForDesignScreenShot/2026-12-17_for-s3-corridor-playtest-r07/References/S3_Corridor_Playtest_R07/Sunlight.csv)在 6.72 单位全灭，折返恢复。试片的混合权重不作为灯光数值。跳过时直接收至五火亮稳，避免重复点火。

## 4　最右端要允许折返

[原反馈](../ForDesignScreenShot/2026-12-17_for-s3-corridor-r06-feedback/10_end_edge.png)是偶发坠落。工作站基线未复现，最远到 38.39532，地面止于 38.4。场景与生成器同步增加 0.5 × 14 的边界，中心 (38.57, 3)，与地面重合 0.08。保留持簪、落地、x ≥ 37.6 的结尾条件，角色跳跃、全局重力、两沟不改。

[Boundary.csv](../ForDesignScreenShot/2026-12-17_for-s3-corridor-playtest-r07/References/S3_Corridor_Playtest_R07/Boundary.csv)记录未持簪走跳最远 38.12004，结尾 0 次。持簪步行与两轮跳跃落地各结算 1 次，空中转向可返回。仍需负责人试听、检查人物贴屏与手感。没有全程人工通关、手柄、其他画幅、独立包或多帧率压力测试。

## 5　提示词经验与制作分工

本轮无新 Midjourney 提交。原文、版本、参数、图号、参考职责与证据强度沿用[上一轮第 7 节](S3_CORRIDOR_DESIGN_R03_R05_2026-12-16.md)。准备稿仍按准备稿引用。保留[封门与冷光原件](../MJ_ref/Slideshow/S3_Corridor_v1/README.md)及[拾簪源图与合成](../MJ_ref/Slideshow/S3_Hairpin_Memory_v1/README.md)。

- 近景先锁相机正视，再限定吊坠的轻微倾角。检查十字交点与两侧轮廓。蓝点先于人物、光环扫过后才看见暗廊这类时序，交给分层和材质。单幅静图无法证明先后。
- U4 选图看远处是否仍能走下去。叙事插画可以画出向远处延伸的火，实景底图留出独立灯位。验收分别看无人暗廊、画中火、实景火与入口阳光。
- 双人回忆先核对谁执笔、谁看、谁戴花，保留短花瓣和既有角色身份。局部挂环穿帮优先核实遮罩和不同缩放下的采样。不要为清一个孔重抽整个人物。

## 6　原件与接手顺序

[上一轮录像](../ForDesignScreenShot/2026-12-17_for-s3-corridor-playtest-r06/README.md) → [七项意见及 16 份原图](../ForDesignScreenShot/2026-12-17_for-s3-corridor-r06-feedback/README.md) → [三段设计片、试听和脚本](../ForDesignScreenShot/2026-12-17_for-s3-corridor-r06-feedback/preview_v1/README.md) → [输入表](unity_drop/2026-12-17_S3_Corridor_Playtest_R07/transfer_manifest.json) → [执行单](../CommandForAgentToInitialRun/2026-12-17_S3_Corridor_Playtest_R07_Unity.md) → [工作站回传与录像导读](../ForDesignScreenShot/2026-12-17_for-s3-corridor-playtest-r07/README.md)。

人读版图 1、10、11 来自 R06，图 2–9 来自三段预览及对照定格，图 12 是负责人反馈，图 13–16 为工作站 R07 输出。两套导出均为 A4 十页。初版并排图跨软件换行，改用定宽双栏后在 Word 15 与 LibreOffice 重新导出并逐页核对，Word 标题与正文中文字体均为微软雅黑。交付 PDF 取自 Word。工作站留有原件。复盘不改原图、录音或工作站脚本。
