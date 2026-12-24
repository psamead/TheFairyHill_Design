# N20 图文复核　｜　2026-12-24

[技术背景](../../N20_UNITY_REVIEW_2026-12-24.md) · [手册](../../../StoryDesign/N20_REVIEW_2026-12-24.md) · [版式规范](../../人读Word文档统一版式规范.md)

下列 JPG 是从 [N20 独立播放器录像](../../../ForDesignScreenShot/2026-12-23_for-windows-build-playthrough-n20/Video/TheFairyHills_N20_Full_Playthrough.mp4) 取的 640 × 360 阅读图，文件名即从片头起算的秒数。完整画面和声音查原片。

| 秒 | 用途 |
|---|---|
| [91.5](91.5.jpg) | 断绳 |
| [104](104.jpg) | 托付 |
| [233.8](233.8.jpg) | 两段记忆 |
| [248](248.jpg) | 落花 |
| [270](270.jpg) | 返回墙前 |
| [333.8](333.8.jpg) | 银簪 |
| [347](347.jpg) | 嵌字 |
| [359](359.jpg) | 门光 |
| [402.5](402.5.jpg) | 中央背影 |
| [405](405.jpg) | 菜单 |

从 ShareWorkFolder 运行 python TechnicalArt/references/N20_2026-12-24/build.py <独立审阅目录>。需要 python-docx、lxml、Pillow。脚本读取 STORY_BIBLE 第 8.14 节与 DEMO_IMPLEMENTATION_PLAN 第 3 节，不改母图。stage.docx 是中间文件。检查四份带日期的 Word 并用桌面 Word 导出 PDF。LibreOffice 使用独立配置导出第二份检查分页，逐页渲染对照图注、表头、正文和页脚，结果见 [validation.json](validation.json)。旧 build_new.js 与旧版文稿只供追溯，不能用它们回写现行主档。
