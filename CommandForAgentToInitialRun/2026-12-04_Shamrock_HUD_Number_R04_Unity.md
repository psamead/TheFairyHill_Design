# 2026-12-04 · 幸运草计数数字 R04 实机核对

**执行结果 · 2026-12-04**　工作站已回报。见[两张实机帧与原始标注](../ForDesignScreenShot/2026-12-04_for-shamrock-number-r04/README.md)。负责人已确认数字间距与大小，本轮完成。下文为原执行要求。

**项目与用途**　《The Fairy Hills》。请 Unity 工作站 Codex 在 Game View 核对数字与幸运草的距离和实际字高，回传原尺寸截图给负责人看样。

**版本与状态**　Unity 6000.3.24f1。R03 已走通村庄拾取、森林累计、幻灯片隐藏和返场；原报告在工程 `Docs/Story_Captions_R03_Shamrock_HUD.md`。本轮偏移及字号已经写入工作区，运行时程序集已离线编译通过，R04 实机待核对。工程 HEAD 为实施前检查点 `47ba479`，本轮代码在其后的工作区。

**输入与范围**　[森林里的数字 18 与目标红框](../ForDesignScreenShot/2026-12-04_for-shamrock-number-r04/01_shamrock_number_target.png)是本轮位置依据。[本轮美术决定](../ForDesignScreenShot/2026-12-04_for-shamrock-number-r04/README.md)确认 FP01、FP03、FP04 沿用 R03 深色字心和细金边。R03 报告中的首次破障返场时机仍是观察项。本单验收对象为玩法 HUD 的数字。

**工程参数**　`Assets/_Project/Scripts/Gameplay/ChapterHUD.cs` 的 `CreateShamrockCounter()` 中，数字相对图标右侧的水平偏移从 5 调到 35，垂直偏移为 0，Fondamento 字号从 40 调到 46。以 1920 × 1080 为参考画布，在标注的 0.61 倍 Game View 中约右移 18 个显示像素。红框指示数字落点，两位数字可自然排宽。图标和光晕沿用 R03 的位置与脉动。

**现场保护**　先读工程 AGENTS.md，核对工作区与上述两项参数。使用当前项目及已有人手调的 Core、场景和字体。截图存为本轮新文件，保留 R03 的对照证据。

## 工作站操作与验收

1. 等实际工程刷新并完成编译，在 1920 × 1080 Game View 进入村庄玩法。观察一位数，拾取一株，确认数字加一，字形与发光的叶片之间留有空隙。在亮背景上截一张完整 Game View。
2. 经过入林过场，在森林玩法中继续拾取到两位数；方便时用标注中的 18。按标注相同比例查看：数字左缘落到红框左侧附近，和图标中心在视觉上对齐，比 R03 更大，两位数字完整且不贴光晕。截一张完整暗林画面，记录读数。若位置不合，保留实际帧并说明偏左、偏右或字高差异。
3. 这条路线中顺看入林幻灯片和返场。幻灯片内图标、光晕和数字一起隐藏，返场时累计数延续。记录新增 Console 错误或警告及发生时机。

**回报**　在 Unity 工程 `Docs/References/Shamrock_HUD_Number_R04/` 保存村庄和森林两张原尺寸截图；将实际分辨率、读数、与红框的比对、编译与 Console 结果、未验证项写入 `Docs/Shamrock_HUD_Number_R04.md`。在工作站 Codex 对话回传结果及截图和报告链接，供负责人判断。上一轮完整流程见 [R03 执行单](2026-12-04_Story_Captions_R03_and_Shamrock_HUD_Unity.md)。
