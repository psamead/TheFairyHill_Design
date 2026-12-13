# 石廊第一节 R01 · 工作站取材

2026-12-14　[唯一执行单](../../../CommandForAgentToInitialRun/2026-12-14_S3_Corridor_Section1_R01_Unity.md) · [原图和原始下载名](../../../MJ_ref/Scenes/S3_TombCorridor_v1/README.md) · [校验清单](SHA256SUMS.txt)

共享包下的 Assets/_Project/Art/Backgrounds/S3_TombCorridor/Source 对应 Unity 同名目录。设计端检查时工程没有该目录。包内五张均从 MJ_ref/Scenes/S3_TombCorridor_v1 原样复制，SHA-256 逐一通过。先推工作站基线，再核对现有资产，缺少才复制，保留已有 .meta。若 Unity 不需要把母图导入，可在工程的美术源目录留母图，只导入同源切片。保留原比例，不把整条墙压到一屏。

| 来源 | 尺寸 | 用途 |
|---|---|---|
| S3_gate_frame_r01_U3_download_v1.png | 3584 × 5376 | 横梁与右柱 |
| S3_L2_wall_r01_U3_download_v1.png、S3_L2_wall_r01_U1_download_v1.png | 7616 × 2560 | 入口暖墙与深处冷墙 |
| S3_L3_floor_r01_U3_download_v1.png、S3_L3_floor_r01_U4_download_v1.png | 9792 × 1984 | 短板与长板 |

[点光脚本](../../S3_Corridor_R06/S3CorridorLights.cs)单独取用。工程已有 F_prop_cross_v2.png 和 OP03_U1_duo_layout_v6.png。U2 门框留作参考，不入本轮包。五张母图只经共享网络交付，不随本次 Git 推送上传。
