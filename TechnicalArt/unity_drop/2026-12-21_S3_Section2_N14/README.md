# 石廊第二节 N14 · 工作站输入

负责人确认的版本为 R04 · N14。唯一执行单由设计端共享，文件名 2026-12-21_S3_Section2_N14_Unity.md。工作站从 Docs/AI/UnityProjectContext.md 顶部查看正式单位置。已有接单或交付记录先续查状态，勿重复执行。

[完整试走](Source/TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/wall_u2_r04.html) · [触墙演出](Source/TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/wall_u2_r04_n14.html) · [石字介绍](Source/TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/wall_u2_r04_pickup_n14.html) · [录像](Source/TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R04/N14/N14_wall_pulse.mp4)

从本机工程根目录核验。copied 为 80 份输入，existing 为派单时 17 项基线。基线变化查原因并保留现场。Source 保留相对路径，包含对照图及浏览器依赖。历史资料、MJ、眼色对照和旧版页面等外部链接仍在设计仓。仅按单取运行素材，网页、影片、调试按钮和帧缓存仅作对照。

~~~powershell
$p = 'Docs/References/S3_Section2_N14_Input'
$m = Get-Content "$p/transfer_manifest.json" -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($r in $m.copied) { if ((Get-FileHash -LiteralPath "$p/$($r.path)").Hash -ne $r.sha256) { throw $r.path } }
foreach ($r in $m.existing) { if ((Get-FileHash -LiteralPath $r.path).Hash -ne $r.sha256) { Write-Warning $r.path } }
~~~

