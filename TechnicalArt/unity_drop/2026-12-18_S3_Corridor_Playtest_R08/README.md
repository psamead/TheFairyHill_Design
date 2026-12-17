# 森林与石廊 R08 · 工作站本地输入

执行入口见工作站 Docs/AI/UnityProjectContext.md 顶部，唯一任务单为 2026-12-18_S3_Corridor_Playtest_R08_Unity.md。本轮只收集里火，与幸运草分别累计并翻转显示。暂不实现十字架充能或消耗。此目录只存输入，已预置不等于已导入或实测。

[传输与原始版本](transfer_manifest.json) · [校验表](SHA256SUMS.txt) · [HUD 与银簪图解](Review/08_HUD_HM02.pdf)

- Art 3 张为运行用新图。HM01 获得卡独立大花版，HM02 布面用手修等比 v2，HM03 发间为手修 v1。整图无烘焙字幕。场景拾取与背包图标保持原样。
- Gate 2 张为门板石面候选。优先用 U3 的正面内部，U1 对照。先制作用于运行的石面区域，不得连背景导入展示。
- Review 8 份为对照，03 看里火在前的布局，04 看翻转方向。05、06 为旧画面，07 是当前 HM02 局部。Rules 2 份供本地查阅。设计稿和参考图不得作为运行 HUD。
- 既有 11 项只校验，不重拷。工程根目录执行如下只读核验。若本轮已接入修改 replay 等文件，需按报告区分接入前基线与新结果。

```powershell
$p = Get-Content -LiteralPath 'Docs/References/S3_Corridor_R08_Input/transfer_manifest.json' -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($entry in @($p.copied) + @($p.existing)) {
    $file = if ($entry.target) { $entry.target } else { $entry.path }
    if ((Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash -ne $entry.sha256) { throw $file }
}
```

