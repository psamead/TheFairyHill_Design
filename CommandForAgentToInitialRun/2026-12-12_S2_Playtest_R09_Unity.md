# S2 试玩 R09 · 林边单镜、背身读石与两秒鞋印金光

**派发后状态**　工作站已回传 R09。[原报与证据](../ForDesignScreenShot/2026-12-12_for-s2-playtest-r09/README.md) · [后续 R10 执行单](2026-12-12_S2_Playtest_R10_Unity.md)。以下保留派发时要求。

2026-12-12，供 TheFairyHill2D 工作站 Codex 实施、负责人试玩。**待工作站接单。** [三张原图与反馈](../ForDesignScreenShot/2026-12-12_for-s2-playtest-r09/README.md)和[背身设计试排](../TechnicalArt/S2_Stone_R09/index.html)已备。前轮依据为 [S2 到达 R02](2026-12-11_S2_Tomb_Approach_R02_Unity.md)、[调查 R07](2026-12-09_S2_Playtest_R07_Note_Images_Track_Glow_Unity.md)、[收集 R08](2026-12-09_S2_Playtest_R08_Shamrocks_Unity.md)及 [S3 入墓 R01](2026-12-12_S3_Threshold_Story_R01_Unity.md)。本轮只改下列三处。

设计端只读核对时，Unity main 为 454a8a2，R01 实现为 2f9e744。现场已有 Core、主菜单、字体、序章、村门音频及文档等改动。按工程 AGENTS.md 和设计仓 TechnicalArt/UNITY_AGENT_RULES.md 核对实际工作树和 Editor 未保存项，保护手调值，使用工作站实际工程。设计端已备预览与源图，Unity 接入由工作站完成。

## 1. 森林出口只放林边一镜

[图 3](../ForDesignScreenShot/2026-12-12_for-s2-playtest-r09/02_old_tomb_door.png)拍的是 Ch2_S2_TombApproachStory。把 Assets/_Project/Data/Storyboards/S2_TombApproach_v8.asset 的 frames 中整项 02_TombDoor 连同该页旁白、4.2 秒停留一并移出播放列表。保留旧原图供归档。唯一一页 01_ForestEdge 仍用 “Niamh followed the path out of the woods.”、3.6 秒与现行排字。结束后直接接第二章章封，再回到原坡脚。

ChapterSceneLoader.PlayTombApproach 已按末页计算森林音乐的 2 秒收尾。复核单页自然结束、提前翻页、Esc 时音乐及时收束，画面连续，章封只出现一次。保留 S3_Threshold_R01.asset 的同句 “A cold light shone beneath the hill.”、背影绿光 v3、洞内 v7 与配乐。过门后再见到这句旁白。

## 2. 按 E 读三旋纹时试用背身

[图 4](../ForDesignScreenShot/2026-12-12_for-s2-playtest-r09/03_stone_pose.png)为原侧身。[背身试排](../TechnicalArt/S2_Stone_R09/stone_back_r01.png)只供对位。请从设计仓复制[妮芙背面静立 U2 透明 PNG](../MJ_ref/Slideshow/S3_Threshold_v1/S3_01_Niamh_back_standing_U2_cutout_v1.png)作独立单张 Sprite。原件 2526 × 4526，SHA-256 为 6092691334A7DABF2D1092414EE7056D43DC4074716375B114DD4E140A2624DD。沿用工程的角色导入与材质设置，按游戏显示尺寸控制导入分辨率。可按现有 Resources/Niamh/CrossRaisedStory 的加载方式另存为 StoneInspectionBack。取双靴接地点之间为轴心，横向约在原图 56%，按实际可见轮廓对齐。人物高约 2.1u，在 1080p 约 210 px。

- 在 TombEntranceSequence.InspectRoutine 的读石分支，和 “Three spirals are cut into the stone.” 同时切换背身，沿用 2.4 秒观察时间，随正文收起恢复原朝向与动作。保留首次显印和提示音、完成后写入第一条 Note 的时机。重复读石也能转身。
- 可参照 NiamhMotionV8Presentation 的举十字架整姿切换，保存和恢复各部件可见性。原地站稳，刻石在右时用原图，在左时按需水平翻转。依石头相对位置决定朝向，计入父级翻转。居中时按进入方向稳定取向。退出、场景禁用或中断时恢复，避免残影、双人、消失或误触发十字架。
- 这是单张背身试装。先以原站位和脚底为准，保持角色碰撞、调查范围、镜头与石头位置。x≈22.65 时能露出三旋纹，正对 x≈23.65 时披风会遮住刻纹。请从实际可交互范围内的左侧、正中、右侧留对照，记录角色 x，供负责人判断。网页滑杆仅供构图试验。

## 3. 鞋印金光改为 2 秒

[图 2](../ForDesignScreenShot/2026-12-12_for-s2-playtest-r09/01_shoeprints.png)指向地面鞋印。将 TombEntranceSequence.FlashTracks 的 duration 从 1f 调至 2f，沿用现有归一化明暗曲线、颜色和轮廓。按 E 后先显示 “Small shoeprints lead inside.” 0.65 秒，站立看鞋印发光 2 秒，收光后再走现有 2.4 秒低头俯身、停留与直起。正常速度下从显示正文到调查完成约 5.05 秒。保持输入锁和松键规则。完成后写第二条 Note，开放门槛。

## 实机回传

1. 从森林出口连续走到章封和坡脚，检查自然、翻页和 Esc 三路。完整路线继续到读石、鞋印、过门、S3 两镜及原预览结束页。带入的幸运草余额、拾取 ID、两份图文 Note 须连续保留。仅读石仍不能过门。
2. 复查重复调查和长按 E，背身结束可正常走跑，鞋印调查仍为侧身俯看。记录正文出现、金光起止、俯身开始和恢复操作的时间点，给出实测发光时长。核对 1920 × 1080 与 1280 × 720 的落脚、朝向、石纹可见度及字幕。
3. 回报写入工程 Docs/S2_Playtest_R09.md，原速带声录像、背身与恢复对照、鞋印发光和俯身截图放 Docs/References/S2_Playtest_R09/。写明实际改动、编译和 Console、实测路线、未验项及待负责人决定的遮挡问题。
