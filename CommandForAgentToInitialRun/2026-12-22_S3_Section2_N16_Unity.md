# 石廊 N16　章卡灰白瞳、第二节补光与穿门返回主菜单

2026-12-22　TheFairyHill2D 工作站 06 · Unity Implementation after N15。负责人已发完本轮 Unity 试玩反馈，要求先合成 MP4 供查看再派单。按此单在原工程执行、实测、回传。已展示的是视觉参考，并未代替实机验收。仅三项改动。N15 已发布并关闭，不再执行。**本次无 Git 提交、push 或 LFS 上传授权**。

## 先核对现场

- 读项目 AGENTS.md、Docs/AI/CurrentHandoff.md、Docs/AI/UnityProjectContext.md 和 Docs/S3_Section2_N15.md。核对 main 实际 HEAD、未暂存与暂存、未追踪、未保存场景、Editor、Game View 和 Console。上次发布 947d1fdfca01380d53bf2398d0ab222b6f4b5b81。保留手调的菜单、Core、字体、走速、VillageGate 等改动及原美术和 .meta。禁用整场覆盖、临时副本工程、清理或回滚现场。
- 输入在 Docs/References/S3_Section2_N16_Input/。先核对 transfer_manifest.json 再看四张反馈及 FairyHills_N16_preview.mp4。设计端同包 TechnicalArt/unity_drop/2026-12-22_S3_Section2_N16/。素材只供对照，勿导入视频和截图替代实时演出。所有实际运行资源均优先复用本机。基线若变先保护并查原因。
- D = \\Haoxi-SurfaceP\Users\Administrator\Documents\MyFlie\AsArtPortfolioTeaching\Animation_yichun\ShareWorkFolder\ForDesignScreenShot\2026-12-22_for-s3-section2-n16
- 先查本机 Docs/S3_Section2_N16.md 和 D 下 00_Received.md、01_Delivery.md。已交付不重做，已接单从现有进度续做。首次接单登记本地报告及 D/00_Received.md，写明时间、HEAD、任务单 SHA、校验结果与现场。共享暂不可写则保留本机记录并继续可做部分。

## 1　CHAPTER I / ASTRAY　0–3 秒

01_chapter_eyes.png 是章卡。OpeningSequencePlayer 在 IsChapterCard 时独立读 data.chapterImage。Assets/_Project/Data/Storyboards/Opening_Chapter1.asset 的 OP01 正文已指向 3c41141bfcc62ee4eacc158642603cfa，chapterImage 仍为 74dcb46cd7b538146a362e7a71ca571e。将章卡指向现有 Assets/_Project/Resources/S3Section2/OP01_meadow_eye_v2.png 的同一 Sprite，核实原构图、标题、暗幕和时长不变。查生成入口是否会写回旧引用，有则仅修相应赋值。勿覆盖旧画或全局换色。实测从主菜单进入序章，正常翻到标题，取 OP01 与真正显示 ASTRAY 的两帧，核对妮芙双眼灰白、奥伊芯不变、转入第一节正常。

## 2　Ch2_S3_TombCorridor 第二节灯光　3–13.13 秒

02_monument.png 和 03_ledge.png。下列 x 是 SectionTwo 的局部位置，世界 x 从 64 起。保持洞穴暗青氛围，脸、金发、披风和鞋底在跳跃中也清楚。预览开头渐亮是为了前后比较，实机正常走路不做亮度切换。

- 查场景全局光、实际 URP 2D Renderer、灯照层和角色材质。SectionTwoWorld 在 x 3.55、12.4、15.25、26.8 绑定四火。S3CorridorLights 为蓝灯配置 RGB 95/220/255、内外半径 0.55/4.6、衰减 0.7、峰值 0.96，拾取后能量保留 0.32。保留原火收后余光和计数逻辑。
- 在先祖壁画 x≈19.5、壁画至石碑过渡段、石碑 x≈32.84 以及四块板起跳、空中、落点和上层衔接处补同色固定引导灯。先以收集后的余光为参照，按叠加情况调低或调匀。用独立灯，不进 fires 或拾取数组，不画新火苗、不增计数、不预先勾出隐藏板。不要每帧创建灯。
- 单独提高妮芙跟随照明。派发时 Assets/Scenes/Ch2_S3_TombCorridor.unity 的 playerLight 为 0，ChapterSceneLoader 的全局 PlayerLightIntensity 不宜直接改。检查第二节真正生效的随身灯。如果没有合适灯，建立第二节局部跟随灯，对齐渲染插值后的上身，退出时清理。勿改全局亮度或第一节、森林、菜单。保留收火、胸前金光、刻痕和金边的明暗层次，转身避让时仍按既有透明度。
- 对照未收、收后和重进状态。原速走过壁画到石碑，Q 后跳完四板。检查金光不发白、遮挡不反跳、拾取数和碰撞不变、无明显新增卡顿。报告实际强度、半径、位置、排序层及性能对照，勿把视频像素增益当 Unity 强度。

## 3　穿门临时终点　13.13 秒起

04_beyond.png。只改 Unity 原工程。保留门扇柱前左移、门槛、SectionTwoProgress.TryCross 和每次流程一次的 BeyondDoor 事件。暂不做正式尾声、HTML 页面或名字选择。

- 检查 SectionTwo.Hall 和 SectionTwoPages.Hall。穿门立刻截断角色速度并保持操作锁，关闭 HUD、交互提示及背包。临时隐藏人物呈现和绑定的胸前十字、跟随灯、粒子和残影，勿禁用承载协程的对象。确保底图采样时角色已消失，不能留下人形影子。
- 模糊实际游戏背景并压暗，参考 AcquisitionCard 的背景捕捉和降采样方式，按需加滤波。前景文字锐利。沿用原有排版与字体，标题 Beyond the stone door，(0,38) 74 号。下方 E   Return to the main menu，(0,-65) 30 号。等进入键释放后新按 E，忽略移动、跳跃、Q、G、Esc 等冲突输入。预览淡回时长为示意，实际一直等待，不自动结束。
- 删除这条流程里向 x=Origin+5.5 的折返、恢复走廊 HUD 和脸朝右逻辑。按 E 经工程 ChapterSceneLoader.ReturnToMenu() 等既有菜单路径只发起一次，切换中不放开游戏操作。按生命周期成对清理 ChapterPause、截图纹理、相机、可见性及输入，避免重入、空引用、角色闪回。菜单能操作，音频、EventSystem、暂停状态正常，再开游戏人物与照明恢复。

## 交付

原工程编译并在 Play Mode 核对。分别记录 1080p 章卡、第二节补光、开门到 E 返回 MainMenu 及重新开始的带声视频和时间点，补 720p 文字和光照截图。至少留一次完整门口操作，停留数秒测试移动、跳跃、G、Q、长按 E 及新按 E；提供实测数据或日志，静图不能证明输入锁。区分模拟输入、定位起点、实际手操及未验证项。说明 Console 前后差异、残留风险和负责人待验项。不要影响既有 N15 证据。

本机写 Docs/S3_Section2_N16.md、Docs/References/S3_Section2_N16/，更新本机接续、进度及交还 Editor 状态。只向 D 写回报告、反馈、相对 References 和校验清单，核对字节及 SHA-256，最后写 01_Delivery.md。受阻则说明阻塞与剩余，不伪报完成。回传后停止，N15 发布授权不能沿用。
