# 里世界火获得卡 R01

2026-12-19　负责人已认可 v2。工作站已接入 Unity 并回传，待负责人试玩。仅首次获得卡使用此静态图，场景火与 HUD 小图仍用 R09 的 Wisp。低透明度边缘由专用材质处理。[运行证据](../../../../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r10/README.md)。

[预览](../../../../ForDesignScreenShot/2026-12-19_for-s3-corridor-r09-feedback/fire_v2.html)　[透明图](OtherworldFire_Card_R01_v2.png)　[PhotoCraft](OtherworldFire_Card_R01_v2.pcraft)　[六层 PSD](OtherworldFire_Card_R01_v2.psd)　[附录 B 与 Prompt 集第 7 章](../../../../TechnicalArt/OtherworldFire_Card_R01_v2.docx)

沿用[原图和四格](../../../../MJ_ref/Scenes/S3_TombCorridor_v1/Playtest_R03/README.md)中的 S3_blue_fire_B_r01_U3_download_v1.png、S3_blue_fire_C_r01_U3_download_v1.png。SHA-256 均已对照。未新增 MJ 任务。

PhotoCraft 0.5.0 将两张原画各自等比重采样到 600 × 900，用反选暗部蒙版提取火焰（色阶 98，容差 26）。1024 方形透明画布上以 C 的白芯与卷尖为主体，83% 放在 (485,520)，B 水平翻转，76% 放在 (517,444)，限制红绿输出到 63、205。下方四层由两张火形着色后高斯模糊，半径从内至外 13、14、40、90 px。无框、无字。

v1 为浮点不透明度试稿，PSD 存储时有微小量化差异。v2 按 PSD 精度统一，重开两份文件后核对六层名称、次序、像素类型、边界和显隐。各自导出 PNG 的 SHA-256 均为 FDF6CF34E5372F86F780BDEC11B3295794DA6D087BEE88ACB8493B9A36987FFA。

**2026-12-19　v2 获得卡设计已认可。** 已随 [R10](../../../../CommandForAgentToInitialRun/2026-12-19_S3_Corridor_Playtest_R10_Unity.md) 交付，原工程已回传，效果待负责人试玩。
