# 2026-12-14 · 石廊第一节 R02 银簪实机核对

**2026-12-15　已并入 [R03](2026-12-14_S3_Corridor_Playtest_R03_Unity.md)，不再单独执行。**

The Fairy Hills · Unity 工作站 Codex · 美术验收。负责人已选定 [v3](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-14_hairpin_r05/README.md)，设计端已预置贴图。承接[第一节 R01](2026-12-14_S3_Corridor_Section1_R01_Unity.md)与[实录](../ForDesignScreenShot/2026-12-14_for-s3-corridor-section1-r01/README.md)。本轮只核对发簪，R01 记录不变。

1. 先读工程 AGENTS.md、Docs/AI/UnityProjectContext.md 和共享 TechnicalArt/UNITY_AGENT_RULES.md。预置时 main 为 e2b8e22，关卡和素材是本地工作，保留已有改动和未保存手调。检查 Git、场景和播放状态。无需重建场景、重做 R01 基线推送或推送 LFS。
2. `Assets/_Project/Art/Backgrounds/S3_TombCorridor/Hairpin.png` 已换为 960 × 480 透明图，SHA-256 `5F0431337F88C51A9105883B48BC55EBC620A97621359B7D45268A2F5312C9FD`。GUID `8acce2c2fd524db43b90093b5d26cc8e`。匹配就直接使用，必要时仅重导此图。若缺失用[共享包](../TechnicalArt/unity_drop/2026-12-14_S3_Corridor_Hairpin_R02/README.md)补齐，遇不同手修版先记录差异。ArtSource/S3_TombCorridor 已存新旧两版，勿用旧 Hairpin.svg 覆写。
3. 在原工程 Play Mode 从 S2 进石廊，检查 x≈23.8 地面红花可辨、簪尖贴地、暖闪落在花心，按 E 拾取后地面图与闪光消失。回忆第一页应显示同一银簪，无动态暖闪、无变形裁切，保留 “One petal was always shorter.”。第二页、返回位置与一次性拾取照旧。核对自然结束和 Esc 跳过，记录短瓣是否看得清。发现问题留图，不改剧情、角色、时长或玩法。
4. 请在 Docs/S3_Corridor_Hairpin_R02.md 回报文件、GUID、实测路径、新增 Console 事件与未验项。地面、暖闪、第一页特写及返回画面放 Docs/References/S3_Corridor_Hairpin_R02/，同步工作站进度。仅在 Unity 仓回报，待负责人试玩。
