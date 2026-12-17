# 森林和石廊 R07 · 实录导读与三次回传

**2026-12-18　R07 复核**　负责人认可 R07 的声音、光照和森林宽坑提示可读性。石廊右端防坠暂通过，若再出现坠落再查。 新工作转入[R08](../../CommandForAgentToInitialRun/2026-12-18_S3_Corridor_Playtest_R08_Unity.md)。下方保留当时的记录，不重复执行。

2026-12-17　R07 已接入并完成工作站模拟输入复测，待负责人试玩。[执行单](../../CommandForAgentToInitialRun/2026-12-17_S3_Corridor_Playtest_R07_Unity.md) · [工作站原报](S3_Corridor_Playtest_R07.md) · [设计预览](../2026-12-17_for-s3-corridor-r06-feedback/preview_v1/README.md) · [制作复盘](../../TechnicalArt/S3_CORRIDOR_DESIGN_R06_R07_2026-12-17.md)

| 录像 | 建议复看位置（秒） |
| --- | --- |
| [森林 85.87 秒](References/S3_Corridor_Playtest_R07/Forest_R07.mp4) | 0–23 两坑和居中提示，23.17 短音，24.24 断绳卡，67.69–84.04 四页回看 |
| [石廊 140 秒](References/S3_Corridor_Playtest_R07/Corridor_R07.mp4) | 25–34.89 封门与冷光，34.89–37.41 实景星芒和扩环，37.87–42.64 U4，43.32–44.86 五火，45.11 起暖光，55–58 折返 |
| 同一石廊录像后半 | 61–68 窄沟，75.41 拾簪短音，77–86 三镜，91–119 两项回看，123–131 宽沟，137.58 落地结束 |

两片为原工程 Play Mode，1920 × 1080、30 fps、48 kHz 双声道。工作站模拟键盘与 UI 输入，森林从 x=28.2 开始，另有 720p 定点复测。菜单切换录音保留约 0.363 秒静音。Console 增量 0 错误、1 条账户超时警告、6 条日志，其中 3 条无监听器提示。完整人工路线、独立包、其他比例和手柄尚未覆盖。

[挂环深浅底](References/S3_Corridor_Playtest_R07/ClaspComparison.jpg) · [提示位置](References/S3_Corridor_Playtest_R07/StoneChecks.csv) · [点火顺序](References/S3_Corridor_Playtest_R07/Timing.csv) · [阳光距离](References/S3_Corridor_Playtest_R07/Sunlight.csv) · [右端多次跳跃](References/S3_Corridor_Playtest_R07/Boundary.csv) · [Console 记录](References/S3_Corridor_Playtest_R07/ConsoleChecks.txt)

| 回传 | 核对结果 |
| --- | --- |
| [01 Unity](01_Unity.sha256) | 设计端重算 132 项与[内部清单](References/S3_Corridor_Playtest_R07/Evidence.sha256) 130 项，均一致。[输入核验](References/S3_Corridor_Playtest_R07/Inputs.csv) 70 项均为 yes |
| [02 Git](02_Git.md) | 据工作站报告，工程 main 到 d7b1a61，标准钩子上传四张冷光图和短音 |
| [03 LFS](03_LFS.md) | 工作站追加六段实录，最终 main 到 7d0ba2f。工作站读回全部 11 项，237,947,315 字节，原文件及缓存保留 |

这些提交属于 TheFairyHill2D。设计仓单独推送。回传后续更正用时间后缀保留旧版。
