# 妮芙的银灰瞳 · R12

<!-- N17-review -->
**2026-12-22　后续状态**　[N15 已发布](../../../../../../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/02_Publish.md)，[N16](../../../../../../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/S3_Section2_N16.md) 穿门回主菜单。R12 设计已确认，[N17 已接入与分段复测](../../../../../../ForDesignScreenShot/2026-12-22_for-niamh-silver-eyes-n17/References/Niamh_SilverEyes_N17/Feedback.md)。工作站后两轮未发布，N17 银灰瞳实机效果获负责人认可。[新版总览](../../../../../../StoryDesign/N17_REVIEW_2026-12-22.md)。下文保留当时状态。
<!-- /N17-review -->

2026-12-22　N16 试玩反馈后的设计修订，待看样。 [六镜对照](index.html) · [静态对照](Niamh_Silver_R12.png) · [旧稿](../../R05/Eyes/index.html) · [N16 实机记录](../../../../../../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/S3_Section2_N16.md)

| 镜头 | 整幅新版 | 分层母版 |
|---|---|---|
| 序章草地与 ASTRAY | [OP01](OP01_meadow_eye_v3.png) | [PSD](OP01_meadow_eye_v3.psd) · [PhotoCraft](OP01_meadow_eye_v3.pcraft) |
| 村口追跑 | [OP03](OP03_chase_eye_v3.png) | [PSD](OP03_chase_eye_v3.psd) · [PhotoCraft](OP03_chase_eye_v3.pcraft) |
| 托付铁十字 | [FP01](FP01_cross_eye_v3.png) | [PSD](FP01_cross_eye_v3.psd) · [PhotoCraft](FP01_cross_eye_v3.pcraft) |
| 画簪 | [HM02](HM02_paint_eye_v3.png) | [PSD](HM02_paint_eye_v3.psd) · [PhotoCraft](HM02_paint_eye_v3.pcraft) |
| 戴簪 | [HM03](HM03_wear_eye_v3.png) | [PSD](HM03_wear_eye_v3.psd) · [PhotoCraft](HM03_wear_eye_v3.pcraft) |

五张 v2 PNG 已按 SHA-256 核对工作站 Assets/_Project/Resources/S3Section2 中同名贴图。旧稿保留。OP01 草地和章卡共图，章卡预览按原亮度 64% 模拟稳定停帧。后续如接入，两处继续共用，勿将暗幕和文字烘进素材。

用 OP01 局部做银灰色参考，沿用原画笔触。在 PhotoCraft 只选妮芙眼层，压低中间调与偏白的下沿，保留细小反光。没有重画人物。FP01 另有奥伊芯咖啡色眼层，保持不动。[曲线与导出](build.ps1) · [分层检查](check.json) · [逐像素核对](verify.cjs) · [结果](verified.json)。各图改动区域内原 G 值在 81–224 的样本平均 G 值降幅在 19.6%–21.1% 之间，仅用于本批比较。眼层边界外及透明度变化均为零。重开 PSD 核对图层名、顺序、类型、尺寸及合成 RGBA。设计端未更换 Unity 贴图、派单或推送。
