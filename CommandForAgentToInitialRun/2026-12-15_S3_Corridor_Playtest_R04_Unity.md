# 2026-12-15　石廊第一节 R04 · 封门字幕、自动点火、沟壁与拾簪回忆

**2026-12-16　R04 已回报。请接续 [R05 执行单](2026-12-16_S3_Corridor_Playtest_R05_Unity.md)。以下为原始任务记录。**

**The Fairy Hills · TheFairyHill2D 工作站 Codex 执行，负责人试玩。** 本轮唯一执行单，已发布待接单。请在工作站原工程接续 R03，登记接单后实施、编译、Play Mode 复核并交回带声音录像。设计端只整理了反馈、试排和两张无字成图，未改运行逻辑、未导入、未验收。

- 依据为 [负责人本轮反馈与原图](../ForDesignScreenShot/2026-12-15_for-s3-corridor-r03-feedback/README.md)、[拾簪三镜试排](../MJ_ref/Slideshow/S3_Hairpin_Memory_v1/preview_r03.html)。[R03 旧单](2026-12-14_S3_Corridor_Playtest_R03_Unity.md) 和 [旧实录](../ForDesignScreenShot/2026-12-15_for-s3-corridor-playtest-r03/README.md) 只供对照。**废止首步点火、回到已亮石廊、双页 OP03 占位**。旧开场视频的时序不再适用。
- 基线为 R03 实现 a175722、记录 cfae1ef。派单前只读检查 main 较本地 origin/main 超前 5 个提交，工作站交接文档有本地改动。先读工程 AGENTS.md、Docs/AI/UnityProjectContext.md、[Unity 规则](../TechnicalArt/UNITY_AGENT_RULES.md)，复核 HEAD、暂存区、差异、Editor 脏场景与 Console 起点。每批前保留本地检查点，保护手调、Core、菜单、字体、VillageGate、文档和其他未提交工作。只提交本轮明确改动，不清场、不全选、不推 Git 或 LFS。使用原工程 Editor，不建副本、不跑自动测试。
- 范围为第一节故事数据、关卡流程与灯光、沟壁美术、拾簪记忆、相关生成工具及两幅新画。保留 S2 → Ch2_S3_ThresholdStory → Ch2_S3_TombCorridor、已有 Ch2_S3_CorridorStory、角色、音乐与游戏状态。改动同步到 Assets/Editor/Chapter1/TombCorridorBuilder.cs 及对应场景或数据，先比对现场手调再重建。不要修改第一章森林、全局播放器默认参数、其他关卡、碰撞、移动或新技能。

## 1　封门字幕只调第一页

[蓝线原标注](../ForDesignScreenShot/2026-12-15_for-s3-corridor-r03-feedback/01_sealed_door_caption.png) · [位置示意](../ForDesignScreenShot/2026-12-15_for-s3-corridor-r03-feedback/01_caption_preview.html)。沿用 Assets/_Project/Data/Storyboards/S3_CorridorStory.asset 和 U1、U4 无字成画。下表按 1920 × 1080、左上原点、实际字行中心计算。Unity 下方为原点时换算 Y，别把上边距直接填入下锚点。

| 故事镜头 | 英文正文 | 中心（像素） | Unity 归一化中心 |
| --- | --- | --- | --- |
| 封门 U1 | The stone sealed the way back. | 1360, 605 | 0.7083, 0.4398 |
| 里火 U4 | Then the stones lit up. | 1310, 208，原位 | 0.6823, 0.8074 |

现生成器两镜共用锚点，只给 U1 覆写。保持 920 × 120 文本框时 U1 左下为 (900,415)，右上为 (1820,535)，各除以参考宽高。居中单行。两镜各稳定约 4 秒，沿用 0.4 秒淡化、序章 Fondamento 和 TMP 下衬，正文 42、#EFE3C2、稳定时 alpha 1。右下 ANY KEY — NEXT · ESC — SKIP 仍用 20、223/255，黑场无字。[排字规范](../TechnicalArt/SLIDESHOW_PRODUCTION_RULES.md)。

## 2　先从故事画看到火，再看实机逐盏亮起

[胸口光脉时刻](../ForDesignScreenShot/2026-12-15_for-s3-corridor-r03-feedback/02_cross_pulse_before_fire.png)。全程零方向输入即可发生。按顺序执行以下四步。

1. 入门暖光、石门急闭和声音 → 封门 U1 → 实机黑场。妮芙停在原位，胸前一次淡蓝光脉，保留原扩散、收弱和缝光。五处实机火形、火星和灯均熄灭。
2. 光脉收尾后自动播放第二页 U4。画中七簇火自带冷光，先让玩家看到这一镜。保留远处引路的石沿和小火，不叠第二批火。期间场景点火计时不启动。
3. U4 淡完，横版石廊重新可见，先能看见未点火的实机画面，再自动从近到远引燃五处火。火形、火星、音效与 Point Light 2D 同步，按现有间隔 0.28 秒、每处渐亮 0.34 秒，约 1.46 秒完成。保留原受惊回望，安排在回到实机后与亮火并行，脚底不位移，最后面向右侧。沿用火高 1.78、三形独立随机、无托盘、胸前微光、暖缝随点火和距离衰减。无第二次光脉、不用 Q、不扣值、不显板。
4. 只卸载一次故事场景，松键后恢复 HUD、移动和交互。原地等、第一次移动、转身或折返都不重播。自然流程不得在两镜间放开操作或露出 HUD。

实施时检查 TombCorridorSequence.Start、Update、Startled、Release 及 S3CorridorLights。把第二页和亮火纳入同一个开场流程，移除 grounded 与 dx 驱动的旧分支。原 OnFirstGroundedStep 有 seep 门槛，改为明确的一次触发，确保淡出或跳过也能达成正确终态。U4 前不能预启 age，正常返场不得调用 FinishIgnition 跳过亮火。任意键只推进当前故事页并消耗按键。Esc 跳过开场时统一收束为门闭、火已亮、微光、可操作，取消延后回调，不再等待首步。核实无按键穿透、黑幕残留、重复相机、监听器或音乐。

## 3　深沟内补出岩壁

[红圈现状](../ForDesignScreenShot/2026-12-15_for-s3-corridor-r03-feedback/03a_corridor_gap_marked.png) · [森林蓝圈参照](../ForDesignScreenShot/2026-12-15_for-s3-corridor-r03-feedback/03b_forest_gap_reference.png)。两道深沟 x 15.4–16.8、31–33.6 均检查。现 Fissure 仅放 DeepWest、DeepEast，中央读作黑色矩形。保留两岸，在其后补独立无碰撞岩壁层，露出凹入的后壁和向下收暗的破碎石层。沿口亮，纵向裂纹从断面延伸到暗部，保留石廊手绘冷灰色。勿用森林泥土、整块黑色、水平亮线或假桥填满。正常镜头站在沟边要读得出落差。

复用工程 ArtSource/S3_TombCorridor/R03/Source/S3_fissure_r01_U1_download_v1.png 和同名 U2，参考 R03/Slice.ps1，将新增切法另存 R04，成品导入 Assets/_Project/Art/Backgrounds/S3_TombCorridor/。缺件从[上轮素材包](../TechnicalArt/unity_drop/2026-12-15_S3_Corridor_Playtest_R03/Source/)按原名补齐。不要覆盖原切片。保持浅槽、原跳距、两块隐板高度 −1.32、−1.60 和提示点。落地仅闪边一次约 0.56 秒，熄灭后仍能站住、向两岸跳出，完整石板继续隐藏。

## 4　拾簪三镜试装

[本轮素材包](../TechnicalArt/unity_drop/2026-12-15_S3_Corridor_Playtest_R04/README.md) · [SHA-256](../TechnicalArt/unity_drop/2026-12-15_S3_Corridor_Playtest_R04/SHA256SUMS.txt)。共享设计根目录下 TechnicalArt/unity_drop/2026-12-15_S3_Corridor_Playtest_R04/Story/ 的两张无字 1920 × 1080 PNG 按清单核对。同版复用，缺少时从共享只读复制到 Assets/_Project/Art/Storyboards/S3_Hairpin_Memory/，按已有故事页设置导入。保留现有 GUID 和旧 OP03 源图，勿改序章。不要导入网页、截图、分层稿或烘焙字幕。

| 顺序 | 图与字幕 | 试装时长 |
| --- | --- | --- |
| 01 银簪 | 沿用现有银簪 v3、通用细金框和原字幕位置。One petal was always shorter. | 3.5 秒 |
| 02 画花 | S3_HM_02_Painting_R02.png 全屏无框，正文留空。 | 3 秒 |
| 03 戴上 | S3_HM_03_Wearing_R03.png 全屏无框。She liked it that way. | 4.2 秒 |

第三镜用已经补过金发的版本，奥伊芯咖啡色眼睛。字幕中心在左起 77.55%、上起 70.65%（约 1489,763，Unity 归一化 0.7755,0.2935），单行置于披肩区域，按试排约 45 号配原下衬。仅首镜有框，三镜都保留原按键提示，镜间淡化约 0.4 秒。Memory() 的两页循环、duo 引用和生成器一起更新，勿把原第二页字幕留在画花镜。每次重播重置位置、缩放、框与透明度。三镜为本次可玩试装，留待审看。

保留地面银簪暖闪、E 拾取、俯身、收进书包和返回原地。正常播完、逐页推进、Esc 均只入包一次。Relics 中铁十字与银簪共存，漏拾可折返，持簪落地至 x≥37.6 后松键再按 E 回主菜单，新冒险清空。

## 5　实机验证和唯一回报

- 原工程 Play Mode 从 S2 连续录到主菜单，1080p 带游戏声。封门后不碰方向键，完整拍到光脉、U4、返场火未亮、逐盏点亮、静止和首次走动。列出这几个时间点、角色 x、火光状态与输入方式。经过两道深沟、拾簪三镜、返场和书包。保留 720p、1080p 两张开场和三张回忆的稳定帧，复核字位与细金框。
- 另测手动翻页、长按、U1/光脉/U4/返场淡化中 Esc、拾簪跳过、两沟落脚闪边与熄后站稳、双向脱出、漏拾折返、连续 E、新冒险重置。交两沟同机位前后对照及站立帧。核对无 HUD 泄漏、音乐重启、重复灯、输入锁或新增 Console 异常，保留日志起点与新增事件。明确实际键鼠、模拟输入及未测项。
- 接单及最终报告写入 **Docs/S3_Corridor_Playtest_R04.md**，录像、截图、日志放 **Docs/References/S3_Corridor_Playtest_R04/**。记录版本、基线、文件与哈希、实际时序和锚点、改动、编译和 Play Mode 结果、证据链接、未决项与阻塞。更新 Docs/AI/UnityProjectContext.md 和 Docs/CH1_UNITY_PROGRESS.md。实机画面、跳跃手感、回忆节奏和听感等负责人确认。
