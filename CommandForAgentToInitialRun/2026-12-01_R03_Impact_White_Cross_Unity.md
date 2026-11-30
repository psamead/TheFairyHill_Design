# 森林首次破障 · 补全随星芒旋转的白色十字

2026-12-01，第 3 轮。供 The Fairy Hills 的 Unity 工作站 Codex 实施、负责人看片。状态为设计端已派单，待工作站实机回报。

## 修哪里

在 `Ch1_S1b_ForestPath`，首次按 Q 破障时，光束打在红色荆棘墙上。负责人圈出了墙上四芒星中央的白色细十字。在正常游戏画幅里，应能看见两条细白光线穿过同一亮心，各向两端延伸，四条臂都能辨认。星芒转过一个角度时，完整的细十字也绕同一落点转过同样的角度。[本轮蓝圈标注](../ForDesignScreenShot/2026-12-01_for-impact-white-cross-r03/01_impact_cross_markup.png)

11 月 30 日的[工作单](2026-11-30_Walk_240_Rotating_White_Cross_Unity.md)与 Unity 报告 `Docs/Walk_240_Rotating_White_Cross_Review.md` 已记录白线与星芒共用着色坐标，角速度为 1.65 rad/s。先在[原速实录](../ForDesignScreenShot/2026-11-30_for-walk-speed-and-glint/04_forest.mp4)约 1.63–4.63 秒复看命中点，结合标注核对被亮心、束身或淡出遮掉的线段。具体原因由实机确认。

## 工作站实施

1. 在现有 Unity 工作区核对 Git 状态和森林首次破障的运行路径。从 `Assets/_Project/Shaders/FirstIronPulse.shader` 的命中闪斑及实际使用的材质入手，将修改限定在红墙命中点。保护工作区已有的跑跳和手调碰撞框。
2. 将两条互相垂直的细白光线补全。根据实机需要调整臂长、亮度衰减或绘制范围，使靠光束一侧的白臂也能从中央亮心读出来。让细十字和四芒星共用旋转中心、方向、角度和时钟，命中后持续同转。沿用当前金白光色、光束张缩、墙体湮灭与发射时序。
3. 在 Game View 用正常拾取十字架、靠近障碍和按 Q 的流程复测。观察刚命中、束身最宽及即将湮灭三个时刻。正常画幅看十字是否完整、旋转是否明显；同一落点的局部画面检查白臂与星芒是否同步、中心是否漂移。

## 回报

在 Unity 工程新建 `Docs/Impact_White_Cross_R03_Review.md`，链接 `Docs/References/Impact_White_Cross_R03/` 内的一段原速 Game View MP4，以及从同一实录裁出的命中点原速循环 GIF。MP4 从发射前录到墙体开始湮灭，GIF 至少覆盖三个明显不同的角度。报告标注对应时间码、输入方式、运行分辨率、实际改动文件和编译结果，并说明四臂在全幅中是否可辨。视觉验收留给负责人看片。
