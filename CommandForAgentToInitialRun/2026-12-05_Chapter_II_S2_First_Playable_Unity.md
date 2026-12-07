# 第二章 S2 古墓入口首段试玩 R01

负责人已认可镜头预览，工作站可开始本轮分层搭景与试玩。共享仓路径以下均相对 ShareWorkFolder。工作站负责 TheFairyHill2D 的实施和 Play Mode 回报。

## 接单与完成条件

请在工作站实际打开的 TheFairyHill2D 工程完成搭景、编译、Play Mode 试玩和证据回传。开始前记下工程 HEAD 与工作区状态，查看森林场景及 Builder 的现有修改；沿用常驻 Core 的妮芙、相机、HUD 和 AudioListener。重建前把已有人工调整保存到布局。素材已预置，场景接入与实机检查由本轮执行。

## 素材与范围

设计端已将本轮十张 PNG 放入 TheFairyHill2D 的 Assets/_Project/Art/Backgrounds/S2_TombEntrance/ 并逐文件核对。共享来源为 TechnicalArt/unity_drop/2026-12-05_S2_TombEntrance_R01/。工作站直接使用工程内素材。章封用 Chapter_II_placeholder_r01.png。九张关卡 Sprite 均为 3392 × 1408 同画布，按以下顺序从后往前排：S2_L0_Sky_v12、S2_L1_Ridges_extension_r01、S2_L1_Ridges_v12、S2_L2_Mound_v12、S2_L2b_DoorGlow_v12、S2_L3_Walk_v12、S2_L3b_Shoeprints_v12、S2_L3c_CarvedStone_v12、S2_L4_OakGrass_v12。文件扩展名都是 .png。人物置于刻石与近草之间。门光已含负责人手绘层。

沿用森林关卡的 SpriteRenderer、相机和布局数据制作方法。九张导入 Sprite (2D and UI) / Single，统一中心 pivot、PPU、变换和 Full Rect，导入最大边至少 4096。先让九层锁定相对位置，复核与共享仓 TechArtAsset/Scenes/S2_TombEntrance/2026-12-04_chapter2_opening/S2_TombEntrance_U4_layers_v13.png 对位，再布走面与触发区。保存现场调整到本关布局，重建 S2 时可复现。参考同目录 S2_TombEntrance_v12_camera_preview_r01.mp4 核对画面阅读顺序。

负责人已确认 U2 远山延展预览。同目录 S2_L1_Ridges_U2_parallax_preview_r01.mp4 用于视差对照。只让 extension 层随镜头水平移动，初值为相机位移的 +0.176（屏幕中约为近坡速度的 82%），其余层保持初始相对位置。按真实相机起点记录偏移基准，左右折返、停步和到达边界时检查树后与墓丘轮廓，确保没有空洞或滑动接缝。运行时按实际构图微调并回报所用系数。

## 工作站实施

1. 在 Ch1_S1b_ForestPath 沿用破墙后路线和现有 E 出口。当前 ChapterSceneExit 设置 returnToMenu，LevelInfo.nextLevelScene 指向 MainMenu。两处改接新 S2，更新旧英文回菜单提示及会重建该配置的工具。检查新场景已登记、出生点有效。从出口进入时显示一次占位章封，随后淡入 S2 左侧并恢复控制。
2. 按现有角色比例设置走面与相机边界，跑、走、停步时脚底贴住亮土。镜头自然露出刻石、七枚鞋印与门槛。以 v13 成画定位置，鞋印已经移到刻石前通向门槛。沿用当前输入、跨场状态和幸运草计数。
3. 在鞋印可见处提供 E 蹲看与返回控制，可暂用英文 “Small shoeprints lead inside.”；刻石允许跳过，靠近可查看 “Three spirals are cut into the stone.”。门洞作为本轮终点，走入后淡出并给可返回菜单的临时英文结束提示。S3 后续单独接入。
4. 在 Play Mode 自然通过森林破墙、出口、章封和 S2，验证快速重复按 E、查看后走开、跳过刻石也能到门槛。检查章封期间输入、重入出生点、镜头边缘、鞋印可见性及门洞青光与 v12 的明暗关系。

## 回报

在 Unity 工程 Docs/References/S2_First_Playable_R01/ 保存连续实机 MP4、章封/鞋印蹲看/门槛截图，报告写入 Docs/S2_First_Playable_R01.md。列出工程提交、场景与出生点、操作步骤、实测通过项、异常与未测项。设计端收回实机证据到 ForDesignScreenShot/2026-12-05_for-s2-first-playable/。以同一 Game View 比较入场、第一枚鞋印与门槛三处，记录人物比例、提示遮挡和光色，再由负责人看样。

## 录像与一次回执

在工作站实际 Game View 开始录制，连续保留森林破墙后恢复操控、按 E 离开、第二章章封、S2 入场、走近刻石、蹲看鞋印、恢复行走及进入青光门槛的全过程。以上述交互位置为准，镜头随实际输入移动。交付可播放的 S2_First_Playable_R01.mp4，记录实际分辨率及帧率。另行验证跳过刻石的路线与折返，不必拼入主录像。两段设计端预览仅供比对。

全部完成后，在工作站 Codex 对话一次回执：附实机 MP4、原尺寸截图与报告的可打开路径，列出实现的场景、验收结果、Console 新增问题和待负责人看样项。若某一步在实际工程受阻，写明最后走到的节点、错误及已有证据。
