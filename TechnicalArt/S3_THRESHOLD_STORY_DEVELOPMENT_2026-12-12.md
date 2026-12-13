# 第二章 S3 入墓两镜开发记录

**2026-12-14　后续出口**　[执行单](../CommandForAgentToInitialRun/2026-12-14_S3_Corridor_Section1_R01_Unity.md)先验证 R02，再将自然、翻页、镜间 Esc 统一接入石廊，结束页后移。下文的两镜后直接结束是原实机基线。

**后续 R02**　[Windows 视频编码修订](unity_drop/2026-12-12_S3_Threshold_Video_R02/README.md)已放入工程，待 Editor 实测。[可操作石廊](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-12_playable_r01/README.md)进入设计试排。

2026-12-12，供负责人、制作人员和后续 Agent 使用。R01 已在 Unity 6000.3.24f1 Windows Editor 验证。工作站已回报[实现 2f9e744](https://github.com/psamead/TheFairyHill2D/commit/2f9e74410bbe9cd88325d70778ff9f7359af5127)和收尾记录 454a8a2。Unity 端 45 份媒体和归档文件随 Git 提交，LFS 上传对象为 0。负责人试玩反馈涉及 [S2 到达与调查](../CommandForAgentToInitialRun/2026-12-12_S2_Playtest_R09_Unity.md)，S3 两镜的画面与听感仍待明确确认。[R01 原执行单](../CommandForAgentToInitialRun/2026-12-12_S3_Threshold_Story_R01_Unity.md) · [Git 与 LFS 收尾单](../CommandForAgentToInitialRun/2026-12-12_S3_Threshold_Story_R01_Git_LFS_Closeout_Unity.md) · [实机报告与录像](../ForDesignScreenShot/2026-12-12_for-s3-threshold-story-r01/README.md)

## 1. 从森林到石廊

森林出口经独立 S2 故事 Scene 和第二章章封，交回墓丘坡脚操作。S2 R02 将墓门字幕上移 64 个 1080p 参考像素，起步后移并加入第五枚可选幸运草。入墓先查三旋纹刻石，再查鞋印，两项各写一条 Satchel Note。R01 成功过门后先给妮芙门前背影，再切到她从画面左侧踏进石廊、望向右侧。[S2 R02 回报](../ForDesignScreenShot/2026-12-11_for-s2-tomb-approach-r02/README.md)

| 镜头 | 制作决定 | 实机版本 |
| --- | --- | --- |
| 门外 | 从背影 U2 起稿，采用负责人手调大小与摆位。较大较快的绿光试版回退，保留较缓的 v3 循环。旁白落在左侧天空。 | 无字 v3，1280 × 720、24 fps、58 帧。1080p 旁白中心 (415,220)。 |
| 石廊 | 保留原作者参考中的巨石与妖火元素。以 R02 U3 的低顶、不规则石板和门光塑造石廊。人物取 U1 试摆、修回靴底并采用负责人高度。近景石 U4 分片合成，v7 采用负责人补线、左侧叠石与右中斜石。 | 无字 v7，2560 × 1440。1080p 旁白中心 (1380,366)。 |

“A cold light shone beneath the hill.” 接 “Her footsteps echoed down the passage.”，从看见冷光转到听见脚步。字幕使用 Unity 的 Fondamento 与浅金材质。编辑源、无字媒体与带字定位稿见[两镜资产记录](../MJ_ref/Slideshow/S3_Threshold_v1/README.md)。

## 2. 场景、声音与实机

Ch2_S3_ThresholdStory 独立加载，S2 和 Core 保持载入。两页各 4.4 秒，含 0.4 秒入场淡化。洞外配乐收声后，《Threshold of the Cairn》以 1.5 秒渐入至 0.30，跨镜连续播放，出场用 0.4 秒收声。故事播放时隐藏玩法 HUD 并锁住移动，卸载后显示现有预览结束页。

三条路线均保留两条 Note、余额 5 与五个已领取 ID。自然、翻页和镜间 Esc 均只出现一次结束页，释放旧键后新按 E 返回菜单。报告记录零新增 Console 错误及异常，另有视频时间戳校正和色彩主色缺失警告。十秒解码超时回退、独立构建、其他视频后端与从开场起完整跑关待验证。[工作站报告](../ForDesignScreenShot/2026-12-12_for-s3-threshold-story-r01/S3_Threshold_Story_R01.md)

## 3. 可操作石廊接续

既有灰盒长 48u，发簪约在 x≈6，双人涂鸦在更深处。建议从左侧暖光中的落点交回操作，沿连续步道向右找到低处发簪。入口落石时机、恢复操作节奏，以及发簪调查触发的回忆和铁十字反馈，仍按负责人决定推进。[石廊规格与开场提案](CH1_SCENE_PLAN.md)
