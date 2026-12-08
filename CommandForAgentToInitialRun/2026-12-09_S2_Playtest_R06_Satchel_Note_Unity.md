# 古墓入口 R06 · 查看脚印、挎包笔记与金色编结边框

工作站已回传 Docs/S2_Playtest_R06.md。[R07 任务单](2026-12-09_S2_Playtest_R07_Note_Images_Track_Glow_Unity.md)接续本轮试玩反馈。

**2026-12-09 · The Fairy Hills · 工作站 Codex 执行，负责人试玩验收。** 当前状态为负责人确认范围、待工作站接单。前轮[执行记录](2026-12-08_S2_Playtest_R05_Clues_HUD_Unity.md)和工程报告已归档。R05 在实机验证过刻石、脚印与门槛顺序，本轮基于该结果修改调查表现、接入两张已制作的框和新增笔记页。

派发时工程 HEAD 为 `47ba479`，工作区有既有修改。执行前核对实时 Git 状态与当前打开的工程，保护既有布局和手调值。本轮使用第 2 节链接的 Relics Slim 和 Settings 成品；三项工作及统一验收、报告和媒体回传位置均见下文。

在工作站实际打开的 TheFairyHill2D 工程内实施并试玩。先读工程 AGENTS.md、共享设计仓 TechnicalArt/UNITY_AGENT_RULES.md 和工程 Docs/S2_Playtest_R05.md。保留现有手调值，核对生成来源和当前场景。负责人本轮三项反馈的[原图 12–14](../ForDesignScreenShot/2026-12-09_for-s2-r06-review/README.md)已归档。

## 1. 妮芙站着查看脚印

对照[图 12](../ForDesignScreenShot/2026-12-09_for-s2-r06-review/12.PNG)。玩家按 E 后，妮芙双靴站稳，髋部保持站立高度，上身从腰胯向前俯，头随之低下，目光落到脚前的印迹。侧面应能一眼看清腿在支撑身体。短暂停留后抬头直身，再交还移动控制。检查两种朝向，尤其是俯身最深的一帧，避免整个人绕根节点倾倒或裙摆埋入路面。

从 TombEntranceSequence 的脚印调查流程和 NiamhMotionV8Presentation.SetTrackInspection 定位当前表现。保留角色原有衣装、朝向、脚底位置、头顶正文和调查结束时机；同一地点重复调查也能平顺地回到站姿。

## 2. 接入设计端已补齐的两张编结框

[图 13](../ForDesignScreenShot/2026-12-09_for-s2-r06-review/13.PNG) 的 Relics 圣物内框使用 [888 × 584 收细版透明 PNG](../TechArtAsset/UI/Frame/R06/UI_Relics_IronCross_Frame_R06_Slim.png)。设计端按最新反馈将编结边条和角饰缩至上一版的 65%，保留原框占位。[同尺寸对照，右侧为现行版](../TechArtAsset/UI/Frame/R06/R06_Relics_Thickness_Comparison.png)。[图 14](../ForDesignScreenShot/2026-12-09_for-s2-r06-review/14.PNG) 的 Settings 整框使用 [1800 × 960 透明 PNG](../TechArtAsset/UI/Frame/R06/UI_Settings_Frame_R06.png)。两张均已由设计端用 PhotoCraft 从原图续接边条，四角及完整边长已画入各自的纹理。

工作站将两张 PNG 复制到 Unity 的 Art/UI/Frame，按 Sprite (2D and UI)、Single 导入。RelicSatchel.prefab 的 Gold Celtic frame 和 MainMenu 的 SettingsCard/Celtic Frame 分别改为对应整框，使用 Image.Type.Simple，按既有矩形满铺。Relics 框的现行变换使最终显示区域约为 444 × 292，Settings 卡片为 900 × 480。检查并停用 Relics 边条上用于遮缝的旧金点，保留外层细框、皮包本身的装饰和交互。同步 MainMenuSceneBuilder 的框引用及绘制方式，并核对挎包 prefab 的生成来源。常用窗口及缩放后分别对照两张标注，回传实机截图。

## 3. 挎包新增 Note，记录已经完成的调查

标签顺序为 Relics、Ogham Stones、Memories、**Note**、Niamh。沿用挎包既有的字体、间距、选中态和开关操作。每条记录采用现场已有英文，按发现顺序排列。玩家可以随时在允许开包时回看。

| 游玩进度 | Note 页可见记录 | 脚印与门槛 |
| --- | --- | --- |
| 初次进入，尚未查看刻石 | 空页，可用简短中性空态；隐藏两条线索的文字 | 脚印及其 E 提示隐藏，门槛保持关闭 |
| 按 E 完成刻石调查 | Three spirals are cut into the stone. | 鞋印出现，靠近后可按 E 查看；此时仍留在洞外 |
| 按 E 完成脚印调查 | 保留第一条，追加 Small shoeprints lead inside. | 两项完成，走到门槛即可触发现有入门过渡 |

从 TombEntranceSequence 的 StoneRead、TracksExamined 和 RelicSatchel 的实际开包流程核对状态归属。让记录与墓门条件取自同一份本次游玩的调查进度。显示脚印、走过脚印、打开 Note 都不会代替按 E 调查；玩家也可以全程不开包直接按调查顺序进门。重复调查仅重播观察，笔记每项保留一条。关包、换页、再次开包能读回，开始新游戏时按现有重置规则清空。沿用已有门槛过渡与临时结尾。

## 实机证据与回报

1. 录一段原速连续、带游戏声的 Game View MP4。在同一轮展示空 Note、查看刻石后的一条、仅有石纹时尝试进门、站姿俯身查看脚印并直起、两条 Note、重查后条数及成功过门。另做一趟全程不开包的过门检查，并验证新游戏空页。报告标出关键时间点与实际到达位置。
2. 截取查看脚印的站姿、俯身最深处和恢复站姿，画面包含双靴与路面。提供 Note 的三种状态，以及 Relics 内框与 Settings 整框的实机截图和接缝局部对照，保留完整四角。简短复核 R05 的 E/Q 提示切换、石纹显印和 G 开关暂停恢复。
3. 文字报告写入工程 Docs/S2_Playtest_R06.md，MP4 与截图放入 Docs/References/S2_Playtest_R06/。注明修改文件、实际检查的窗口尺寸、试玩结果及未验证项，供负责人看片。
