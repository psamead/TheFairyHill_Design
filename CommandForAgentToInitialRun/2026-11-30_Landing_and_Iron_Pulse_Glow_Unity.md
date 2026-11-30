# 妮芙落地回弹与首次 Iron Pulse 的闪光、出射和光晕

2026-11-30 · The Fairy Hills · [工作站实机报告](<//haoxi-rtx/C/Users/Administrator/Documents/UnityProject/TheFairyHill2D/Docs/Landing_and_Iron_Pulse_Glow_Review.md>)已收。后续试调见[默认跑与十字闪光](2026-11-30_Default_Run_and_Cross_Pulse_Unity.md)。

在现有 Unity 工程实施，并在正常游戏流程录下两段原速演示。先读工程根目录 AGENTS.md、检查当前工作树。跳跃以上轮 `Docs/Niamh_Jump_Body_Iron_Pulse_Beam_Review.md` 为基线；光束以 `Docs/Iron_Pulse_Particle_Motion_Review.md` 的流动光丝版本为基线。已有手调与分层原画继续使用。

## 村庄跳跃

对照[原速设计试调与五个姿势](../ForDesignScreenShot/2026-11-30_for-jump-landing-and-pulse-timing/03_landing_trial.html)和[负责人画的躯干、腿脚标注](../ForDesignScreenShot/2026-11-30_for-jump-landing-and-pulse-timing/02_jump_landing_owner_markup.png)。上升时稍收后仰，最高点回正，下降及触地稍收前倾。保留起跳手后摆、落地前手前摆与腿前抬。保持既有跳跃高度与碰撞轮廓。

| 分段 | 距实际触地 | 动作 |
| --- | --- | --- |
| B1 | 0.00 秒 | 脚踩实，躯干略前倾。 |
| B2 | +0.05 秒 | 脚底定住，上身向地面轻压至原高 98%。 |
| B3 | +0.10 秒 | 上身回弹至正常高度，前倾继续收小。 |
| B4 | +0.15 秒 | 直身站稳。 |
| B5 | +0.20 秒 | 有方向输入即可走动，松键则原地保持直立。 |

B2 至 B4 是此次试调时点，前倾幅度可从预览的 7°、5°、2°、0° 起调。左右朝向均以人物自身前后为准。在村庄平地做原地跳，在草捆上做跑跳落地，各试松开和保持方向输入，确认脚底稳定、角色能按时起步。

## 森林首次破障

先原速看[视频 0:59 的金色光束](https://www.youtube.com/watch?v=j51eUP94i4c&t=59s)，再看[森林中幸运草的发光参考](../ForDesignScreenShot/2026-11-30_for-jump-landing-and-pulse-timing/04_forest_clover_glow.png)。前者用于确定短闪后出射的速度和光丝的运动，后者用于确定暗背景里亮芯向外衰减的柔光。

1. 在首次红墙前按 Q，从按键到出射约 1 秒。举起十字架，出射前在架上给一下短促亮闪，紧接着让细亮束快速打到墙上，随即展宽。原速下能分辨“闪一下、射出去”两个拍点。
2. 让十字架的发光点、束身与墙上命中点都有从亮芯向外围渐淡的光晕；十字轮廓和红墙枝条仍清楚。可先核对游戏内幸运草如何叠加软光，再调这束光在森林里的亮度与范围。颜色沿用黄白亮芯，黄色旁微带浅绿，外缘保留柔和冷蓝。扁长椭圆两端收细，光丝与拖尾持续向落点流动。
3. 沿用实际命中后三秒开始湮灭的时序。核对持续阶段的光丝、墙上反应、演出中重复 Q／G 的锁定和结束后穿过原墙。改动从现有 ThornWall、FirstIronPulse shader／材质入手，涉及序列化配置时同步场景和生成器。

## 实机回报

在工程 `Docs/References/Landing_and_Iron_Pulse_Glow/` 保存两段原速 MP4 和落地分段图。跳跃录像含原地跳、草捆落地与恢复移动，分段图标出触地时刻和实际取帧时间。光束录像带游戏声音，连续录下按 Q 前、短闪、出射、命中、湮灭到走过原墙。相机同时拍到十字架、束身与落点。

将录像与分段图的相对链接、实际测得的按 Q／闪光／出射／命中／湮灭时间、落地到可走的时间、改动文件以及编译和 Play Mode 结果写入 `Docs/Landing_and_Iron_Pulse_Glow_Review.md`，供负责人按原速回看。
