# R10 工作站输入

唯一执行入口为同目录 2026-12-19_S3_Corridor_Playtest_R10_Unity.md（共享单同内容副本）。在本机原工程执行。Review/fire_v2.html 是离线界面示例，Review/Originals/10_fire_v1.png 是首版反馈，火焰以 Review/Fire_Card_v2.png 为准。只将 Art 下 v2 火焰透明图作为新增运行素材导入。其余使用现场已有资源。预览素材、字体、截图与任务单不进 Assets。

在工程根用 PowerShell 核对。清单 copied 包含同目录正文和预览文件，existing 是派发时本机基线。遇到差异先保护现场，按任务单说明报告。
~~~powershell
$p = 'Docs/References/S3_Corridor_R10_Input'
$m = Get-Content "$p/transfer_manifest.json" -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($r in $m.copied) { if ((Get-FileHash -LiteralPath "$p/$($r.path)").Hash -ne $r.sha256) { throw $r.path } }
foreach ($r in $m.existing) { if ((Get-FileHash -LiteralPath $r.path).Hash -ne $r.sha256) { throw $r.path } }
~~~
