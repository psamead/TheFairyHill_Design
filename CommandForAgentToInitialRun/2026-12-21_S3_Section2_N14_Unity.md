# 2026-12-21　石廊第二节《花落石廊》N14 · Unity 首次接入与试玩

项目与读者　TheFairyHill2D 工作站 Codex、负责人和后续接手者。
状态　负责人已确认 R04 · N14 HTML 版本并授权工作站执行至实测、录像和回报。Unity 待实施、待负责人试玩。本单是第二节唯一入口，第一节 R11 已确认，勿重跑旧单。
目标　在原工程从第一节自然进入第二节，走完下层、跳跃折返、集齐物品、嵌字开门，到达 The Vine Hall 入口。保留原工程现有操作、画风、声音与背包联动。
基线　派发时 main 5b38480470145cf6faf2d158a92d37a8b1111b4a，含本机 R10、R11 未提交成果，以开工现场为准。设计端只预置 Docs 输入与登记，不曾修改 Assets。先读原工程 AGENTS.md、Docs/AI/UnityProjectContext.md、Docs/AI/ART_ASSET_TRANSFER.md 和 Docs/S3_Corridor_Playtest_R11.md。保护现有工作区、暂存区、手调场景、用户原件和其他人的修改。禁止为对齐基线回退或整场覆盖。无提交、推送、Git LFS 或上传授权。
接单　收到文件名即执行。先查本机 Docs/S3_Section2_N14.md 和 D/00_Received.md、01_Delivery.md，已登记则续做，已交付则停止重复执行。核验输入，登记时间、HEAD、改动、未保存场景、Editor、Game View、Console 起点和基线差异，先写本机报告与 D/00_Received.md。回传中断时本机留存，继续独立工作，列缺传清单。
范围　仅改第二节、第一节出口衔接和必要的场景、局部生成器、关卡状态、背包与演出支持、资源和测试。保留 R11 字幕、地面银簪、回忆焦点、原拾取队列与既有剧情。不得改变森林 Q、第一节开场及其他关卡的公共参数。里火仍只收集。到门厅入口为止。

## 输入与对照

P = Docs/References/S3_Section2_N14_Input/，已预置在工作站。按 P/README.md 和 transfer_manifest.json 核对输入及现场。设计端对应 TechnicalArt/unity_drop/2026-12-21_S3_Section2_N14/。文件夹 Source 保留设计仓相对路径。勿整包导入 Assets，复用工程内已有的 v8、字体、背包、01b、音频。只将需要的运行素材复制到相应目录并保留来源、版本和 GUID 记录。无须从 GitHub 取图。

S = P/Source/TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/。用 S/wall_u2_r04.html 试走全程。另两页 wall_u2_r04_n14.html 和 wall_u2_r04_pickup_n14.html 分别直达触墙和拾取，预设仅用于检查。定位按钮、调试统计、切换对照、看净图均不进入游戏。S/R04 下的 route.js、gate.js、stage.js、study.js、scenes.js、art.js、sweep.js、satchel.js、play.js 和录像给出精确布局与时序。N14 优先于旧说明、对照图及历史蓝本。运行时使用 Unity 实时交互与 Shader，不能用网页或影片代替。

## 1　把第一节接到可走的上下两层

- 现有 Assets/Scenes/Ch2_S3_TombCorridor.unity、Assets/Editor/Chapter1/TombCorridorBuilder.cs 和 TombCorridorSequence 中 taken、grounded、x >= exit 满足后，接第二节，移走该处原 EndPreview 结束页。保留银簪门槛和原第一节镜头、音效、背包、计数、状态。处理旧右边界、镜头及重建支持，避免重复触发或重播第一节。可以使用独立分段场景或同场分区，记录选择与坐标映射。
- 局部单位 u，宽 38.4，视宽 19.2。下层向右，从 x 1.55 起，右止 37.6。地面折点 (0,−0.65)、(4,−0.65)、(8,0)、(14,0)、(21,0)、(24,0)、(27,0.58)、(33,0.58)、(38.4,0.58)。下层地板按 stage.js 的 cuts、strip、bakeDeck 贴合脚底。U2_v1/S3_section2_A_wall_r01_U2_repair_v1.png 作为修补墙面，fixed.webp 为预览。L2 U1 作远层，L3 U4 作地面。按 HI_v1 的 01–07 与 components 及 art.js 还原上层、藤蔓与近景，检查接缝和遮挡。青火为环境。
- 保留原有跑、慢走、空格、E、G、Q，及工程角色 v8。跑速 5.6、起跳 12、上升重力 30、下降 45 按原控制器核对。镜头跟随层高，落下仍可重跳和补拿，进度保留。

## 2　落花与石墙记忆

1. x 6.25 地面显示 R04/S3_2_L_short_petal_v1.png。接近见 “A flower… down here?”，同层站稳距离小于 1.38 时 E 拾取。用金框、虚化压暗现场、大图与 “Could this be yours, Oisín?”。再进入 R04/Eyes/OP01_meadow_eye_v1.png 花海回忆，字幕 “You wore a whole crown of them.”。保持妮芙 v3 浅灰褐眼色，不提前揭示花的身份。物品只计一次。
2. x 19.5 距离不超过 1.4，站稳按 E 触墙。HI_v1/S3_2_06_Ink_v1.png 按 scenes.js 的 drawCarvedFriends 蒙版、补线、十字和三旋纹呈现，原图的手部须按预览修正。两人掌心相对、留空，不握手、不转头。1.1 秒推近，1.45 秒开始光效。
3. 石刻转场见 R04/N14/N14_wall_pulse.mp4。按 R04/sweep.js 合成独立局部材质，参照 Assets/_Project/Shaders/S3ChestSweep.shader 的星芒蓝环与 ChestMemoryTransition.shader 的失焦和白场。光心锁石刻十字交点，1600×900 画面左上原点为 (800,321.96)。保留环外石墙，避免开场黑幕。0.96 秒双拍，尺寸系数 0.22、0.32，旋转 2.3 rad/s，横向衰减 0.032，光芯 0.095。蓝环 0.68–2.06 秒，宽 0.011 → 0.13，半径 (reach+0.14) × travel^1.36，2.06–2.42 秒退光。现场取帧一次，按原森林 Shader 角步进 2.39996 的 24 点圆盘，0.16 秒起用 2.86 秒达到屏高 × 9 / 360，2.06 秒起 0.96 秒扩白，波前拖影系数 0.24。只虚化底图，星芒蓝环和提示清晰。归还取帧、输入、时间和渲染状态，跳过也要清理。
4. 接 N13 白底居中先祖，使用 R04/N12/S3_2_N12_cross_wash_v1.png，见 R04/N13/legend.jpg 和 N13_palm_pulse.mp4。十字交点置中轴，1600×900 底图左上 (164.625,36)，尺寸 1288×828。外部留白，无常驻光晕。此页沿用 01b 星芒、断弧与蓝环，按 scenes.js 的 palmSlide、palmPulse 时序。1920×1080 上下两句 “Two friends stood here” 和 “long before us.” 基线 y 294、578，Fondamento 36，#655642 配 #F5CF80 细金边，右下提示沿 R11 浅底设置。返场 “Who were they?”。支持按键推进、Esc 跳过，消除跨页按键穿透。首次触墙计一份 Ancient Memory Fragment，跳过仍获得，重看不重复记分。可先经过再折返。

## 3　图腾、浮石和三张拾取介绍

- R04/J_study.png 图腾位于 x 32.91。下层站稳 x 在 [30,33.28) 按 E 检查，金闪并拉开镜头，四板同时显现一次约 2.45 秒后退去。此时无碰撞、无石字，不接受提前 Q。退去后才提示 Q，按下点亮胸前微蓝十字，照向前方。本节维持照明，不消耗里火，不串到森林。
- 上行向左。四块浮石按 [左,右,高度] 分别为 [28.45,31.95,2.10]、[22.45,26.65,3.65]、[16.45,20.65,5.20]、[10.45,14.65,6.75]，上层固定走道 [0,8.65,8.30]。参照 gate.js nearest、active 与 route.js 逐步碰撞。站板时只显脚下浮板。腾空取最近可达板，水平距板边 ≤1.57，高差在 [−2.55,1.79]，按水平距离 + 0.28 × 绝对高差选择。从地面起跳不穿底显出高层。显示与单向落脚同步，离开即隐，不能踩到看不见的板。
- 亮灯后，一道向下 k1 在地面 x 34.5，三道向下 k3 在第二板 x 24.5，两道向上 k2 在第三板 x 18.55。浮板上的石字随对应板显隐并悬浮。按 R04/K_study.png 与 scenes.js initIcons 裁切描金刻痕。站稳在对应层、水平距离 ≤0.84 自动拾取，<1.16 亦可按 E 提前拾取。不能跳过时隔层获取。
- 每块都即时进背包并暂停出落花同款金色双框介绍，参考 N14/tile1.jpg、tile3.jpg、tile2.jpg。标题 “Ogham Stone”，k1 “One cut below the line.”，k2 “Two cuts above the line.”，k3 “Three cuts below the line.”。使用各自图案，E 或 Esc 关闭，避免移动和跳跃误关。恢复到原落脚点。G 打开 Ogham Stones，按取得次序显示，点选或键盘回看，返回原背包。暂停时保留位置、页码与计数。接入现有 GameState、ChapterHUD、AcquisitionCard、RelicSatchel、SatchelPages，避免重复弹窗，保留 R10 队列和 R11 焦点规则。

## 4　门与实测交付

上层门 x 3.3，x < 5.8 按 E 翻页。必须收齐落花 1、触墙记忆 1、石字 3，缺件提示并允许折返补拿，不能提前嵌字。左右翻页、E 嵌入、Esc 返回，顺序 k2 → k1 → k3。错选不消耗，已嵌入的保留记录并扣除可用数，关页再开不丢进度。齐全且三块放对，升门后左行到 x ≤2.25，显示 “The Vine Hall”，E 可折返。此处为本轮终点。

1. 原工程编译、核对 Console 增量。对新增判定和状态写针对性测试，运行已有相关测试。原 Editor Play Mode 用实际或模拟操作跑通第一节银簪出口到第二节开门。覆盖先漏花或触墙、补拿、跳过与重看、提前 Q、近板切换、掉落重跳、自动与 E 拾取、三张介绍、背包回看、错选、放置中断续接、通关及重进。验证原森林、第一节和旧背包无回归。
2. 1920×1080 原速带声录像，1280×720 复核关键画面与文字。保留关键截图、录像时间点、测试结果、工作区改动与负责人待验项目。完整成功路线不能靠传送代替。局部检查若用调试定位请注明。恢复现场与 Game View。
3. 本机写 Docs/S3_Section2_N14.md、Docs/References/S3_Section2_N14/，更新 Docs/AI/UnityProjectContext.md 与 Docs/CH1_UNITY_PROGRESS.md。原报告和相对 References 目录回传 D，核对大小和 SHA-256 后最后写 D/01_Delivery.md。仅在 D 写本轮回报，同内容跳过，异版留存。明确区分已实施、已实测和负责人待验收。如遇阻塞先回报具体原因、已做和剩余项。

D = `\\Haoxi-SurfaceP\Users\Administrator\Documents\MyFlie\AsArtPortfolioTeaching\Animation_yichun\ShareWorkFolder\ForDesignScreenShot\2026-12-21_for-s3-section2-n14`

