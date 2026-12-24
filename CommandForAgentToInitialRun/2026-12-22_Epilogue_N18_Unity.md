# 2026-12-22　N18 石门后的名字与红花 · Unity 接入和实测

**项目与读者**　《妖精丘陵》TheFairyHill2D 工作站 06 · Unity Implementation after N15，负责人及后续制作人员。
**状态**　负责人已看过并认可设计端 17 的 [R06 有声预览 35.70 秒](../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/Epilogue_R06.mp4)。请在原 Unity 工程执行本单并回传。Unity 尚待实现、验证和负责人试玩。设计端已预置 Docs/References/Epilogue_N18_Input/ 并登记交接入口，未改 Assets。
**目标与边界**　左门穿过一次，播放带音乐的五段英文幻灯片，留下名字交易和奥伊芯下落的悬念，淡回可操作的 MainMenu。本单仅接替 N16 临时门后页。负责人最新决定覆盖旧五段计划里的选择与结果，保留贵族问句，无选项、不写名字或结局、无路线高亮。不做可走 S4、实时切视野或新背包物品。不重跑 N15–17。本单无 Git 提交、push 或 LFS 上传授权。

## 1　接单与保护现场

先读本机 AGENTS.md、Docs/AI/CurrentHandoff.md、Docs/AI/UnityProjectContext.md、Docs/S3_Section2_N16.md、Docs/Niamh_SilverEyes_N17.md 及共享 README.zh-CN.md。前报 main 947d1fd，N16 和 N17 在其上本地交付。核对真实 HEAD、分支、未暂存、暂存、未追踪、未保存场景、原 Editor、Game View 和 Console。保留已有手调、灯光、银灰瞳、字体、菜单、核心、场景、GUID 及 .meta。禁止回滚、清理、整场重建或副本工程测试。

回传 D = `\\Haoxi-SurfaceP\Users\Administrator\Documents\MyFlie\AsArtPortfolioTeaching\Animation_yichun\ShareWorkFolder\ForDesignScreenShot\2026-12-22_for-epilogue-n18`。先查 D/00_Received.md、D/01_Delivery.md 和本机 Docs/Epilogue_N18.md。已交勿重跑，已接续做。首次接单请及时写 D/00_Received.md，记录时间、任务单 SHA-256、现场和输入核对。暂时不能回写时先在本机留证并继续可做步骤。

输入 I = Docs/References/Epilogue_N18_Input/。transfer_manifest.json 的 SHA-256 为 89484B4B9B14595BE012BC7C87E10FB1374343F99BDD1C2DEC181E9BF7E80B0D。核对 copied 24 项相对 I 的长度与哈希，existing 6 项相对工程根目录。先辨明差异，保护现场。缺件可从[同版输入](../TechnicalArt/unity_drop/2026-12-22_Epilogue_N18/README.md)核对。只复制 Art/ 与 Music/ 中实际运行所需素材至项目专用 Epilogue 目录。Review/ 两段 MP4、七张 JPG 和规范仅供复核。不可用视频或带字截图代替运行演出。

## 2　接续位置和场景

1. 保留 Ch2_S3_TombCorridor 的左门条件和穿门过程。当前 Assets/_Project/Scripts/Gameplay/SectionTwo.cs 的 Hall() 已停止运动、获取 ChapterPause、隐藏挎包、HUD、人物及配件，TryCross 成功后 BeyondDoor 触发一次。用尾声接替 SectionTwoPages.Hall() 的 Beyond the stone door 和 E 返回临时页。自动进入，无第二次触发或额外按 E。保留其他路径。
2. 按 I/Review/SLIDESHOW_PRODUCTION_RULES.md，整段新建一个独立保存、可在 Editor 打开的 Ch2_S3_Epilogue.unity，按项目既有方式登记可加载场景。尾声场景持有播放器、故事画布、转场、配乐、字幕与提示。在原工程复用 OpeningSequencePlayer、OpeningSequenceData 和项目字体材质，必要时加局部时序与推镜控制。仅改本段资产、场景登记及最小衔接代码。避免改动其他故事页或全局调色。
3. 过渡保持暂停、遮挡和输入隔离。淡出石廊音乐，防两首叠播。自然完播、翻过末页、Esc 共用一次淡出、卸载、ChapterSceneLoader.ReturnToMenu。保持 UI、光源和角色隐藏至换场，防一帧闪回或两次返回。使用真实 MainMenu，不显示 HTML 的重播按钮或 Play with music。

## 3　逐镜配时和英文定稿

以 I/Review/Epilogue_R06.mp4 与 Noble_R06.mp4 为准。时间是配乐开始后的累计秒数，已含淡变。1920 × 1080 参考画布，画面等比，坐标从左上计。下表的 ⏎ 表示手动换行，不渲染该符号。字幕不带额外引号。

| 起止秒 | 画面与动作 | 英文 |
|---|---|---|
| 0–3.25 | A_Vines，空镜，藤蔓挡住台阶。 | The vines reached all the way to the ground. |
| 3.25–9.95 | A_Steps 显路，镜头推到入口后才出现原背影。 | In the silver light, I saw a gap. ⏎ I slipped through. |
| 9.95–12.40 | B_Offer，贵族伸手，妮芙注视他。 | “Welcome.” He held out his hand. |
| 12.40–17.25 | B_Glint 到 B_Withdraw，见铁缩手。 | At the sight of my iron cross, he drew back. ⏎ Just like the thorns in the woods. |
| 17.25–22.85 | C_Name，贵族问名。仅此时妮芙眼神茫然。 | “If I show you the way to Oisín, ⏎ will you give me your name?” |
| 22.85–30.70 | D_Fork，无人，两边心声先后出现，保留左句。 | 左 Oisín… ⏎ which way did you go?　右 If I give him my name… ⏎ what will you call me? |
| 30.70–35.70 | E_Flower，只有观众看见石间的短瓣红花，保留约一秒空镜再出心声。 | Oisín… can you hear me? ⏎ Are you still there? |

- 第二镜 A_Steps 为 3840 × 2160，按画布全幅起始，A_Spark 同步移动，A_Overlay 固定全屏。3.65–6.20 秒按 smoothstep 由 1 推至 1.83 倍，原图在参考画布的 (1243,427) 到 (960,669)。对照 A_End 同机位无人物定帧。6.45–7.01 秒淡至 A_EndBack 并同时显第二行，别重复叠暗角。保持旧背影。表中的其他 PNG 均为无字完整画面。
- 贵族一页内变姿。11.98 秒起 0.33 秒过渡至 B_Glint，12.50 秒起 0.23 秒缩手至 B_Withdraw。12.18–12.62 秒换句，中点更换。暗银眼与铁十字已合成，胸前始终佩戴，不再补手或重新调色。问名时不出现选择框。岔路左、右各在入画后 0.36、2.58 秒起淡入，时长 0.48、0.60 秒。红花问句在入画后 0.95 秒起淡入 0.55 秒。
- 正文 Opening Fondamento 45，#EFE3C2，不透明，常规字距，双行基线间距约 55 px。按 Review 对照，前两页下缘离底 10%，迎接与见铁中心 x54%、离底 7.8%，问名 x56.5%、离底 10.5%。岔路两组中心 (24%,48%)、(76%,48%)，末页 (50%,32%)。共享序章下衬材质，检查 Oisín、弯引号、长破折号和省略号。
- 所有可推进故事页含问名、岔路、红花均显示右下单行 ANY KEY — NEXT · ESC — SKIP，20 号，同字体同材质，#EFE3C2，alpha 223/255，Unity 归一锚点 (0.60,0.026)–(0.972,0.073)，右对齐。0.4 秒交叉淡化，字幕与提示前半淡出后半淡入。首尾也淡变。
- Music/Epilogue_At_the_Edge_of_the_Wood_cue_v1.ogg 已剪好，35.70 秒，单次播放，不再切去开头或重新循环。以音乐时钟和未缩放时间推进，重点核对约 12 秒的变调与缩手。自然播放保持连续，手翻页对齐对应时间并短淡变防爆音，提前退出停止尾声配乐，菜单音乐只恢复一次。
- 继承项目推进与跳过逻辑。门口按住的键需释放后重新按才推进，避免连跳。显路推镜中首次推进可直接落到背影并给第二行阅读时间。贵族变姿是页内动作。Esc 全程能退出，淡变中防重复，尾声禁用走跳、视野、挎包等输入，不把触发键传给菜单。

## 4　原工程验证与回传

在原 Editor 编译并实际 Play Mode 从石廊穿门验证。记录定位手段、模拟输入和手操范围。至少做自然全程、有意按住进门键、快速翻页到末页、推镜和对话中 Esc、末镜退出、菜单再次 Start。核对 BeyondDoor 与返回各一次，未改变名字、背包或路线，角色、跟随灯、暂停、音频、唯一监听器、EventSystem、时间倍率恢复正常。单独测试尾声场景可打开，核对 1080p 与 720p 稳定帧、右下提示、字幕与吊坠无遮挡、画面无闪回和重复配乐。

本机留 Docs/Epilogue_N18.md、Docs/References/Epilogue_N18/Feedback.md，更新本机接续与状态。回传 D/Epilogue_N18.md 和 D/References/Epilogue_N18/，含穿门到菜单的原速有声录像、时间索引、两种分辨率截图、快翻与跳过证据、音轨时钟、修改文件、Console 前后差异、未验证项及 Editor 交还状态。核验相对链接、字节与 SHA-256，最后写 D/01_Delivery.md。若受阻写明实际进度和阻塞。完成后交回，等负责人实机验收，不提交或推送。
