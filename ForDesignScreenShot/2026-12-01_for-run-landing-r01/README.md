# 慢走 2.30 与跑跳落地 · 第 1 轮实机证据

2026-12-01 录制并归档。Unity 6000.3.24f1，基于 `d1fdc70` 的工作站试调。村庄 Game View 以 60 fps 录制，GIF 按 30 fps 原速播放。工作站在各独立样例间重置起点，以脚本驱动输入。

| 归档文件 | Unity 原文件与观察点 |
| --- | --- |
| [01 村庄有声录像](01_village_game_view.mp4) | `Village.mp4`。8.40、9.12 秒是持续跑跳触地，10.35 秒样例在缓冲中松键，12.45 秒落到高墙后继续跑下边缘。 |
| [02 走跳](02_walking_jump.gif) | `Walk.gif`。触地停稳 0.20 秒，仍按走则恢复移动。 |
| [03 松键跑跳](03_released_run_jump.gif) | `Released.gif`。低速与高速收步的第一版，供第 2 轮对照。 |
| [04 持续跑跳](04_held_run_jump.gif) | `Held.gif`。两次连续起落，无零速触地帧。 |

录像原件来自 Unity `Docs/References/Walk_230_Run_Landing/`，归档副本通过 SHA-256 核对。原始报告内的媒体和源码路径按 Unity checkout 解读。[首轮任务](../../CommandForAgentToInitialRun/2026-12-01_Walk_230_Unity.md) · [首轮原始报告](Walk_230_Run_Landing_Review.md)

负责人确认持续跑跳衔接，指出松键后的刹停和步子偏机械。第 2 轮针对这项反馈试调。[第 2 轮实机证据](../2026-12-01_for-released-run-landing-r02/README.md)
