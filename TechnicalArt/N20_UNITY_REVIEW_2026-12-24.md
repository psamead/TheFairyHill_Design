# 石门之后的实装与交付　｜　N18–N20

2026-12-24　[主线、台词与四册](../StoryDesign/N20_REVIEW_2026-12-24.md) · [主档](../STORY_BIBLE.md) · [N17 上一轮](N17_UNITY_REVIEW_2026-12-22.md) · [提示词复盘](../MJ_ref/Slideshow/Epilogue_v1/PROMPT_REVIEW_N20.md)

## 1. 从派单到工作站回传

每行对应一次执行。遇到界面报错时，先核对唯一执行单、输入清单、接单和交付记录。N19 的 8 项输入已由工作站核对，先前界面错误不构成重派理由。

| 轮次 | 原件与验证 |
|---|---|
| N18 | [执行单](../CommandForAgentToInitialRun/2026-12-22_Epilogue_N18_Unity.md) · [接单](../ForDesignScreenShot/2026-12-22_for-epilogue-n18/00_Received.md) · [报告](../ForDesignScreenShot/2026-12-22_for-epilogue-n18/Epilogue_N18.md) · [交付清单](../ForDesignScreenShot/2026-12-22_for-epilogue-n18/01_Delivery.md) |
| N19 | [执行单](../CommandForAgentToInitialRun/2026-12-23_Epilogue_N19_Unity.md) · [接单](../ForDesignScreenShot/2026-12-23_for-epilogue-n19/00_Received.md) · [报告](../ForDesignScreenShot/2026-12-23_for-epilogue-n19/Epilogue_N19.md) · [交付清单](../ForDesignScreenShot/2026-12-23_for-epilogue-n19/01_Delivery.md) |
| N20 | [执行单](../CommandForAgentToInitialRun/2026-12-23_Windows_Build_Playthrough_N20_Unity.md) · [接单](../ForDesignScreenShot/2026-12-23_for-windows-build-playthrough-n20/00_Received.md) · [报告](../ForDesignScreenShot/2026-12-23_for-windows-build-playthrough-n20/N20_Report.md) · [交付清单](../ForDesignScreenShot/2026-12-23_for-windows-build-playthrough-n20/01_Delivery.md) |

**本次复核**　按交付清单对照字节数和 SHA-256，N18 为 48/48，N19 为 69/69。N20 的 ZIP 和 MP4 已复核。下面的操作结果引自工作站报告，本次对照录像抽帧，没有另跑引擎。

## 2. 一次穿门，三种过渡

- N18 在 Ch2_S3_Epilogue 使用 OpeningSequenceData、开场字体、底衬和按键逻辑。五段占六页，伸手、铁光、收手都在同一页。12 张无字 PNG 和一条 OGG。实际穿门才隐藏角色与 HUD，暂停期间用独立计时，保留 Core 监听器。直接打开场景时才用预览相机。回菜单只触发一次。见 [N18 分辨率和输入测试](../ForDesignScreenShot/2026-12-22_for-epilogue-n18/References/Epilogue_N18/Feedback.md)。
- N19 的 [反馈图与目标](../ForDesignScreenShot/2026-12-23_for-epilogue-n19-feedback/README.md) 取代 N18 的 0.4 秒黑场。SectionTwoPages 在掌光结束后连文字与提示一起淡白 0.60 秒，满白关记忆层，0.70 秒回壁画。实际穿门时场景和旧音乐淡去 0.50 秒。两端以 #91926B 盖住加载，EpiloguePlayer 在同色下开播，0.65 秒显藤蔓。
- 片尾 0.90 秒同时退红花、字幕、提示和音乐。纯黑题卡 2.70 秒，Fondamento 在 1080p 为 73.5，在 720p 为 49。0.20–0.70 秒入，2.15–2.60 秒出。石阵 3.60 秒，两端各 0.65 秒淡化。无续章入口。不能把自动结束、点按、长按、跳过写成四种剧情结果。
- [N19 录像索引](../ForDesignScreenShot/2026-12-23_for-epilogue-n19/References/Epilogue_N19/Feedback.md) 中，前 5 秒为壁画回场，之后剪到上层。08.85–10.15 看门光，09.50 起乐。21.88–23.42 看缩手，27.96 听问名，42.51–45.22 看花退黑，45.22–47.93 看标题，47.93–51.56 看石阵。51.56 回菜单。对应 Carving、Manual、TitleEsc、StoneEsc、Restart 分项。通过脚本输入不等于初次玩家也会看懂。
- 声画复核按 [R06 音乐脚本](../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/audio/music.ps1) 和原始 44.1 kHz 采样时钟。不能拿 35.70 秒设计稿、51.2 秒 R07 审片、52.57 秒 N19 剪辑或全程录像的绝对秒数互相代入。

## 3. N20 独立包与单次通关

[Windows ZIP](../ForDesignScreenShot/2026-12-23_for-windows-build-playthrough-n20/Build/TheFairyHills_N20_Win64.zip) · [完整录像](../ForDesignScreenShot/2026-12-23_for-windows-build-playthrough-n20/Video/TheFairyHills_N20_Full_Playthrough.mp4) · [图文抽帧](references/N20_2026-12-24/README.md)

| 时间 | 核对点 |
|---|---|
| 00:02–02:02 | Start、村庄、三叶草、跳跃、森林。01:22 拾铁，01:30 G 查断绳，01:38、02:02 先回忆再清荆棘。 |
| 02:27–03:53 | 刻石、脚印和两份笔记。03:28 银簪，03:44 物件，03:53 回忆页。 |
| 04:04–04:31 | 拾花、草地记忆、触墙、白场返回。花和记忆各 1/1，石牌 0/3。 |
| 04:44–05:38 | E 刻痕、Q 显路。下 1、下 3、上 2 依次入包。05:33 用滚动条看银簪，05:38 核对 3/3 及可用 3。 |
| 05:46–06:00 | 按刻痕上 2、下 1、下 3 嵌入。可用数归零，左门开，穿门。 |
| 06:20–06:53 | 问名、红花、黑幕、06:41 石阵、06:44 回菜单。菜单可移动选项。退出在录制结束后。 |

**复现边界。** Unity 6000.3.24f1，StandaloneWindows64，Mono，build_4e2e0cbc4596。构建基于当时 947d1fd 加 N16–19 本地变更。报告记载 23 处跟踪变更和 2,021 个未跟踪文件，不能从提交号推算已发布。工作站解压比对 235 项后，从 EXE 以定时键鼠输入一镜通关，未跳关。1080p、30 fps、12,413 帧，声音比画面短 45 ms，尾差在菜单。仅测 Windows 10 / RTX 4090。

| 保留问题 | 复查办法 |
|---|---|
| 首次圣物页滚轮未见明显位移 | 先移入列表、滚轮，再拖动滚动条。记录焦点、分辨率和银簪能否到达。后者在录像出现不代表前者已修好。 |
| 0 错误、486 警告 | 区分 460 条 ConvGeneric、25 条 Sentis 与 1 条运行管线配置。另查启动 D3D12 队列查询、退出 ComputeBuffer 回收和 65,536 字节资源日志。不能推断普遍崩溃或已解决。 |
| 字体 | 依据[已确认的规则](LESSONS_SCENE_PIPELINE.md#tmp-动态字体与-git)结束旧缓存追查。保留现场，自动缓存差异单独核对，不全局忽略字体资产。 |

## 4. 文件摆放与可移动提交包

UnityProject 下只放工程。工作站构建、解压验证、录屏、日志在 TheFairyHill2D/Docs/References/N20_Windows/。回传包在设计端 ForDesignScreenShot 本轮目录。Submission 的两个工程和入口同级。用相对位置解析，浏览器目录导航与系统文件管理器定位分测。Windows 看 Explorer，macOS 看 Finder。网页打不开时保留相对路径手动定位。只在 Windows 运行此 EXE。

- 复制工作文件和真实 LFS 内容，不复制 .git、LFS 对象缓存及 Unity 可再生目录。保留 Assets、.meta、Packages、ProjectSettings、Docs、ArtSource 和未提交的实际工程文件。
- 相对于提交包根的三个目标为 ShareWorkFolder/ForDesignScreenShot/2026-12-23_for-windows-build-playthrough-n20/Build/TheFairyHills_N20_Win64/、同轮 Video/ 及 ShareWorkFolder/ForDesignPortfolio/Source/The_Fairy_Hills_InDesign_v2.1/。移动整包后重测三处，保留字体与 Links。这里只记录交付约定，未重发或验收外部副本。
- 设计仓、Unity 仓分开核对 Git 与 LFS。经授权再上传。提交包、回传报告和远端 Git 是不同证据。
