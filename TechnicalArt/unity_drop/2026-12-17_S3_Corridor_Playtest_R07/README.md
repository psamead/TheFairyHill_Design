# 森林与石廊 R07 运行素材和对照 · 2026-12-17

接单看工作站 Docs/AI/UnityProjectContext.md 顶部。所有输入已预置，无需访问设计机，导入及实测由工作站确认。

[主片](Review/R07_corridor_light_v2.mp4) · [星芒对照](Review/R07_flare_comparison.mp4) · [拾取与提示](Review/R07_pickups_hints_v1.mp4) · [传输表](transfer_manifest.json) · [目标哈希](SHA256SUMS.txt)

22 个输入包括 3 个负责人确认的设计预览、对比定格、15 张反馈图、2 份规则和 1 个 OGG。另核对 48 项既有输入。Owner/11 和 01 解码像素相同，只需 01。Review、Owner 和 Rules 仅供对照，不导入游戏。规则内的设计仓链接仅作溯源。

短确认音已放进 Assets/_Project/Audio/SFX/SFX_pickup_front_R07.ogg，设计端 Audio/ 为来源。WAV 母带不进工程。只有本机 target 和 path 参与开工前校验。在工作站工程根目录执行如下只读核对。

```powershell
$package = Get-Content -Raw -Encoding UTF8 Docs/References/S3_Corridor_R07_Input/transfer_manifest.json | ConvertFrom-Json
foreach ($entry in $package.copied) {
    if ((Get-FileHash -LiteralPath $entry.target -Algorithm SHA256 -ErrorAction Stop).Hash -ne $entry.sha256) { throw $entry.target }
}
```
