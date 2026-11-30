# 首次破障光束的持续动态

2026-11-30 · 负责人试玩反馈，已纳入[当前 Unity 任务](../../CommandForAgentToInitialRun/2026-11-30_Iron_Pulse_Particle_Motion_Unity.md)。两张原图按原像素归档。

| 图 | 来源与用途 |
| --- | --- |
| [01 · 当前实机宽束](01_current_wide_beam.png) | 负责人截图，原名 `codex-clipboard-6e8d5576-9c60-46ae-a78b-fae1817fba4d.png`。对照稳定阶段的整条均匀光带。 |
| [02 · 光丝参考](02_beam_particle_reference.png) | 负责人截图，原名 `codex-clipboard-a2f98973-f38b-4fbe-99f7-a087665d5816.png`。参考主轴外侧疏密不一的光丝和发光拖尾。 |

[负责人指定的动态片段 0:59](https://www.youtube.com/watch?v=j51eUP94i4c&t=59s)为动势参考。[作者作品页](https://ericwang86.artstation.com/projects/1NXa9o)确认展示的系列使用 Unity Particle System。本次核对了参考静帧和作者说明，0:59 的实际逐帧运动仍待工作站查看。下面是本项目的试装方向。

## 试装方向

1. **让宽束持续流动。** 现有 `ThornWall.cs` 在约一秒内把贴图拉到全宽，此后主体的亮度和宽度基本恒定。降低大面积均匀亮块的强度，保留斜向的细亮芯和两端收尖的宽束轮廓。用沿轴移动的断续亮纹和少量明暗起伏表现持续输出，十字架起点与墙上落点保持贴合。
2. **在亮芯周围加细粒子与拖尾。** 试用项目自己的细光丝和短拖尾，顺着光束从十字架流向红墙。少部分光丝在轴线两侧掠过或轻绕，再汇回命中区。发射位置、速度与消隐错开，宽束展开后仍持续更新。保持上一轮黄白亮芯、黄色旁的浅黄绿和柔和冷蓝外缘。先按画面观感调密度，再调亮度。
3. **用正常速度验收。** 从墙前按 Q，录下细束、展宽、全宽持续、收束到开路。另从全宽持续阶段取相隔约半秒的三帧，应能辨认光丝和亮纹位置的变化。墙上命中烟与火星按现有节奏衔接，实际命中满三秒进入湮灭，通路开放后交还控制。

[上一轮工作站实机报告](<//haoxi-rtx/C/Users/Administrator/Documents/UnityProject/TheFairyHill2D/Docs/Niamh_Jump_Body_Iron_Pulse_Beam_Review.md>)

## 工作站回报

2026-11-30，Unity 6000.3.24f1。工作站看过参考的 0:59，再用菜单入口和脚本键盘输入走到森林红墙复测。原始报告在 Unity `Docs/Iron_Pulse_Particle_Motion_Review.md`。这段是连续光丝的第一轮，之后另有预闪和命中星芒修订。

- [03 · 全幅原速有声录像](03_first_iron_pulse_realtime.mp4)，原文件 `First_Iron_Pulse_Real_Time.mp4`，1920 × 1080、24 fps。0.500 秒按 Q，0.708 秒命中，3.708 秒开始湮灭。
- [04 · 全宽三帧对照](04_full_width_comparison.jpg)，原文件 `Full_width_comparison.jpg`。固定落点比较光丝的位置。两份文件于 12 月 1 日按原件归档。
