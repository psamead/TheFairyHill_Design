# 2026-12-22　石廊第二节《花落石廊》N15 · 原工程返修与交付

项目与读者　TheFairyHill2D 工作站 Codex、负责人、后续接手者。
状态　负责人已认可 R10 HTML 及其沿用的画稿，要求 Unity 实施、原工程实测、回传报告及反馈，随后推送 Unity 仓 Git 和 LFS。设计端仅预置输入及登记，无 Assets 改动。此次以本单替代 [N14](2026-12-21_S3_Section2_N14_Unity.md) 中冲突的玩法、美术和发布约定。保留 N14 其余成果，不重做旧单。
目标　从第一节银簪出口自然进入第二节，按确认版完成落花、触墙、石刻、回程、开门。试玩终点为穿过左门，留好一次性的尾声衔接事件。五段互动尾声交设计端另做。本轮不做新关卡、切视野系统或名字选择。

## 接单与文件

读取原工程 AGENTS.md、Docs/AI/UnityProjectContext.md、Docs/AI/ART_ASSET_TRANSFER.md、Docs/S3_Section2_N14.md。查本机 Docs/S3_Section2_N15.md 和下方 D 中的回执。已接则续做，已交付只核查未完成的发布，已发布勿重复。派单时 main 5b38480470145cf6faf2d158a92d37a8b1111b4a。先核实实际 Git、暂存区、未保存场景、Editor、Game View、Console 起点和未提交的 R10、R11、N14。保留他人更改、手调数值、原件及 .meta，禁止重置、整场覆盖、清理和改写历史。

P = Docs/References/S3_Section2_N15_Input/。核对 README.md 和 transfer_manifest.json（85 项输入、25 项基线）。差异先记录并保护现场。登记本机报告并在 D 写 00_Received.md，列时间、HEAD、现场及校验结果。若共享暂不可用，先在本机留存并继续可独立完成的工作。
S = P/Source/TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/。先看 S/wall_u2_r10.html 与 S/R10/index.html。R10 下的脚本、R05/effects.js、R05/sweep.js 为本轮参数依据，旧单和对照画面不覆盖本单。设计仓对应 TechnicalArt/unity_drop/2026-12-22_S3_Section2_N15/。勿整包导入，优先复用工程素材，新增只复制必要运行文件，记录来源、GUID、路径、尺寸、导入设置。网页、调试跳转和旧版参考不进运行时。

允许修改原工程 Ch2_S3_TombCorridor 的 SectionTwo、SectionTwoWorld、SectionTwoPages、SectionTwoProgress、必要的局部特效、数据、UI、音频引用、Builder、检查和交付文档。另允许替换下列指定五幅故事画的运行图或引用。保留旧版本及引用关系。不要扩大到其他剧情、全局相机、物理、森林 Q 或第一节其他参数。无临时副本工程。

## 按体验顺序制作

1. 妮芙灰白眼。S/R05/Eyes/ 下 OP01_meadow、OP03_chase、FP01_cross、HM02_paint、HM03_wear 各取 *_eye_v2.png，分别对应序章两镜、铁十字回忆、画簪和戴簪。保留原图构图、奥伊芯和字幕位置，首看和回看一致。
2. x 为第二节局部坐标，原点世界 X=64。四处蓝色里火 x=3.55、12.4、15.25、26.8 各有独立拾取 ID，靠近飞入胸口，约 0.25 秒。按实际存量各加一，不硬设五点，不重复、不作门锁条件。沿用 S3FirePickup。x=6.25 地面与大图用 S/R05/Flower_v2.png 清边旧花，发簪金星参数沿用第一节。按 E 拾花。正文 “Could this be yours, Oisín?”，任意键进 S/R05/Meadow_v2.png 配 “You wore a whole crown of them.”，保留花环、心形扣。MJ U3 只供对照。
3. 花和三张石字共用森林断绳铁十字页。模糊压暗当下场景、金色双框。1920×1080 下正文居中 y −378，44 号，#EFE3C2。下方居中 y −498，23 号 “ANY KEY - NEXT · ESC - SKIP”。三块同层站稳距离 <1.16 自动入袋并立即出卡，无额外 E。标题 “Ogham Stone - ” 后同一行接 40 号 #DEBD79，k1 “One cut below the line.”，k2 “Two cuts above the line.”，k3 “Three cuts below the line.”。阻止按住方向键或触发键穿透，下次新按键继续，Esc 退出。G 回看后返回原背包及焦点。
4. 实测壁画前平地跑动卡顿。局部 x=9.6–28.8 是重点排查段。对比段内外左右匀速及帧耗、镜头增量、角色屏幕位置、GC，记录复现与否。P/Source/TechnicalArt/S3_SectionTwo_R05/CameraX_AB.patch 只作单变量试验参考，检查 LateUpdate 物理位置与渲染插值，不盲打补丁，不改全局物理。复查坡面、触墙、总览、落地。
5. 触墙保留 N14 墙上双拍。进入先祖页先纯白 0.4 秒，蓝点在十字交点，星芒和蓝环出现时才从白场显图及上下两句（0.64–1.80 秒）。沿用 N12 底图和 N13 居中位置，光效 3.10 秒退净，静留整 1 秒，4.10–4.82 秒淡回现场。右下补浅底 “ANY KEY - NEXT · ESC - SKIP”，任意键可提前淡回、Esc 跳过，不另停 Who were they?。首次记忆入账一次，重看不重复。
6. 右端站稳 x∈[30,33.28) 按一次 E。沿用墓口三旋纹正背和左右斜背，按石刻交点 x≈32.838 相对站位，±0.25u 内正背，外侧朝向刻痕。S/R10/gold.js 的 inspectionPose 依脚底对齐，重叠才渐隐至最低 46% 不透明度。仅视觉让位 ≤0.24u，玩家根坐标、碰撞不挪。胸前与刻痕光效独立于人物透明度。结束和跳过还原侧身及输入。
7. 默认串联场内和两镜。场内 0–1.95 秒胸前金光，0.58 秒送光，1.20 秒石刻确认。接 S/R08/J1_charge_v1.png 绿发带原版 3.6 秒，再接 J2_pulse_v1.png 原背影 4.4 秒。英文分别为 “My cross lit the carving.” 和 “Four stones lit a path through the air.”。Fondamento 正文 45、右下提示 20，1600×900 预览基线 (805,787)、(503,787)，提示 (1553,866) 右对齐。J1 手中十字 (617,553) 至 (1286,352)，J2 星光和脉冲同心 (1371,635)。不画光河或第二条横光。任意键逐镜推进，Esc 整段跳到可 Q。第二镜后场内按 R10 的 elapsed 2.50 秒接回至 6 秒，脉冲散开，四块金边浮石同时显形且无碰撞，收镜后才可 Q。正常与跳过均保持刻痕为金色。
8. Q 后胸前用 IronCross_BrokenCord 金光，浮板只显最近可落脚一块，沿用 N14 路线、单向碰撞和第一节 S3RippleStone 双波，按透明轮廓金边。保留石字位置和 1、3、2 取得路线。下方进度行用现有金框，临时提示、剧情或背包出现时让位，结束再显示，Available 为已获减已嵌。保持落花、记忆、石字齐全才可开门。
9. 上层石门用 P/Source/MJ_ref/Scenes/S3_TombCorridor_v1/Section2_R01/S3_section2_D_slab_r05_U2_download_v1.png，按 prepareSlab 轮廓导出透明门扇，不留矩形底。嵌字 2→1→3 后，门扇连同三枚石字从两柱及左柱藤蔓前水平左移 281/1600 画面宽，固定 Y，约 1.16 秒，停在左柱外完整可见。核对移动中间帧、左侧留量与门洞亮光。沿用 VillageGate 三种 Creak 随机不连用，音量 0.7，到位 Latch。95% 后通行，穿门显示 “Beyond the stone door”，E 折返。

## 检查和回传，完成后才能发布

在原工程编译并检查 Console，实际 Editor Play Mode 连续走完第一节出口至穿门。保留 1080p 原速带声录像、关键时间点、720p 对照、性能记录和三站位、字幕提示、开门中段及全开截图。检查重看、跳过、提前 Q、四火去重、掉落重跳、石字自动入袋、错序不耗、补拿、关页续嵌、通关重进，复核五镜及旧玩法。区分模拟、定位和手动，完整路线不靠传送。交还现场。说明已实测、未验证、偏差及负责人待验项。
本机写 Docs/S3_Section2_N15.md、Docs/References/S3_Section2_N15/，更新 Docs/AI/UnityProjectContext.md 和 Docs/CH1_UNITY_PROGRESS.md。报告、反馈、录像和相对 References 目录复制回 D，核对大小和 SHA-256，最后写 01_Delivery.md。共享目录只在 D 写回，异版留存。未完成则回报阻塞、剩余和本机证据，勿把部分结果当完整交付。

D = \\Haoxi-SurfaceP\Users\Administrator\Documents\MyFlie\AsArtPortfolioTeaching\Animation_yichun\ShareWorkFolder\ForDesignScreenShot\2026-12-22_for-s3-section2-n15

## 负责人本次授权 · 仅 TheFairyHill2D 的 Git 与 Git LFS

本节替代旧轮暂停发布说明。**实现、实测、报告及反馈回传核验和 01_Delivery.md 全部完成后，工作站 Codex 直接执行本轮提交及 Git push、LFS 推送，无需再次询问。** 不在制作或回传时预传、重试。设计仓不提交、不推送。

核对实际 origin/main、分支、暂存区、待推完整历史、LFS 跟踪与对象。按明确文件清单提交本次交付及其运行必需的 R10、R11、N14 依赖，含对应 .meta、必要设置和交付文档。逐项拆分无关修改，保留用户现场，不整仓暂存，不把重复输入快照、缓存或私人文件打包。按工程规则跟踪大文件。先快进推送可独立交付的普通提交，再用 Git LFS 推送本轮所需对象，保留标准 pre-push 校验，推送关联指针和依赖提交。存在依赖时不提前发布残缺工程。不得绕过钩子、强推、重写历史或全库上传无关对象。

最后核对远端 main 与目标提交一致、对应 LFS 对象远端可取及本地待推清单。另回传 D/02_Publish.md，分列 Git 和 LFS 结果、提交号、远端核验、排除项、失败或剩余对象。受阻时保留已交付报告与本地成果，明确哪一步未完成，不虚报成功。
