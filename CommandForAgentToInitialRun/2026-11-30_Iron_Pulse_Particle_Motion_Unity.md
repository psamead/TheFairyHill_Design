# 首次 Iron Pulse 光束粒子动态

2026-11-30 · The Fairy Hills · [本轮实机报告](<//haoxi-rtx/C/Users/Administrator/Documents/UnityProject/TheFairyHill2D/Docs/Iron_Pulse_Particle_Motion_Review.md>)已收。下一轮执行[落地回弹与十字光返修](2026-11-30_Landing_and_Iron_Pulse_Glow_Unity.md)。

## 1. 先看 0:59 的参考视频

开始改 Unity 前，先播放[负责人指定的 YouTube 视频 0:59](https://www.youtube.com/watch?v=j51eUP94i4c&t=59s)。原速看 0:59 前后几秒，重点看主光束稳定后，光丝朝哪边流动、拖尾怎么消隐、明暗变化有多快。把实际观察写进回报。若工作站也无法播放，先回报，便于补到这段动态参考。

图 01 是负责人指出宽束看起来静止的实机画面。图 02 用于对照光丝的位置和疏密。以视频确定动势，以本项目已有画面确定形状和配色。[图 01 · 当前宽束](../ForDesignScreenShot/2026-11-30_for-iron-pulse-motion/01_current_wide_beam.png) · [图 02 · 光丝参考](../ForDesignScreenShot/2026-11-30_for-iron-pulse-motion/02_beam_particle_reference.png)

## 2. 在森林首次破障上试装

先读工程根目录 AGENTS.md，核对当前工作树与工程内 `Docs/Niamh_Jump_Body_Iron_Pulse_Beam_Review.md`。上一轮已经接入从细到宽的长椭圆。当前表现位于 `Assets/_Project/Scripts/Gameplay/ThornWall.cs` 和 `Ch1_S1b_ForestPath`，如涉及场景生成配置，同步 `Assets/Editor/Chapter1/Chapter1SceneBuilder.cs`。

- 保留先细后粗的节奏。细亮芯从举起的十字架斜向右上照到红墙。全宽阶段减淡均匀的亮面，让沿轴向前跑的断续亮纹与细粒子清楚可见。主体用小幅明暗起伏表现持续出力，源头与命中点继续对齐。
- 用项目自己的细光丝和短拖尾表现持续流动。光丝从十字架朝红墙移动，少量掠过中心线两侧，再汇入命中区域。错开发射、速度和消隐，使展宽完成后仍能读出运动方向。色彩沿用黄白亮芯、黄色旁的少量浅黄绿与柔和冷蓝外缘。
- 粒子随演出起停和回收。墙上烟火沿既有命中点展开，实际命中满三秒再进入湮灭，通路开放时恢复操作。复核演出期间的 G 开包和重复 Q 锁定，以及结束后通过原墙位置。

## 3. 回报原速录像

正常试玩走到森林红墙，按 Q 触发。录一段**连续、原速、带游戏声音的 Game View MP4**，从按 Q 前一刻开始，到红墙湮灭、妮芙恢复控制并走过原墙位置为止。画面要同时看得到十字架、整个光束和命中点。保留从细束、展宽到全宽持续照射的过程，让负责人能直接判断宽束阶段的光丝和拖尾是否还在流动。

用全宽持续阶段的三个间隔时点复看亮纹、光丝和拖尾的位置变化。回报编译与 Play Mode 结果、参考片段观察、修改文件与对照时间戳。导出后检查视频能正常播放。

- 原速录像放 `Docs/References/Iron_Pulse_Particle_Motion/First_Iron_Pulse_Real_Time.mp4`。
- 回报写到 `Docs/Iron_Pulse_Particle_Motion_Review.md`，附录像相对链接，并列出命中、达到全宽、开始湮灭与通路开放的时间点。
