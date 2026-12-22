# R11 工作站输入

唯一执行入口为 [2026-12-20_S3_Corridor_Playtest_R11_Unity.md](2026-12-20_S3_Corridor_Playtest_R11_Unity.md)。与设计端同名任务单内容一致。先查本机报告和接单记录，已接则续做。只将 Art 下 R06 独立银簪作为新增地面 Sprite 导入。[标注图索引](Review/README.md)和[幻灯片规范](Rules/SLIDESHOW_PRODUCTION_RULES.md)只作参考，不放进 Assets。

请在本机工程根目录用 PowerShell 核对。copied 是输入文件，existing 是派单时原工程的文件。基线变化先确认原因，保护现场，不得为匹配清单覆盖工作。
~~~powershell
$p = 'Docs/References/S3_Corridor_R11_Input'
$m = Get-Content "$p/transfer_manifest.json" -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($r in $m.copied) { if ((Get-FileHash -LiteralPath "$p/$($r.path)").Hash -ne $r.sha256) { throw $r.path } }
foreach ($r in $m.existing) { if ((Get-FileHash -LiteralPath $r.path).Hash -ne $r.sha256) { throw $r.path } }
~~~
