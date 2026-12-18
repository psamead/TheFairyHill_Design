# 森林首次铁十字光的四页回忆

**2026-12-19　R09 工作站已回传，待负责人试玩。** 森林断绳回忆 FP02 改用无字 v3。保留英文两行与 4 秒，原道具等比旋转，挂环透出林地。首播和回看均已复核。 此处早期 v2 和获得卡记录保留。 [设计与开发记录](S3_CORRIDOR_DESIGN_R09_2026-12-19.md) · [影片时间与数据](../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/README.md) · [当前任务](../STORYBOARD_RESUME.md) 以下按日期留档。

**12 月 4 日现行字幕**　FP01 三行、FP04 使用单数 thorn，三张浅底深字保留细金边。下表是 12 月 3 日首轮版本。[R02–R04 字幕与实机证据](STORY_CAPTIONS_AND_SHAMROCK_HUD_2026-12-04.md)。

2026-12-04 更新。当前字幕位置和破障页英文见[四镜字幕 R02](../ForDesignScreenShot/2026-12-04_for-iron-pulse-caption-r02/README.md)。下表保留首轮制作记录。

2026-12-03。森林首次有效 Q 触发原有的白光入场。白幕淡开，原来两张占位图的位置依次播放四页，讲清十字架的来历、失落的线索、力量的苏醒与森林的变化。[制作与试玩图解](铁十字回忆四镜_制作与试玩图解_2026-12-03.docx) · [三条路线的实录与工作站报告](../ForDesignScreenShot/2026-12-03_for-iron-pulse-four-pages/README.md)。

| 镜头与英文字幕 | 制作决定 | 成图与来源 |
| --- | --- | --- |
| FP01 · The iron cross was a family heirloom. / Niamh had asked Oisín to keep it safe. | 两人的手与道具建立托付关系。局部生成把绳与铁十字分开，转用负责人小稿定位，在 U3 高清底图上分离手袖和道具。v3 与 v4 先后清理妮芙及奥伊芯的衣裙花纹。 | [托付 v4](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP01_U3_cross_entrusted_composite_v4.png) · [分层 PSD](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP01_U3_cross_entrusted_composite_v4.psd) |
| FP02 · The cord Oisín had woven was torn. / She had come this way. | 首轮道具直立且过大。第二轮生成林地，按负责人手修稿的倾角与遮挡放回铁十字，让散开的绳纤维落在浅色叶片上。右侧留给判断下一步的字幕。 | [断绳 v2](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP02_U3_fallen_cross_composite_v2.png) · [手修布局](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP02_U3_fallen_cross_composite_v1_m.psd) |
| FP03 · The iron cross began to glow. | r02、r03 握持失真，改为胸前悬挂。r05、r07 收到图像过滤回执，r06 偏水彩。r09 U1 恢复细棕线、平涂与暖白留光，再减去三处次线。按原画尺寸重绘手画的星芒和断弧。 | [胸前光底图](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP03_U1_chest_glow_composite_v1.png) · [手绘笔迹与分层稿](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP03_handdrawn_pulse_v1/README.md) |
| FP04 · In its light, the thorns fell away. | 从背后看孩子双手举十字，握点贴近头顶。远景树冠归成大块暗绿。末组 U1 的人物缩至 77%，接到 U3 的光心、森林和向两边消散的红荆棘。保留手修备用 PSD，按新画幅重绘光效。 | [选图过程与三次完整提示词](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP04_selection/README.md) · [森林底图](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP04_U3_U1_forest_release_trial_v1.png) · [手绘光效源稿](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP04_U3_U1_forest_release_burst_v1.pdn) |

## 从合成到游戏内播放

四页分别为 4.5、4.0、4.2、4.2 秒。后两页先给字幕 1.5 秒，再按 2.70 秒预览播放。手绘断弧、完整圆环和星芒跟随各自底图的十字光心，白幕覆盖可见画面。FP03 的光心是原画左上起算 (1469, 807)／2912 × 1632，FP04 是 (754, 404)／1456 × 816。第一拍亮起又回收，第二拍让星芒与圆环扩出画框，1.63–2.16 秒渐白，至 2.70 秒接下一画面。两镜底图保持清晰。[FP03 设计动效](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP03_fullscreen_pulse_v2/README.md) · [FP04 设计动效](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP04_fullscreen_pulse_v1/README.md)。

Unity 使用 `Assets/Scenes/Ch1_S1b_IronPulseMemory.unity`、`Assets/_Project/Resources/FirstIronPulseStory.asset` 和 uGUI 分层绘制。九张 PNG 与设计源一致。FP03 淡入 FP04，FP04 揭开森林后，原有首发流程处理出射、命中及墙体消散。

## 工作站试玩与待看位置

Unity 6000.3.24f1 的工作站报告记录了实际 Editor Play Mode，按键由 Input System 脚本发送。自然结束、逐页按 E、镜间按 Esc 各完成一次回忆、出射一次，之后 D 能移动。三次均未新增警告或错误。两镜各抽查末段 23 帧，全画幅均为纯白。详细对版见[原速录像与逐帧图](../ForDesignScreenShot/2026-12-03_for-iron-pulse-four-pages/README.md)。

1. 自然路线 21.16–21.40 秒，白幕后可见手臂垂下，约 21.43 秒才举起十字架。设计期望在揭白时已举起。
2. FP03 的奶油色背景降低了右下翻页提示的对比度。720p 和 1080p 都能看到这个问题。
3. 两种分辨率下 FP01 两行正文和标点均显示完整，但 TMP 标记文本框溢出。排字幕时同时检查可见字形和文本框诊断。

实机证据已收到。设计端保留本轮参数与画面，等负责人反馈后确定返修范围。[本轮任务原文](../CommandForAgentToInitialRun/2026-12-03_Iron_Pulse_Four_Pages_Unity.md)。
