# 慢走 2.40 与命中白色十字同步旋转

2026-11-30 · Haoxi-RTX Unity 工作站 · 待实施、实测和推送。先读工程 AGENTS.md，核对分支、现场和上轮 Docs/Default_Run_and_Cross_Pulse_Review.md。[两张标注](../ForDesignScreenShot/2026-11-30_for-walk-speed-and-glint/README.md)

1. 村庄与森林方向键默认跑 5.60，左右 Shift 慢走从 2.55 改为 **2.40 单位/秒**。核对 PlayerController2D.cs 默认值和 Core_Persistent.unity 实际序列化值。沿用当前步频和 0.20 秒落地恢复。录下跑、按住 Shift 走、松开再跑，对照原路面靴底漂移并回报实测速度。
2. 在森林首次红墙，命中点的两条白色细亮线共同组成十字，与四芒星同心、同相位、同角速度旋转。核对 FirstIronPulse.shader 及独立叠加的精灵／粒子，保证白线的每条臂跟住星芒。主束始终连接手中道具和固定落点，保留已有张缩、亮纹和湮灭时序。
3. 保留负责人手调的 Ch1_S1_Village / StoneWall_Tall_1.8u。工作站 Docs/CH1_UNITY_PROGRESS.md 最后的 11 月 30 日记录已核对场景、Edit Mode 和重建输入 Assets/_Project/Data/Layouts/S1_Village_layout_v3.json。BoxCollider2D 局部 offset (2.0096788, 0.84369564)、size (2.8335285, 1.6873913)。在 Play Mode 跳上墙顶、松键站稳、走过边缘，检查靴底贴合和边缘是否有隐形支撑。需要改手调值时先回报。
4. 工程 Docs/References/Walk_240_Rotating_White_Cross/ 保存村庄与森林原速 MP4，另附同一命中点两到三帧，标出时间以比较白线和星芒的角度。Docs/Walk_240_Rotating_White_Cross_Review.md 记录改动文件与用途、录像、实测、编译和 Console 结果，更新工程进度与接续入口。
5. 完成实测后，在 Unity 仓检查改动与暂存内容，将本轮文件、必需的前轮依赖、应发布的手调场景／布局和回报按工程媒体规则提交并正常 git push。核对远端分支指向，回传仓库、分支和 SHA。若有阻碍，注明实测与推送各自状态。

本轮由负责人看录像确认。通过且工作站已推送后，另开对话设计十字架发光时的故事幻灯片；如有问题，在当前对话继续修正。
