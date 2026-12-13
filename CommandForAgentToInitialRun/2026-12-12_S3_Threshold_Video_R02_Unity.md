# S3 入墓 R02 · 门外视频复测

**2026-12-14　检查已合入[第一节 R01](2026-12-14_S3_Corridor_Section1_R01_Unity.md)第 2 节**。保留原要求追溯。只执行新单，旧出口只作接入前对照。

2026-12-12 · TheFairyHill2D 工作站。设计端已替换单个运行视频，待工作站接单复测。范围限本次视频。可操作石廊另行实施。

读工程 AGENTS.md、[Unity 工作规则](../TechnicalArt/UNITY_AGENT_RULES.md)、[原报](../ForDesignScreenShot/2026-12-12_for-s3-threshold-story-r01/S3_Threshold_Story_R01.md)和[新旧 SHA、编码与离线证据](../TechnicalArt/unity_drop/2026-12-12_S3_Threshold_Video_R02/README.md)。工作站核对时 HEAD 454a8a2，R09/R10 等本地工作保留。先查现场、Git 状态和未保存场景。勿重建或回退。

1. 确认 Assets/_Project/Art/Storyboards/S3_Threshold/S3_01_Threshold_Exterior_v3.mp4 为 C493E9D7…，GUID b1edfe2ce0729a942bd613786aea8db5。若一致只刷新并对该视频 Reimport。若仍是 4FE9FAF1… 可从上方 R02 包同路径复制。若为第三版，保留并回报差异。保护原 .meta、洞内 v7、音乐和故事数据。
2. 记录本次 Editor.log 起点。在实际 Windows 工程从 S2 完成两调查并过门，自然播放跨 57→0，查看首帧、循环、绿光与暖坡颜色、字幕、洞内切换和音乐，再走翻页和镜间 Esc。三路仍各到预览结束一次，松键后新按 E 能回菜单。记录是否还出现指向这条 MP4 的 Color primaries 0 和 Unexpected timestamp，分清历史和新增日志。
3. 如仍有问题，保留新日志与导入设置，排查实际播放源。不要过滤警告、改全局设置或改动玩法。若有明显色偏或无法播放，确认目标仍为 R02 后可从 R01 共享包同路径回退并记录原因。
4. 回传 Docs/S3_Threshold_Video_R02.md 和 Docs/References/S3_Threshold_Video_R02/ 下的 Console、门外、切镜截图与必要片段。记录 SHA、导入、实测和未验证项。无需另发任务单或推送。
