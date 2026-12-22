# 石廊第二节　试玩修订与工作站验证依据

<!-- N17-review -->
**2026-12-22　截至 N17　后续状态**　[N15 已发布](../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/02_Publish.md)，[N16](../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/S3_Section2_N16.md) 穿门回主菜单。R12 设计已确认，[N17 已接入与分段复测](../ForDesignScreenShot/2026-12-22_for-niamh-silver-eyes-n17/References/Niamh_SilverEyes_N17/Feedback.md)。工作站后两轮未发布，N17 银灰瞳实机效果获负责人认可。[新版总览](../StoryDesign/N17_REVIEW_2026-12-22.md)。下文保留当时状态。
<!-- /N17-review -->

2026-12-22　供技术美术、开发、测试和接续 Agent 使用。[设计与试玩](../StoryDesign/S3_SECTION2_N15_2026-12-22.md) · [Word](石廊第二节_石刻传光与石门移位_开发与反馈_N15_2026-12-22.docx) · [PDF](石廊第二节_石刻传光与石门移位_开发与反馈_N15_2026-12-22.pdf) · [N15 唯一执行单](../CommandForAgentToInitialRun/2026-12-22_S3_Section2_N15_Unity.md) · [04:10 接单](../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/00_Received.md) · [交付与发布回执](../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/README.md)。此页说明改动原因，执行以唯一单为准。

## 从反馈定位修改层

| 版本与现象 | 采用处理 | 怎么验证 |
|---|---|---|
| [R05](S3_SectionTwo_R05/README.md) 拾取规则混杂、墙前有局部卡顿 | 复用森林断绳卡。花按 E，石字自动。镜头横轴单变量对照 | 比较 x 9.6–28.8 段内外双向帧耗、镜头增量、角色位置和 GC。没有测量就不能归因 |
| [R06](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R06/README.md) 石刻回应看不清 | 胸前、金线、刻痕、星芒、脉冲依次出现，显路之后刻痕留金 | 跳过和正常播完后都回到可 Q |
| R07–R09 光河、角色成熟、石板数错 | [按局部取参考](../MJ_ref/Scenes/S3_TombCorridor_v1/Section2_R01/R10/README.md)，R08 双镜保留，R09 改发饰放弃 | 先看手中十字光心与四板空隙，再核对细线 |
| [R10 站位](../ForDesignScreenShot/2026-12-22_for-s3-section2-r10-feedback/02_stance.png) 人物退得过远 | [inspectionPose](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R10/gold.js) 取脚底和相对距离，光独立画 | 正背、左斜背、右斜背都比较进入和退出 x。透明度只作用于人物 |
| [R10 门扇](../ForDesignScreenShot/2026-12-22_for-s3-section2-r10-feedback/03_door.png) 柱子挡门 | [门扇绘制](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R10/gate.js) 固定门柱先画，门和字同层向左 281/1600 | 取滑动中帧核对文字盖过柱面，最终仍可见完整门扇 |
| 白底漏提示，双镜缺旁白 | [分段帧](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R10/index.html) 补浅底右下提示和双镜英文 | 720p、1080p 都看字与光心，不能误用物件页居中排版 |

## 握手点和时序

- 先祖从纯白计时。0.40 秒蓝点，0.64–1.80 秒显图，3.10 秒退光，4.10 秒开始回场，4.82 秒完成。提前按键淡回，Esc 可跳。先祖记忆只计一次。
- E 从站稳计时。交点 x≈32.838，距离 ≤0.25 时正背。视觉位移不超过 0.24，完全重合时转身完成后人物保留 46% 不透明度。现场 0.58 秒送光，1.20 秒刻痕回应，1.95 秒切第一镜。
- 第一镜 3.6 秒，第二镜 4.4 秒。网页 1600×900 画布，金线从 (617,553) 到 (1286,352)，下一镜星芒 (1371,635)。场内从 2.50 回接至 6.00，合计 13.45 秒为推算值。检查入场、按键推进、跳过及第一次 Q 时碰撞。门开 1.16 秒，95% 后通行。
- 以 N14 既有进度和运行脚本为起点。保留 4 个里火 ID，按实际存量递增。角标 Available = 持有总数减已嵌数量。落花与先祖缺任一项先允许补拿。

## 已验证到哪一步

1. 网页输入快照以 Edge 脚本模拟固定步推进，检查 27 项至出口，含四火、白场回场、双镜、单板、石字、错序、正确嵌入。另用 845×624 视口定位 7 帧，三站位进出 x 一致。见[标注与定位帧](../ForDesignScreenShot/2026-12-22_for-s3-section2-r10-feedback/README.md)。脚本调用状态函数，不代表真实手操或帧耗。
2. [快照清单](unity_drop/2026-12-22_S3_Section2_N15/transfer_manifest.json) 已复制并由工作站复核 85 项输入及 25 项基线。接单时原工程 main 为 5b3848047，Unity 6000.3.24f1 编辑模式，0 错误、7 警告。不能将启动现场当作改后编译。
3. 等原工程编译、连续走法、补拿、重进、跳过、声音与性能实测。报告及反馈复制校验并回传 01_Delivery 后，仅工作站按任务授权推 Unity 仓 Git 和 LFS，再查 02_Publish 各自结果。设计仓暂不推送。
4. 设计、开发及提示词三份新稿各保留 Word 与同名 PDF。2026-12-22 用 Microsoft Word 与 LibreOffice 双导出，逐页核对 4、3、2 页。标题、正文与表格实查微软雅黑，归档 PDF 取 Word 导出。图源见对应图注。
