# S3 入墓两镜 R01 · Unity Git 与 LFS 收尾

2026-12-12，供 TheFairyHill2D 工作站 Codex 执行。R01 已回报 Windows Editor 三条 Play Mode 路线。本单交付对应的 Unity 源码、场景、运行素材及验证证据。[R01 原执行单](2026-12-12_S3_Threshold_Story_R01_Unity.md) · [实机回报](../ForDesignScreenShot/2026-12-12_for-s3-threshold-story-r01/README.md)

1. 先读工程 AGENTS.md，核对当前工作树、分支与远端。以已实测的工程状态为基线，确认本轮所需的跨轮依赖，按范围暂存并提交。保留他人已有的本地修改。
2. 按工程 `.gitattributes` 核对运行媒体与实机证据中受管文件的 LFS 指针、本地对象和上传结果，完成 Git 与 LFS 推送。遇到远端分歧或依赖范围待定时，保留现场并回报。
3. 核对远端分支指向的提交，把分支、远端 SHA、LFS 上传和核对结果，以及仍留在本地的依赖或冲突回报给负责人，并补入工程的 `Docs/S3_Threshold_Story_R01.md`。
