# 石廊第二节 N15 · R10 输入快照

[试玩](Source/TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/wall_u2_r10.html) · [分段](Source/TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R10/index.html) · [清单](transfer_manifest.json)

共享执行单 2026-12-22_S3_Section2_N15_Unity.md。此处仅供输入核验。Source 下保留相对目录。浏览器运行依赖齐备，页尾历史 R06、R08 对照链接仅在设计仓可用。仅取执行单指定运行素材。MJ 花海 U3 为对照。场景、脚本、报告等基线若变化，先核对差异，保留现场。

从原工程根目录检查 85 个输入和 25 个基线文件。

~~~powershell
$p='Docs/References/S3_Section2_N15_Input'
$m=Get-Content "$p/transfer_manifest.json" -Raw -Encoding UTF8 | ConvertFrom-Json
foreach($r in $m.copied){if((Get-FileHash -LiteralPath "$p/$($r.path)" -ErrorAction Stop).Hash -ne $r.sha256){throw $r.path}}
foreach($r in $m.existing){if((Get-FileHash -LiteralPath $r.path).Hash -ne $r.sha256){Write-Warning $r.path}}
~~~
