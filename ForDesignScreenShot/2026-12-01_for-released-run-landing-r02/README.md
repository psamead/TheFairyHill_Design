# 跑跳松键后的落地收势 · 第 2 轮实机证据

2026-12-01 录制并归档。Unity 6000.3.24f1，工作站在 `d1fdc70` 基线上试调。三次都在村庄同一路段，以脚本发送 Input System 键盘事件。D 起跑至 5.60 单位/秒，Space 起跳，三次只改变松开 D 的时机。Game View 为 60 fps，归档 GIF 以 30 fps 原速播放，约 0.87 秒触地。

| 归档文件 | Unity 原文件与观察点 |
| --- | --- |
| [01 极低余速](01_very_low_residual.gif) | `Tiny.gif`。脚站定，上身前倾再回正。 |
| [02 中等余速](02_medium_residual.gif) | `Medium.gif`。两次脚掌支撑，观察最后一次踩稳。 |
| [03 较高余速](03_high_residual.gif) | `Fast.gif`。四次交替支撑，观察减速时步幅收短。 |

原件来自 Unity `Docs/References/Released_Run_Landing_R02/`，归档副本通过 SHA-256 核对。报告内的相对媒体和源码路径按 Unity checkout 解读。[第 2 轮任务](../../CommandForAgentToInitialRun/2026-12-01_R02_Released_Run_Landing_Unity.md) · [第 2 轮原始报告](Released_Run_Landing_R02_Review.md)

负责人看过本轮预览，决定跑跳暂告一段落。编译和 Play Mode 结果来自工作站。人工完整路线与手感的细项验收尚无额外记录。[Agent 实施与验证说明](../../TechnicalArt/NIAMH_RUN_JUMP_2026-12-01.md)
