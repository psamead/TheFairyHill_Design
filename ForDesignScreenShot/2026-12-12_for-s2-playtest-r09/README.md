# S2 试玩 R09 · 负责人反馈

**工作站已回报。** [原报](S2_Playtest_R09.md)及 47 份证据已从工程 Docs 复制并逐份核对 SHA-256。原报中工程路径以 Unity 仓为准。[站位对照](References/S2_Playtest_R09/Pose_comparison_1920.png) · [自然路线](References/S2_Playtest_R09/Natural.mp4) · [后续 R10 反馈](../2026-12-12_for-s2-playtest-r10/README.md)。下文保留试装前记录。

2026-12-12，负责人在 Unity Editor 试玩后提供三张截图。以下按收到的顺序列出。原图以原始尺寸复制，逐份核对 SHA-256 一致。时长与改法依照负责人文字反馈。工作站接续见 [R09 执行单](../../CommandForAgentToInitialRun/2026-12-12_S2_Playtest_R09_Unity.md)。

| 来图 | 位置 | 本轮反馈 |
| --- | --- | --- |
| [2.PNG](01_shoeprints.png) | S2 门前，地面橙圈 | 调查时鞋印金光从 1 秒延至 2 秒。 |
| [3.PNG](02_old_tomb_door.png) | 森林出口后的到达过场 | 移除无人墓门静帧。过门后带妮芙背影的动态绿光仍在 S3。 |
| [4.PNG](03_stone_pose.png) | S2 刻石前，红圈 | 按 E 时试用背对观众、朝向刻石的姿势。必要时再用 Midjourney。 |

## 背身试排

[交互预览](../../TechnicalArt/S2_Stone_R09/index.html)可切换同一位置的侧身和背身。按 E 或点试播，先显示 0.4 秒侧身作为对照，再演示 2.4 秒背身并恢复。预览开头的对照时间只供看片。滑杆用于检查遮挡，范围独立于游戏的交互距离。

[默认画面](../../TechnicalArt/S2_Stone_R09/stone_back_r01.png)中，妮芙位于 x=22.65，刻石标记位于 x=23.65。披风在刻纹左侧。移至 x=23.65 时背影挡住刻纹，右侧 x=24.75 的镜像也能露出图案。首轮建议以双脚原地转向为准，正中遮挡留给实机对照。现有立绘是微侧背影，尚无独立低头动作。

背景采用 [R03 分层](../../TechnicalArt/unity_drop/2026-12-07_S2_R03/Assets/_Project/Art/Backgrounds/S2_TombEntrance/R03/)和工作站 Assets/_Project/Art/Backgrounds/S2_TombEntrance/ 的 [R05 路沿草](../../TechnicalArt/S2_Stone_R09/09_verge_r05.png)。侧身取[静态 v3](../../TechArtAsset/Characters/Niamh/Niamh_side_static_v3.png)，背身取[已有 U2 透明人物](../../MJ_ref/Slideshow/S3_Threshold_v1/S3_01_Niamh_back_standing_U2_cutout_v1.png)。本轮沿用原图，未新生成。已在浏览器查看左右及正中站位，按 E 可恢复。Unity 运行时的角色切换、鞋印时间和过场路线待工作站验证。
