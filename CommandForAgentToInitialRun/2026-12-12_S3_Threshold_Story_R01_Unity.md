# S3 入墓两镜 R01 · 工作站 Unity 执行单

**收尾补充（2026-12-12）。** 已收到 Play Mode 回报。请核对当前分支和远端差异，按工程规则提交并推送本轮 Unity 改动及实测资料。工作区里跨轮改动较多，按经核对的依赖选取提交内容，保留其他人的本地修改。按工程 `.gitattributes` 对本轮视频和其他受管二进制核对 Git LFS 指针与本地对象，完成 Git 和 LFS 推送。回报分支、远端提交 SHA、LFS 上传和验证结果，以及尚留在本地的依赖或冲突。

2026-12-12，项目 TheFairyHill2D。负责人采用洞内手修 v7。请在当前 Unity 工程将 S2 成功过门接到独立故事 Scene，实机核对后回报。设计端已核对共享运行素材，尚待工作站实施。工程 HEAD 核对为 `47ba479`，工作树含本地修改，开工按实际 Editor、Git 和保存场景核对。先读工程 AGENTS.md、[Unity 工作规则](../TechnicalArt/UNITY_AGENT_RULES.md)和[幻灯片制作规则](../TechnicalArt/SLIDESHOW_PRODUCTION_RULES.md)。[上一轮 S2 实机回报](../ForDesignScreenShot/2026-12-11_for-s2-tomb-approach-r02/S2_Tomb_Approach_R02.md)保留为回归基线。

## 场景与收尾

1. 从 `TombEntranceSequence.EnterDoorway()` 现有的成功过门分支进入。保留先调查石上三旋纹、再查鞋印、两次写入 Note 的门槛。门外只可触发一次。保持当次冒险的两条记录、幸运草余额和拾取状态。
2. 参照工程中已跑通的 `Ch2_S2_TombApproachStory` 接法，建立并注册独立故事 Scene，建议名 `Ch2_S3_ThresholdStory`。隐藏玩法 HUD、锁住角色和调查输入。第一镜是入墓动作后的叙事切镜，画中女孩站在门前，第二镜才见她进入石廊。此前森林到 S2 的故事 Scene 继续负责原路线。
3. 本轮做到入墓两镜。可操作石廊及首个线索另轮设计。把现有预览黑底结束页移到第二镜之后，沿用原有 E 返回主菜单逻辑。自然结束、翻过末镜及 Esc 跳过走同一出口，卸载故事 Scene 一次。进入或跳过的同一次按键须释放，才能触发结束页返回。

## 素材、字幕与声音

从[共享运行素材包](../TechnicalArt/unity_drop/2026-12-12_S3_Threshold_Story_R01/Assets/_Project/Art/Storyboards/S3_Threshold/)复制两份无字素材到工程同构目录。带字参考供对位，正文和导航由 Unity 各绘制一次。

| 顺序 | 运行文件及画面 | 旁白与稳定帧对位 |
| --- | --- | --- |
| 01 门外 | `S3_01_Threshold_Exterior_v3.mp4`，1280 × 720，24 fps，无声，约 2.42 秒。保持原速循环和现有女孩大小。准备好首帧再淡入。 | **A cold light shone beneath the hill.** 正文中心在左起 21.6%、上起 20.4% 的天空，720p 约 (277,147)。[带字幕 v4](../MJ_ref/Slideshow/S3_Threshold_v1/S3_01_caption_review_v4.mp4) |
| 02 石廊 | `S3_02_Tomb_Corridor_v7.png`，2560 × 1440，静帧整幅展示，含负责人手修黑线、左右新增石片和女孩。 | **Her footsteps echoed down the passage.** 正文中心在左起 71.875%、上起约 33.9% 的右侧石檐，1080p 为 (1380,366)。[带字幕 r05](../MJ_ref/Slideshow/S3_Threshold_v1/S3_02_corridor_caption_review_r05.png) |

两镜以 16:9 有效画幅定位。使用现有 Fondamento、36 号参考字号、浅金正文和共用 underlay，右下角沿用原有 NEXT / SKIP 导航。先按项目基准每镜展示约 4 秒、镜间交叉淡化约 0.4 秒试播。门外以 v3 源视频表现绿光，不再另加闪烁。成功过门时沿用目前洞外曲收声，过渡中渐入工程已有的 `Assets/_Project/Audio/Music/Chapter_II/S3_TombCorridor_BGM_v1_loop.ogg`（Threshold of the Cairn）。两镜间连续播放；快速跳过及返回菜单时也要检查音源交接。

## Play Mode 与交付

在实际工程从 S2 走一遍未调查、只查刻石、两条 Note 齐备的情况。核对已有余额和拾取状态，记录过门前后数值。自然播完、手动翻过末镜、镜间按 Esc 三条路线分别留证。特别看门洞循环接缝、第一帧、两处正文位置、右下提示、音乐有无重启、结束页只出现一次以及按 E 返回主菜单。

在 1920 × 1080、1280 × 720 各留两镜稳定帧，附播放时场景 Hierarchy、退出时的 Scene 列表与一段带声原速实录。工程报告写入 `Docs/S3_Threshold_Story_R01.md`，证据放 `Docs/References/S3_Threshold_Story_R01/`。列明实际改动、编译和 Console 结果、实测及未测项，交负责人试玩。
