# 石廊第一节 R03 · 封门、里火、沟壑与银簪

2026-12-15 发布，沿用 12 月 14 日草稿文件名。The Fairy Hills · TheFairyHill2D 工作站执行，负责人试玩。**本轮唯一执行单，包含银簪 R02 全部核对项。** 请先在 Unity 仓登记接单，再实施并用原工程 Editor 验证。设计仓只读。

## 1　现场与范围

- 先读工程 AGENTS.md、Docs/AI/UnityProjectContext.md、共享 [Unity 规则](../TechnicalArt/UNITY_AGENT_RULES.md)。核对 main、Git 状态、暂存区、未保存场景、在场 Editor 和 Console 起点。设计端发布前读到 main 为 e2b8e22，[R01 工作站报告](../ForDesignScreenShot/2026-12-14_for-s3-corridor-section1-r01/S3_Corridor_Section1_R01.md)已有可玩路线，现场含未提交实现与手调。先保护上一批成果，按工作站规则分批做本地提交，仅纳入已核实的相关工作。R01 基线已推送，本轮无需再推 Git 或 LFS，不强推、不清场、不盲目全选。
- 在原工程接续 Ch2_S3_TombCorridor、TombCorridorSequence、S3CorridorLights、现有布局与生成工具、开场播放器和挎包。只改必要的关卡资源、场景、故事数据、脚本、加载登记、UI 与进度资料。手调先回写布局，保留 GUID 与 .meta。不得重建覆盖未保存改动。不建副本工程，不运行自动测试。沿用 R01 的 Core、角色、相机、灯光、HUD、音乐、S2 两个 Note 判定与已修复的门外视频。
- 只做第一节。不要做第二节、拼字门、主动显形、真坠落、扣值、新技能或专属回忆边框。森林只作参照。设计端未执行本轮 Unity 导入、编译或实测。

## 2　素材与导入

从共享设计根目录读取 [R03 交接包](../TechnicalArt/unity_drop/2026-12-15_S3_Corridor_Playtest_R03/README.md)，根路径为 TechnicalArt/unity_drop/2026-12-15_S3_Corridor_Playtest_R03/。按 SHA256SUMS.txt 核对九张 PNG。工程内已有同版就复用，缺件再复制。原件保留在 ArtSource/S3_TombCorridor/R03/，在工程内另存切片，勿改共享原图。场景贴图导至 Assets/_Project/Art/Backgrounds/S3_TombCorridor/，故事画导至 Assets/_Project/Art/Storyboards/S3_Corridor/。不把四格、网页、带字截图、整段 MP4 或 WAV 导进游戏。

| 交接包内文件 | 用法 |
|---|---|
| Story/S3_01_SealedDoor_U1_R02.png、Story/S3_02_BlueFire_U4_R02.png | 1920 × 1080 无字成画，已有妮芙，直接用于新故事页。第二镜用 **02:11 右下 U4**，保留远处小火和路面亮边，避免通道中央黑成障碍。 |
| Source/S3_corridor_01_sealed_door_r01_U1_download_v1.png、Source/S3_corridor_02_blue_fire_r02_U4_download_v1.png | 两张无人物背景母图，仅供需要分层时取用。第二镜已有七簇火，光效对准画中火芯，不重复叠火。 |
| Source/S3_fissure_r01_U1_download_v1.png、Source/S3_fissure_r01_U2_download_v1.png | 深沟切两侧岩壁，浅槽取破碎石沿，去掉天空与多余亮边。 |
| Source/S3_hidden_slab_r01_U3_download_v1.png | 清理背景和右端细线，保留完整实体切片及透明轮廓。 |
| Source/S3_blue_fire_B_r01_U3_download_v1.png、Source/S3_blue_fire_C_r01_U3_download_v1.png | B 分叉、C 回卷。去背景、收细尾，同火芯高度和底部枢轴，与原 Wisp.png 组成三帧。 |

## 3　封门、光脉与第一步

对照 [15 秒设计预览](../MJ_ref/Slideshow/S3_Corridor_v1/preview_r02/S3_Corridor_preview_r02.mp4) 和 [字幕规范](../TechnicalArt/SLIDESHOW_PRODUCTION_RULES.md)。预览用脚步声模拟输入。游戏必须等玩家真实移动。

1. 沿用 S2 → Ch2_S3_ThresholdStory → Ch2_S3_TombCorridor。新增可单独打开、已登记的故事场景 Ch2_S3_CorridorStory，两幅画共用一个故事场景和播放器，保留横版关卡，分两次显示，中间让出画布给实机。故事画面隐藏 HUD、阻止移动与重复触发。退出卸载、恢复状态一次。不要重复生成角色、相机、监听器、全局光或音乐。
2. 保留入口暖光与急闭声。石门落定进入封门 U1，字幕 “The stone sealed the way back.”，稳定约 4 秒。淡回横版全黑，胸前铁十字在黑场自动发出一次淡蓝光脉，参照森林 Iron Pulse 扩散后收弱。位置跟随胸口，左右转身、走跑和跳跃都要贴身。门边和高处石缝逐渐透入暖光，交回操作等首步。此时不能自行点火。
3. 松键后首次落地水平实际位移才引燃第一簇无托盘蓝火。保留受惊回望，转向深处接 U4，字幕 “Then the stones lit up.”，稳定约 4 秒，淡回已亮的横版石廊。不要沿用 R01 首步后第二次强闪，不用 Q、不耗值、不揭示隐板。十字与随身 Point Light 2D 保持淡蓝微光。
4. 两镜用序章 Fondamento 与原字体材质，正文浅色 #EFE3C2，1920 × 1080 参考字号 42，中心约在 (1310,208)，右下角沿用 ANY KEY — NEXT · ESC — SKIP，20 号、223/255。按约 0.4 秒淡化，黑场不显示字幕。任意键推进当前页，消耗按键，不可穿透为迈步或拾取。封门阶段 Esc 直接进入已封门、微光待步状态，跳过的效果不补播。点火后 Esc 进入已点亮可操作状态。禁止自动代走、重复回调、残留遮罩或输入锁。
5. 横版五簇火、粒子、Point Light 2D 整体略上提，先试约 0.5u，按实机调整并记录。各自独立选择三帧与随机停留时间，避免同步跳帧、底部漂移或亮度突变。保持原约 0.28 秒逐簇点火。蓝火起后暖缝约 1 秒降至 24%，随站位衰减，x=7.2 约 5.4%，x=9.2 归零，折返不超过 24%。火光不能盖过银簪提示。

## 4　沟壑、隐板与银簪

- R01 现有跳距、高差与碰撞保持。浅槽 x=8–10.8 可见槽底。深沟 x=15.4–16.8 与 31–33.6 的两岸按森林断口做不规则石沿与向下岩壁，底部渐暗，勿用矩形硬切。两块承托面约 y=−1.32、−1.60。保持实体碰撞，平时不可见。每次从空中落到隐板只亮一次淡蓝轮廓并轻响，消隐后站立不掉落、可左右跳出。不要常亮整块、不断闪动或把浅槽当作隐板。
- 设计端已复核 Assets/_Project/Art/Backgrounds/S3_TombCorridor/Hairpin.png 为银色红花 v3，960 × 480，SHA-256 5F0431337F88C51A9105883B48BC55EBC620A97621359B7D45268A2F5312C9FD，GUID 8acce2c2fd524db43b90093b5d26cc8e。缺失才取[银簪包](../TechnicalArt/unity_drop/2026-12-14_S3_Corridor_Hairpin_R02/README.md)，不同手修版先记录差异，不用旧 SVG 重生成。
- x≈14 至 23.8，发现星芒参考森林铁十字的斜向细芒和节奏，保留奥伊芯的暖橙金。红花可辨，簪尖贴地，闪点落在花心。落地靠近按 E 拾取一次，地面物件与闪光同时消失。沿用 GameState.HasHairpin，不用第二套状态。
- 回忆第一页复用同一银簪，套已有通用细金框，保持比例、无暖闪，检查短瓣。字幕 “One petal was always shorter.”，约 3.2 秒。第二页保留 OP03 双人图和 “She liked it that way.”，约 4.2 秒。自然、翻页、Esc 均回原站位。挎包 Relics 使用原布局与铁十字共存，保留铁十字可查看，发簪只占一条。新冒险清空。沿用未拾簪可折返、持簪且落地 x≥37.6 才收尾，松键重新按 E 回菜单。

## 5　实际 Editor 验收与回报

- 在原工程 Play Mode 从 S2 录一条有游戏声音的完整路线，含正常过门、封门、黑场胸前光脉、静止数秒、首步、里火页、跳沟、拾簪、回忆、挎包、终点与回菜单。保留两镜 1280 × 720 和 1920 × 1080 稳定帧。对照转向时胸口、各火不同步、入口及远处暖缝、路面可读性。单按 E、空格、开挎包均不得点火。
- 另测手动翻页、淡化中 Esc、首步前后跳过、落板站稳消隐和两侧起跳、漏拾折返、重复 E、回忆跳过、新冒险清空。检查 HUD、灯光、音源、场景卸载与输入恢复，保留新 Console 事件与日志区间。不得清空旧日志。区分真实输入、工具操作和未测项，不以设计预览代替实机。
- 统一回报 **Docs/S3_Corridor_Playtest_R03.md**，录像、截图与日志放 **Docs/References/S3_Corridor_Playtest_R03/**。记录接单、工程版本、改动文件、素材校验、实际灯光与时序、各路线结果、未完成项及阻塞。更新 Docs/AI/UnityProjectContext.md 与工程进度。银簪 R02 一并回报，无需再跑独立旧单。完成后保留现场，等负责人试玩。
