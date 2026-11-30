# 妮芙跳跃全身姿态与首次破障光束

2026-11-28 · The Fairy Hills · Haoxi-RTX Unity 工作站 · 已派单，待执行及 Play Mode 回报。

从当前 Unity 工作树接续。先读工程根目录 AGENTS.md，记录实际分支、提交、Unity 版本和已有未提交改动。上一轮 `Docs/Village_Jump_Satchel_HUD_Review.md` 已报告村庄入场、跳跃摆臂、森林教学和材质的 Editor 结果，本轮只追加两项表现返修。保护当前手绘资产、场景手调数据与已有实机证据。以下链接以共享设计目录为起点，实施和回报在 Unity 工程内。

## 1. 让躯干和腿跟上跳跃节奏

以[负责人五帧红线标注](../ForDesignScreenShot/2026-11-28_for-niamh-jump-body/01_jump_body_markup.png)为准。先核对 `Assets/Editor/Chapter1/NiamhMotionV8Builder.cs` 和 `Assets/_Project/Scripts/Gameplay/NiamhMotionV8Presentation.cs`。在现有 v8 分层表现及其生成源里更新 JumpUp、Apex、Fall、Land 的曲线和必要的衔接。以髋部附近为转动参考，让胸肩与腿相对髋部动作。角度按游戏画幅的轮廓试调。

| 阶段 | 要在 Game View 里看到的动作 |
| --- | --- |
| Rise | 从蹬地到上升，躯干逐渐后仰，手臂向后摆。 |
| Apex | 躯干从后仰自然回到直身或接近直身，手臂仍在身后，姿势连续进入下落。 |
| Fall | 躯干开始前倾，手臂向前摆，腿脚开始朝身前抬起。 |
| Before landing | 躯干比下落中段更前倾，脚明显在身前，准备接地。 |
| Land → recovery | 触地帧保留前倾与前摆，脚承重后躯干才回正，衔接待机或跑步。 |

左向按角色朝向镜像。保留局部拇指手型、肩袖连接和 v8 图层关系。检查头发、披风、衣摆和腿脚是否连贯。跳跃轨迹和碰撞继续由现有物理控制。保留上轮对斜坡边缘和障碍接触时 Fall 的承接逻辑，垂直速度短暂为零时也应顺利进 Land。

## 2. 让首次 Iron Pulse 从细束展宽成扁长椭圆

在 Ch1_S1b_ForestPath 的首次破障触发上工作。现有 `Assets/_Project/Scripts/Gameplay/ThornWall.cs` 内有发射位置、命中点、光束贴图、强度和宽度曲线。从这些逻辑接续，用[起始细束标注](../ForDesignScreenShot/2026-11-28_for-iron-pulse-beam/01_narrow_beam_markup.png)和[加强宽束标注](../ForDesignScreenShot/2026-11-28_for-iron-pulse-beam/02_wide_beam_markup.png)核对方向与落点。[外形参照](../ForDesignScreenShot/2026-11-28_for-iron-pulse-beam/03_beam_silhouette_reference.png)给出细长、两端渐收的轮廓，光束使用本项目的视觉素材实现。

1. 起点贴合举起的十字架，沿图中轴线斜向射到右上方红荆棘墙。放大后仍对准同一命中区域，光束收尖端与墙上命中亮点衔接。同步检查烟、火星与命中亮点在画面上的位置。
2. 初发细而长，随后沿轴线两侧平滑展宽。稳定后的轮廓是扁长椭圆，中段饱满、两端渐细。亮芯贯穿同一条轴线，转强时能在正常播放速度下看出宽度变化。
3. 沿用米黄芯、亮白光带及柔和冷蓝外缘，在黄色旁加少量低饱和浅黄绿。把绿意限制在窄过渡带，游戏画面仍以原来黄、白、冷蓝为主。标注橙线用于对形。
4. 仍由持有十字架的妮芙在红墙前有效按 Q 触发。以实际命中为起点持续照射三秒，再开始湮灭。整个演出继续锁住移动、跳跃、交互、重复 Q 和 G 开包，开放通路时交还控制。核对烟、火星及过场切换与现有状态衔接。

## 3. 实机验收与回报

- 从 MainMenu 正常进入村庄，在 1280×720 和 1920×1080 的 Game View 核对动作。留左右向完整原速跳跃录像，至少有一次跨越村庄矮墙。按同一观察比例截上升、顶点、下落、将触地、触地、恢复直身六帧。重点看最高点接近直身、触地前脚已在身前、触地后才回正。
- 正常进入森林，拾取十字架，走入墙前教学区并按 Q。留初发细束、稳定宽束和命中位置截图，以及从发射到通路开放的原速录像。逐帧检查出射点贴合、斜向落点、先细后粗与黄色旁的微绿。记录命中、开始湮灭、通路开放时间戳。演出中尝试 G 与重复 Q，结束后重新按 G，再走过原墙位置。
- 汇总编译与 Play Mode 结果、输入方式、Unity 版本、改动文件、证据路径及未验证项。回报写到 Unity 工程 `Docs/Niamh_Jump_Body_Iron_Pulse_Beam_Review.md`，证据放 `Docs/References/Niamh_Jump_Body_Iron_Pulse_Beam/`。由负责人根据原速录像确认动作与光束观感。
