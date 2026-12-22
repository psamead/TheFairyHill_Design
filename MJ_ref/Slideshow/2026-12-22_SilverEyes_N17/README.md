# 妮芙的银灰瞳　试色提示词与分层复核

2026-12-22　美术、制作和 Agent 复用记录。[人读图解](../../../TechnicalArt/妮芙的银灰瞳与局部试色_附录B与提示词第7章_N17_2026-12-22.pdf) · [本轮总览](../../../StoryDesign/N17_REVIEW_2026-12-22.md) · [开发核对](../../../TechnicalArt/N17_UNITY_REVIEW_2026-12-22.md)。R12 是石廊组的银灰瞳设计稿，N17 是工作站换图回传。范围截至 N17。负责人已认可银灰瞳实机效果。

## 1　只调妮芙的眼睛

[N16 六处截图](../../../ForDesignScreenShot/2026-12-22_for-s3-section2-n16-feedback/README.md)中，章卡已换对图，画簪、戴簪和铁十字近景却仍有大块亮白。远景追跑又很容易被压成黑点。保留小反光和下沿明暗差，比较同一位置的眼睛与脸颊。避免用整图曝光压暗背景和奥伊芯的棕瞳。

**ImageGen 实发记录**　2026-12-22。[460 × 252 局部](../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R05/Eyes/OP01-2.png) → [试色色样](OP01_silver_reference_ImageGen_v1.png) · [实发英文](OP01_ImageGen_submitted.txt)。透明背景关闭，未记录具体模型版本。色值仅供试色，不要求把游戏内的眼睛填成两个色块。本轮银灰眼没有用 MJ 重生整图。

```text
Local recolor of this exact 460x252 crop of an illustration for a game, used as a paint swatch reference. Keep this same very close crop and the same eyes in the same position. No text. Change only the two pale irises from chalky white to moderately darker, soft, muted silver grey. Upper half shadow pewter, medium neutral cool soft silver grey midtone around #82858A and lower half light softly reflective silver grey about #9CA0A5. Retain the quiet pale quality and the original iris brush shapes, preserve the tiny white reflection points, don't invent a black pupil. No glow, no blue hue. Leave all original ink strokes, dark eyelashes, whites of the eyes, skin and golden hair exactly as is.
```

**正式改图**　[R05 分层源](../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R05/Eyes/index.html) → [R12 曲线](../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R12/Eyes/build.ps1) → [六处对照](../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R12/Eyes/index.html)。只动妮芙眼层，保留上睫毛、发丝和微小高光。核对旧稿与导出的差，重新打开 PSD 看合成与层序。OP01 共用在正文与章卡，稳定停帧亮度 64% 属于播放。FP01 的另一层保持奥伊芯咖啡色。

| 整幅 v3 | 变化像素 | 眼框外变化 | 中间调 G 降幅 |
|---|---:|---:|---:|
| [FP01](../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R12/Eyes/FP01_cross_eye_v3.png) | 3945 | 0 | 21.1% |
| [HM02](../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R12/Eyes/HM02_paint_eye_v3.png) | 38563 | 0 | 20.8% |
| [HM03](../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R12/Eyes/HM03_wear_eye_v3.png) | 12622 | 0 | 20.9% |
| [OP01](../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R12/Eyes/OP01_meadow_eye_v3.png) | 2114 | 0 | 20.1% |
| [OP03](../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R12/Eyes/OP03_chase_eye_v3.png) | 264 | 0 | 19.6% |

[检测程序](../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R12/Eyes/verify.cjs) · [设计端数值](../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R12/Eyes/verified.json) · [工作站复查](../../../ForDesignScreenShot/2026-12-22_for-niamh-silver-eyes-n17/References/Niamh_SilverEyes_N17/PixelCheck.json) · [路径与 GUID](../../../ForDesignScreenShot/2026-12-22_for-niamh-silver-eyes-n17/References/Niamh_SilverEyes_N17/AssetMapping.csv)。只统计发生变化且原 G 为 81–224 的样本，取平均 G 值降幅。该值不能代表视觉亮度，也不适合作为新镜头的统一滤镜。R12 v3 已装进现有 v2 路径，按哈希及实际播放复核。

## 2　从 MJ 选稿到局部试色

[石刻双镜的原始记录](../../Scenes/S3_TombCorridor_v1/Section2_R01/R10/README.md)里，人物图说明年龄和比例，早期侧面图给视线，序章图给发梢、脸颊排线和刺绣。两组笔触试稿均未换进入选镜头。这次的人物轮廓、视线和手势都已经确定，只需判断眼睛的颜色。继续提交整幅画会同时改变眼形与光照。本轮没有新增 MJ 作业。

| 看到什么 | 下一步 | 怎么判定 |
|---|---|---|
| 正文灰白、章卡绿色 | 先查章卡引用 | 确认两处使用同一张 OP01，章卡暗幕仍在播放层 |
| 下沿像白色亮斑 | 用眼部裁图写明上深下浅的银灰关系 | 保留睫毛、眼白和细小反光，不添加黑瞳或蓝光 |
| 近景自然、远景难看清 | 分别查看原生尺寸与 720p | OP03 远景不变成黑点，章卡在稳定帧仍可辨认视线 |
| 担心别的画面被改 | 复查五张整图和三页回看 | 比较眼框外、透明度、奥伊芯眼层和游戏内实际导入源 |

**复用时保留四份证据。** 原图裁片说明允许修改的范围，实发英文记录当时的要求，色样说明参考方向，正式分层和原工程截图说明采用结果。若继续用 MJ 试笔触，另记准备词、实际提交的图链和参数、返回的格位、下载原图与最终用途。缺项留空。

[六处原帧和三页回看](../../../ForDesignScreenShot/2026-12-22_for-niamh-silver-eyes-n17/References/Niamh_SilverEyes_N17/Feedback.md) · [实测范围](../../../TechnicalArt/N17_UNITY_REVIEW_2026-12-22.md)。负责人认可设计稿，工作站分段复测完成，负责人已认可 N17 银灰瞳实机效果。
