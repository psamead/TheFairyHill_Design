# 第一章村庄 · 底部说明统一高度

2026-12-09，TheFairyHill2D 工作站待执行。负责人已试玩 S2 R08，本轮反馈针对 Ch1_S1_Village。先读工程 AGENTS.md 与设计仓 TechnicalArt/UNITY_AGENT_RULES.md，在实际工程保护已有工作区和手调布局。

## 画面目标

以[图 17 开门前](../ForDesignScreenShot/2026-12-09_for-village-bottom-hints-review/01_gate_interaction_prompt.png)中 “Press E to push open the gate” 的底部居中位置为基准。[图 18 开门后](../ForDesignScreenShot/2026-12-09_for-village-bottom-hints-review/02_gate_open_feedback.png)的 “The gate swings open.” 以及本节其他底部操作提示、短时反馈和说明都应在同一高度出现。文字切换时，两次金框的垂直中心重合，文字仍在各自框内居中，框宽随句长调整。

## 工程接入

已核对 Core_Persistent.unity 和 Chapter1SceneBuilder：PromptFrame 以底部中心为锚，偏移 Y=85；MessageFrame 以画面中心为锚，偏移 Y=-360。按 1920 × 1080 参考画布换算，两框中心分别距底边 85 和 180，相差 95 个画布单位。使用现有 PromptFrame 位置作为村庄底部说明的共同基准；缩放后继续对齐。

从 VillageGate、PlayerController2D 和 ChapterHUD 的 SetPrompt、ShowMessage、ShowInteractionFeedback 追踪村庄实际使用的文字入口，包括运行中创建的底部说明。多个入口共用位置时确保只显示当下有效的一条，反馈结束后重新判断角色当前位置的提示。保留文案、字号、按键下划线、金框、显示时长和顶部操作栏。Core HUD 跨关复用，注意村庄退出与再次进入时的状态，保留森林及古墓原有布局。

## 实机验收和回传

在村庄从接近木门、显示 E 提示、按 E 到出现结果文字录一段连续 Game View MP4。以同一分辨率截取前后两帧，测量两框中心距 Game View 底边的距离，并以水平参考线做对照。另在缩放窗口复核，列出实际覆盖的其他底部说明和离开村庄后的检查结果。报告写入工程 Docs/Ch1_Village_Bottom_Hints.md，录像与截图放在 Docs/References/Ch1_Village_Bottom_Hints/。注明修改、检查结果和未验证项。
