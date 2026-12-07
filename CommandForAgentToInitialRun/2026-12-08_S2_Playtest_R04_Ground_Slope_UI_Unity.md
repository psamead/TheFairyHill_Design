# 第二章古墓入口 R04 工作站执行单

请在实际 Unity 工程的 S2 完成本轮三项返修，录制有游戏声的连续 Game View MP4，一次回传。起点是已试玩的 R03，工作站报告为 `Docs/S2_Playtest_R03.md`。先核对当前工作树、打开的场景及手调值，按共享设计仓 `TechnicalArt/UNITY_AGENT_RULES.md` 分批实施。以下截图均来自负责人本次试玩。

## 1. 靴底对齐橘线

对照[入场平地](../ForDesignScreenShot/2026-12-08_for-s2-r04-review/1a.png)、[斜坡](../ForDesignScreenShot/2026-12-08_for-s2-r04-review/2a.png)与[刻石前平台](../ForDesignScreenShot/2026-12-08_for-s2-r04-review/3a.png)，降低 S2 可行走地面。原始机位在同目录 1.PNG、2.PNG、3.PNG。用妮芙站定时承重靴底的可见下缘对齐标注，沿坡面平滑衔接两段平地。以路面的画面位置作参照，避免仅移动镜头或将路面图与碰撞同步平移，导致原有间隙仍在。

核对 `Assets/_Project/Data/Layouts/S2_TombEntrance_layout_r03.json` 的 floor、spawn 以及 `Assets/Editor/Chapter1/TombEntranceBuilder.cs` 的生成结果。R03 报告里的 0.051 u 是角色根节点到碰撞轮廓的距离，另外检查实际靴底。重建后复核三处接地、出生、刻石调查、鞋印蹲看和门槛可达。

## 2. 上下坡连续走跑，保留主动跳跃

按[上坡录像位置](../ForDesignScreenShot/2026-12-08_for-s2-r04-review/4.PNG)（R03 约 0:17）和[反向机位](../ForDesignScreenShot/2026-12-08_for-s2-r04-review/4a.PNG)复现。先记录原版在平地、坡脚、坡中和坡顶的表现，完成接地调整后再走同一路线。用默认跑与 Shift 步行各往返一次，方向持续按住。检查移动是否停顿、脚步节奏以及手腿是否闪入起跳、腾空或落地受身。

`PlayerController2D.CheckGrounded` 以胶囊向下投射判断接地，`NiamhMotionV8Presentation` 依据 IsGrounded、速度和落地状态选择动作。将卡顿帧与跳跃输入、地面命中、水平及垂直速度和实际动作对照，再修正导致卡顿的环节。若实机动作与速度均连续，另外检查录像采帧。普通坡面移动连续播放对应的走或跑；在坡中向上、向下分别按 Space，都能正常离地、落地并接回走跑。若涉及共享角色代码，另在第一章平地复核走、跑和原有跳跃受身。

## 3. 分开设置交互提示和调查正文

- [图 5](../ForDesignScreenShot/2026-12-08_for-s2-r04-review/5.PNG) 的 “Press E to examine the stone” 移到角色脚下的地面线以下，水平居中。直接沿用[图 7 森林关卡](../ForDesignScreenShot/2026-12-08_for-s2-r04-review/7.PNG)的操作提示字体、字号、金色、细线框与角饰，给按键 E 加同款下划线。
- [图 6](../ForDesignScreenShot/2026-12-08_for-s2-r04-review/6.PNG) 的 “Three spirals are cut into the stone.” 保留当前正文字号，以图中橘框为位置参考，整体稍向下移，仍在角色头顶上方。文字颜色、线框和角饰沿用图 7。按键下划线用于操作键。
- 当前 `ChapterHUD.SetPrompt` 调用 `TombEntranceSequence.ShowLocationPrompt`，而 S2 把提示和正文送进同一个 SetCaption。复用森林现成 HUD 样式、按键格式与按文字宽度适配的框，将提示与正文的位置分别控制。靠近刻石、按 E、等正文退场、走开再返回，检查两个框切换、隐藏与重入。复核鞋印提示、章封和临时结尾的显隐及排版。

## 一次回传

工作站将报告写到 `Docs/S2_Playtest_R04.md`，将连续原速实机录像和截图放在 `Docs/References/S2_Playtest_R04/`。主片覆盖走跑上下坡、坡中主动跳跃和刻石交互。附同机位三张靴底接地图、操作提示与正文各一张。报告列出卡顿复现及诊断依据、实际改动、重建后的接地和交互结果，并注明 MP4 对应时间点及仍需负责人看样的地方。
