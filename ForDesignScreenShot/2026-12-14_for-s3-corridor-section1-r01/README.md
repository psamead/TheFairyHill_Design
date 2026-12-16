# 2026-12-14 · 石廊第一节 Unity R01

[53 秒连续实录](References/S3_Corridor_Section1_R01/Corridor.mp4) · [石廊工作站原报](S3_Corridor_Section1_R01.md) · [视频复测原报](S3_Threshold_Video_R02.md) · [原执行单](../../CommandForAgentToInitialRun/2026-12-14_S3_Corridor_Section1_R01_Unity.md)

从工作站 TheFairyHill2D/Docs 收回两份原报及原始 References 共 66 个文件，逐件比对 SHA-256。原报中 Assets、ProjectSettings 与 ArtSource 链接须在 Unity 仓打开。工作站报告推送前置基线 e2b8e22834536600642fa680988d4106414e8597，石廊新实现保留在工作站本地。待负责人试玩。

| 实录时间 | 审看点 |
|---|---|
| 约 24 秒 | [门光](References/S3_Corridor_Section1_R01/escBgate.png)、关门全黑、[缝隙光下停步](References/S3_Corridor_Section1_R01/escBstill.png) |
| 约 31 秒 | [回头](References/S3_Corridor_Section1_R01/escBlook.png)、[蓝火与随身光](References/S3_Corridor_Section1_R01/escBfire.png)、[远离门口](References/S3_Corridor_Section1_R01/escBseven.png) |
| 约 39 秒 | [拾取](References/S3_Corridor_Section1_R01/escBprompt.png)、[木簪占位](References/S3_Corridor_Section1_R01/escBmemory1.png)、[临时回忆](References/S3_Corridor_Section1_R01/escBmemory2.png)、原地返回。另见[银簪试稿](../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-14_hairpin_r05/README.md)，尚未接入 |
| 约 48 秒 | [宽沟](References/S3_Corridor_Section1_R01/keysDwide.png)、落地到终点、松开再按 E 回菜单 |

三次均由真实 Editor 从 S2 开始，预置森林进度，用临时键盘事件驱动。[自然播放](References/S3_Corridor_Section1_R01/naturalC.log) 保留两份 Note、十字、脉冲、余额 5 和五个拾取 ID。[手动推进](References/S3_Corridor_Section1_R01/keysD.log) 测过两道隐板双向脱出、漏拾折返、跳过回忆和重开清空。[镜间 Esc](References/S3_Corridor_Section1_R01/escB.log) 没跳过随后的封门。

门外视频两条解码消息在新日志均未出现。[Console 快照](References/S3_Corridor_Section1_R01/Console.json) 有 1 错误、5 警告。[事件](References/S3_Corridor_Section1_R01/Console-events.json) 记录刷新时检查请求超时，重试成功。另有三次账号 API 警告、一次临时音频探针警告和一条原有警告。工作站未见编译错误或玩法异常。未验证独立包、其他宽高比、第一章连续跑入 S3 或鼠标导航。画面、手感和混音待试玩。
