# 2026-12-19　《妖精丘陵》森林与石廊 R09 · 里火视觉与 FP02 断绳

**历史单。** 后续试玩反馈统一见 [R10](2026-12-19_S3_Corridor_Playtest_R10_Unity.md)。本单已结束，发布授权不沿用。

**已执行并完成三次回传，勿重发。** [原工程证据](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/README.md) · [Git](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/02_Git.md) · [LFS](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/03_LFS.md)。工作站 main 5b38480。以下保留发单时的任务与一次性授权。

**原单正文** TheFairyHill2D 工作站 Codex 收到本文件名后，在原工程实施、验证并回传，再完成该 Unity 工程的 Git 和 LFS 推送。若本轮已登记则续做，不重复启动。[R08 已执行](2026-12-18_S3_Corridor_Playtest_R08_Unity.md)，本轮只修里火视觉、收取反馈及森林 FP02。负责人确认的是设计样片，Unity 画面仍待实测和验收。

[六张反馈与样片](../ForDesignScreenShot/2026-12-19_for-s3-corridor-r08-feedback/README.md) · [复制清单](../TechnicalArt/unity_drop/2026-12-19_S3_Corridor_Playtest_R09/README.md)。这些链接供追溯。除下方回传地址外，以下操作均在工作站本地，不从设计机运行。

## 工作站接单范围

TheFairyHill2D 本地原工程，R08 回报基线 main 1ff5dc6。按实际 HEAD、AGENTS.md、Docs/AI/ART_ASSET_TRANSFER.md 和 Docs/S3_Corridor_Playtest_R08.md 核对。登记接单时间、分支、现场改动、Editor 未保存场景、Console 基线至 Docs/S3_Corridor_Playtest_R09.md，回传 00_Received.md，其中注明已读本单末节「R09 发布授权」及三次回传顺序。保护其他人的修改。输入已预置于 P = Docs/References/S3_Corridor_R09_Input/。按 P/README.md 核验 transfer_manifest.json 的 14 份复制件和 9 份已有基线，先看 P/Review/01–05、Feedback 和 P/Rules。只将选定无字图复制进 Assets。证据、字幕样张、放大窗和预览脚本不得进游戏。沿用本地素材与 GUID，不在运行时读取共享盘。

可改 Assets/_Project/Scripts/Gameplay 中的计数器、火焰表现和收取效果，必要时同步 Assets/Editor/Chapter1/TombCorridorBuilder.cs、相关场景配置，以及下述 FP02 新图和故事引用。先核对场景手调值，保护未保存状态。不改无关输入、音效、剧情、石门、发簪或关卡布局。发布仅按本单末节新增授权执行。

## 石廊拾取与双资源计数器

以 Ch2_S3_TombCorridor 为实测地点，对照 Ch1_S1b_ForestPath。P/Review/01 是 13 秒设计模拟，左侧为实际比例，右上是放大镜。看首拾、连拾、草翻回前面和火再翻回来。02 是四分之一速的细节参考，游戏按原速实施。后续拾取为换位示意，不要让远处的火自行飞来。

1. 在 Assets/_Project/Scripts/Gameplay 查 TombCorridorSequence.cs 的 SetWisp 目前仅传 shapes[0]，ChapterHUD.cs 用 shamrockHalo 改色。改为让前排里火取用场景三张 Wisp、白芯和 Glow，复用 S3FloatingFire 与现有火星的交替、摆动、呼吸和上飘方式。核对 TombCorridorBuilder.cs 中已有配置。跨场保留必要的素材引用，避免场景卸载后 HUD 悬空。不要直接对整团火套幸运草光晕。
2. 沿用森林计数器的锚点、数字样式、64 单位图标布局、150 单位光晕范围。按可见火形等比对齐，前排比场景火略大，预览约 1.13 倍。后排左 30、下 27、65% 大小、45% 不透明度，显示静态完整图形，无独立光晕、跳动、上飘粒子或数字。原 0.35 秒翻转，两类只显示前排一个数。连收同类不来回翻，快速反向、暂停和恢复时无残光、重影或数字错位。
3. 拾取成功时参照 ShamrockLight.FlyToPlayer 和 Chapter1SceneBuilder.ConfigureShamrockBurst。试用 0.25 秒吸向胸前，12 粒、寿命 0.4 秒、速度 1–2、大小 0.06–0.12，改用里火蓝白光点。与待机火星区分，同点只反馈一次。保留五盏逐次点亮、开场结束后才能领取、单局稳定点位去重、两类独立计数。只收集，暂不做充能、消耗、商店或改 Q。

## 森林 FP02

只调整 Ch1_S1b_IronPulseMemory 中 Resources/FirstIronPulseStory.asset 的 FP02。现有画面已烘入旧十字架，改获得卡无法修复。把 P/Art/FP02_U3_fallen_cross_composite_v3.png（2912 × 1632，已确认整画的无字版）复制到 Assets/_Project/Art/Storyboards/Iron_Pulse_Memory/，新建独立 Sprite 引用，核对 v2 的导入参数、画质和边缘。对照 P/Review/03 整画和 04 细节，只接该页，保留旧图和 .meta。等比适配，不加第二层十字架，不再压扁。核圆饰、绳端、挂环透底和叶缘，保留原英文两行、4 秒时长、字幕布局、跳过与回看。FP01、FP03、FP04、获得卡、挎包、银簪及其他演出不调整。

## 原工程验证与交付

在原 Editor 编译和 Play Mode 验证，不全量重建、不跑已暂停的自动测试套件，不出包。1920 × 1080 原速带游戏声分别录森林 FP02 与石廊拾取。兼查 1280 × 720、两位数、草 5 → 火 1 → 火 2 → 草 6 → 火 3、重复碰撞、快速反转、暂停、回访、跳过及回放。临时模拟需标注并还原，不增加正式关卡道具。在 Docs/S3_Corridor_Playtest_R09.md 区分人工键鼠与模拟输入，记录起止时间、分支和提交、编译情况、双计数、素材路径、参数、输入方式、Console 增量、录像时间、未验证项和本地 Git 状态。完成验证和首次交付后执行下方发布步骤。原图不删除，在用图留原位，确认弃用才按规则存 deprecated，记录原路径、替代、原因和 SHA-256。

工作站保留 Docs/S3_Corridor_Playtest_R09.md 和 Docs/References/S3_Corridor_Playtest_R09/ 下的两段录像、换位关键帧、挂环近景、计数记录与哈希。同步 Docs/AI/UnityProjectContext.md 与 Docs/CH1_UNITY_PROGRESS.md。仅在本轮指定设计端回传目录写入接单和交付文件，不操作设计仓 Git。报告原名和 References 相对目录回传到下方专用目录，核验文件大小和 SHA-256 后写 01_Delivery.md，标明 Unity 交付完成及尚未验证的项目。若断连，保留本地证据待补传。

`\\Haoxi-SurfaceP\Users\Administrator\Documents\MyFlie\AsArtPortfolioTeaching\Animation_yichun\ShareWorkFolder\ForDesignScreenShot\2026-12-19_for-s3-corridor-playtest-r09`

## R09 发布授权 · 2026-12-19 负责人补充

本条取代本单早期版本中暂停推送的要求。仅授权工作站 Codex 在本地 TheFairyHill2D 工程完成 R09 后按以下顺序执行，包含正常快进所需的 R08 在内的工程历史。无需再次询问。设计仓、其他工程和无关改动均不在范围内。不得在制作、验证或录制期间预传、后台重试或并行上传。

1. **Unity 完成并回传。** 编译、Play Mode、录像、报告和本机交付物核验完成，先按上节回传报告、实录和 01_Delivery.md。若有阻断交付的问题，先修复复测，无法解决则回报阻塞，不能发布半成品。首次交付后无需等人工回复。
2. **工程 Git 推送。** 在工作站本地核对 main、origin（psamead/TheFairyHill2D）、实际远端 main、待推提交范围和工作区。核实凭据、Git 对象库、LFS 存储、端点和网络不依赖设计机。检查待推历史中的指针与所需本地实体，按具体路径提交实现、必要资源、配置和报告，保护无关改动及暂存区。只做快进推送 git push origin HEAD:refs/heads/main，保留标准 LFS pre-push 钩子。本次授权包括钩子为已提交指针必需的对象传输，避免缺失资源。核实远端 main 与预期提交一致。立即在工作站 Docs/References/S3_Corridor_Playtest_R09/02_Git.md 记录提交范围、钩子上传情况、远端核对和剩余项，在线即回传到上述目录根。
3. **随后完成 LFS 归档。** 普通 Git 推送核验成功后，按工程现有规则检查本轮运行媒体和正式实录的路径、容量、属性与对象，单独提交尚需归档的媒体及关联指针。按需执行 git lfs push origin main，再正常推送关联提交。核对最终远端 main、LFS 对象远端可读性及待传差额。若已齐全，记录无需补传。写本机同目录 03_LFS.md，列对象数量、验证结果、最终提交及任何剩余项，再单独回传到同一回传根。向负责人反馈三阶段实际结果。

每次回传独立限时检查设计机，在线就复制并核对哈希，同名同内容跳过，异版加时间后缀。失联时保留工作站完整文件及缺传清单，继续已授权的工作站本地发布，不等待设计机恢复。仅回传不可达不视为工程推送失败。若 Git 本身受阻，不进入后续 LFS 归档，分别记录失败及未执行状态。遇到网络、权限、配额、对象缺失或远端分叉等问题，保留提交、对象及已传进度，记录具体原因和可续传范围，不泄露凭据。不得强推、改写历史、绕过钩子、全库批量上传、提交临时日志或上游输入包。推送后不删图、不清理本地 LFS 实体。
