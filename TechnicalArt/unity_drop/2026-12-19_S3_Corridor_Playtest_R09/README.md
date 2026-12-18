# R09 · 森林断绳与石廊里火 | 工作站本地输入

负责人于 2026-12-19 确认了 13 秒计数器、拾取粒子慢放、森林 FP02 整画面。唯一执行入口为共享目录的 2026-12-19_S3_Corridor_Playtest_R09_Unity.md。以下为本地素材及审图参考，Unity 接入和原工程实测由工作站完成。

- [无字 FP02 v3](Art/FP02_U3_fallen_cross_composite_v3.png) 是唯一运行新图。保持整图比例，复制到 Assets/_Project/Art/Storyboards/Iron_Pulse_Memory/，使用新 GUID，仅更换 FirstIronPulseStory.asset 的 FP02 引用。保留 v2 与原 .meta。
- [计数器原速](Review/01_Fire_HUD_R09.mp4) · [粒子四分之一速](Review/02_Fire_particles_025x.mp4) · [FP02 字幕示意](Review/03_FP02_view.png) · [挂环对比](Review/04_FP02_compare.png) · [前排定帧](Review/05_Fire_HUD_frame.png)。右上放大、中文说明、模拟数字不进游戏，粒子以正常速度播放。
- [六张反馈](Review/Feedback/)与[本地规则](Rules/)供对照。火焰、光晕、草图标直接用本机资源。只复制 Art 图至 Assets。
- [清单](transfer_manifest.json)含 14 份复制件与 9 份本机基线。[散列记录](SHA256SUMS.txt)列出复制件相对输入目录的哈希。开工前在工程根运行下列核验，接入后故事数据引用预计会变化，不用旧数据覆盖现场。
```powershell
$p = Get-Content -LiteralPath 'Docs/References/S3_Corridor_R09_Input/transfer_manifest.json' -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($entry in @($p.copied) + @($p.existing)) {
    $file = if ($entry.target) { $entry.target } else { $entry.path }
    if ((Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash -ne $entry.sha256) { throw $file }
}
```
