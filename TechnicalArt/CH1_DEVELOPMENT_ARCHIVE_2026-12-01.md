# 第一章早期开发档案

2026-12-01 整理，供制作人员与接手 Agent 查询。覆盖 2026-10-26 至 11-30 留有任务、制作记录或回报的第一章工作。从 [人读试玩回顾](妖精丘陵_第一章早期开发回顾_2026-12-01.docx) 看开发顺序，从 [总交接](../handoff.md) 和 [任务单索引](../CommandForAgentToInitialRun/README.md) 查当前入口。按下表定位当时的方案及证据，开始实施前核对当前场景、代码与工作区。Unity 工程是独立仓库，下文的 `Docs/` 均相对于 Unity 工程根目录。

## 1. 各阶段的四类记录

| 阶段 | 人读 Word | Agent 规范及实机证据 | Handoff 与项目知识库 |
| --- | --- | --- | --- |
| 10-26 主菜单美术、输入与音乐 | [早期开发回顾 §1](妖精丘陵_第一章早期开发回顾_2026-12-01.docx) | [菜单进度](MENU_UNITY_PROGRESS_AND_DESIGN_BACKLOG.md) 记录菜单音乐与悬停音的负责人 Play Mode 确认；Start 去向以较新的序章流程为准。Unity `Docs/MainMenu_AgentHandoff.md` 保存引擎端位置 | [菜单交接](MENU_UNITY_HANDOFF.md) · [音频经验](AUDIO_PIPELINE.md) |
| 10-29–11-05 村庄与森林，v2/v3、A–G 分批 | [早期开发回顾 §1](妖精丘陵_第一章早期开发回顾_2026-12-01.docx) | [v2](CH1_UNITY_REVISION_v2.md) · [v3](CH1_UNITY_REVISION_v3.md) · [A–G 修订](CH1_UNITY_REVISION_v3_fix.md) · [编译、布局与试玩记录](CH1_UNITY_PROGRESS.md) · [按轮原图](../ForDesignScreenShot/README.md)。11-01 首次 v3 回退的原因未定位，后续分批记录各自的验证范围 | [场景交接](CH1_UNITY_HANDOFF.md) · [场景制作经验](LESSONS_SCENE_PIPELINE.md) |
| 11-14–18 妮芙 v8、表面动作音、铁十字架双动作 | [v8 试玩](妮芙动作试做与Unity试玩记录_v8.docx) · [动作声音提案](妖精丘陵_章节过渡与妮芙动作声音设计_v1.docx) · [双动作制作](妮芙十字架双动作使用规则与制作交接_v1.docx) · [早期开发回顾 §2](妖精丘陵_第一章早期开发回顾_2026-12-01.docx) | [v8 素材、任务与回报入口](../TechArtAsset/Characters/Niamh/Motion_v8/UNITY_TRIAL_README.md) · [声音设计与实机更正](CHAPTER_TRANSITIONS_AND_SURFACE_AUDIO_v1.md) · [举高动作试装](OPENING_IMMERSIVE_CROSS_RAISE_TRIAL_2026-11-18.md)。Unity 保留 `Docs/Niamh_Surface_Audio_Unity_Handoff.md` 与 `Docs/Opening_Immersive_Cross_Raise_Unity_Handoff.md` | [场景交接](CH1_UNITY_HANDOFF.md) · [角色动作经验](LESSONS_CHARACTER_ANIMATION.md) · [音频经验](AUDIO_PIPELINE.md) |
| 11-14–28 序章占位、画面制作、五镜/v9、旁白 A/B、字幕和村庄淡入 | [五镜复盘](开场五镜制作复盘与Unity交接_v9.docx) · [试玩修订](第一章序章转场与十字架首次破障_试玩修订_2026-11-26.docx) · [试玩和小挎包](妖精丘陵_第一章试玩与小挎包图解_2026-11-28.docx) · [早期开发回顾 §3](妖精丘陵_第一章早期开发回顾_2026-12-01.docx) | [五镜规格](OPENING_FIVE_SCENES_2026-11-24.md) · [旁白 B](OPENING_STORY_B_2026-11-24.md) · [字幕实测](../ForDesignScreenShot/2026-11-26_for-opening-caption-fixed-size/README.md) · [入村站稳实录](../ForDesignScreenShot/2026-11-28_for-village-jump-and-forest-hud/README.md)。两种分辨率核对可见首帧，结束淡入后才恢复操作 | [故事画接续](../STORYBOARD_RESUME.md) · [故事画知识库](STORYBOARD_KNOWLEDGE_BASE.md) · [MJ 提示词经验](../MIDJOURNEY_PROJECT_LESSONS.md) |
| 11-26–28 结纹框、金圆、G 挎包与 Q 教学、褐皮绿布 | [圣物页首轮](妮芙的小挎包_圣物页首轮图解_2026-11-26.docx) · [材质选图](Satchel_Materials_2026-11-28.docx) · [早期开发回顾 §3](妖精丘陵_第一章早期开发回顾_2026-12-01.docx) | [背包规格](../INVENTORY_SYSTEM_DESIGN.md) · [工作站任务](../CommandForAgentToInitialRun/2026-11-28_Village_Entry_Jump_Satchel_HUD_Unity.md) · [拾取到破障实录](../ForDesignScreenShot/2026-11-28_for-village-jump-and-forest-hud/README.md)。F 是早期试装，11-28 后续回报验证 G，持物进入红墙前教学区域后才解锁 Q | [总交接](../handoff.md) · [场景制作经验](LESSONS_SCENE_PIPELINE.md#2026-12-01-第一章试玩的复查方法) · [生成与取图记录](../MJ_ref/UI/Satchel_2026-11-28/README.md) |
| 11-26–30 首次破障、静态长椭圆、光丝、先闪后射、命中星芒 | [序章和首次破障图解](第一章序章转场与十字架首次破障_试玩修订_2026-11-26.docx) · [慢走与十字光](妮芙慢走与十字光试玩修订_2026-11-30.docx) · [早期开发回顾 §4](妖精丘陵_第一章早期开发回顾_2026-12-01.docx) | [细束变宽](../ForDesignScreenShot/2026-11-28_for-iron-pulse-beam/README.md) · [光丝与原速实录](../ForDesignScreenShot/2026-11-30_for-iron-pulse-motion/README.md) · [闪光节奏](../ForDesignScreenShot/2026-11-30_for-jump-landing-and-pulse-timing/README.md) · [星芒同转及 2.40 旧版实录](../ForDesignScreenShot/2026-11-30_for-walk-speed-and-glint/README.md) | [总交接](../handoff.md) · [场景制作经验](LESSONS_SCENE_PIPELINE.md#2026-12-01-第一章试玩的复查方法) · [白十字四臂返修](../CommandForAgentToInitialRun/2026-12-01_R03_Impact_White_Cross_Unity.md) |
| 11-28–30 早期跳跃；12-01 走跑落地续作 | [早期跳跃图解](妮芙早期跳跃动作_开发图解_2026-12-01.docx) · [走跑跳试玩](妮芙走跑跳与落地_试玩总结_2026-12-01.docx) | [现行实现及早期动作演变](NIAMH_RUN_JUMP_2026-12-01.md) · [落地原速证据](../ForDesignScreenShot/2026-12-01_for-released-run-landing-r02/README.md) | [跑跳接续](../handoff.md#2026-12-01-妮芙跑跳接续) · [角色动作经验](LESSONS_CHARACTER_ANIMATION.md) |

共享 Obsidian 入口为 `TheFairyHill2D/Knowledge Base Index.md`，其中 `Chapter I Development Lessons 2026-12-01.md` 将菜单、场景、声音、背包、光束和走跳的可迁移方法接回各自原始记录。

### 12-01 首次破障命中光收尾

| 资料 | 本轮记录 |
| --- | --- |
| 人读 | [首次破障十字光开发与验收](首次破障十字光_开发与验收_2026-12-01.docx)用三帧说明 R03 补齐、R04 叠层到 R05 收尖与脉动。 |
| Agent 与实施 | [现行技术记录](FIRST_IRON_PULSE_IMPACT_2026-12-01.md)记 shader 路径、实机时间码和接入边界。[工作站收尾单](../CommandForAgentToInitialRun/2026-12-01_R05_White_Cross_Closeout_Unity.md)保留原实施单并跟进 Unity 推送。[实机归档](../ForDesignScreenShot/2026-12-01_for-white-cross-pulse-r05/README.md)保留原始标注、全幅有声录像、局部 GIF 和报告。 |
| 交接 | [总交接](../handoff.md)、[故事接续](../STORYBOARD_RESUME.md)与[第一章实机进度](CH1_UNITY_PROGRESS.md)记录负责人已确认，下一项在首次光束出射前加入故事幻灯片。 |
| 知识库 | [项目知识库](LESSONS_SCENE_PIPELINE.md#2026-12-01-首次破障命中光的复查)与共享 Obsidian 的 The Fairy Hills 知识库记录整体放大与单层脉动的辨别方法、原速录像和固定落点取样。 |

人读图解沿用已验版的 A4 和微软雅黑样式，使用编号标题、双列表格、深绿表头和实录图注。Word 与 LibreOffice 导出均为一页，已检查排版与字体。

## 2. 接手时如何判读状态

- 占位故事画、已选配乐和离线动作分别记录来源及获批用途。作为游戏内占位或单独试听获批的素材，继续用原回报中的集成和审美验收状态。
- 读取 `CH1_UNITY_PROGRESS.md` 的当轮条目后，再查后续轮次。碰撞框、开包键和光束时间随版本变化，优先使用当前运行设置。旧任务正文和已发送版本保留供追溯。
- 声音听感、视觉确认和实际上机证据各有出处。11-14 表面动作音有触发记录，游戏终混仍缺负责人确认。11-30 已记录白线与四芒星共享旋转坐标。负责人随后要求补齐四臂，工作站逐轮试调，12-01 确认 R05 收尾。[R03 实录](../ForDesignScreenShot/2026-12-01_for-impact-white-cross-r03/README.md#工作站回报) · [R05 实录](../ForDesignScreenShot/2026-12-01_for-white-cross-pulse-r05/README.md#工作站回报)

## 3. 本轮文档核对

对照 Agent 接手材料规范第 5.7 节与人读 Word 统一版式。新 Word 回顾使用 A4、微软雅黑、编号标题、绿色表头与来源图注，已在 Word 和 LibreOffice 逐页检查。历史图解继续作为各版素材和设计意图的证据，比如 11 月 24 日 OP03 与 BG02 背景原图档沿用当时的 Letter 版式。早期 v2/v3 任务、回退和截图保留当时写法及时间。首批 v3 回退原因、早期个别试玩的输入方式、Discord 完整回执与动作音效终混仍留待补证。[Agent 接手材料规范](../AGENT_PROCESS_GUIDELINES.md) · [人读 Word 统一版式](人读Word文档统一版式规范.md)
