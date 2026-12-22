# N15 至 N17　开发与实测复核

2026-12-22　工作站 06，Unity 6000.3.24f1。供原工程接手与设计对照。[阅读入口](../StoryDesign/N17_REVIEW_2026-12-22.md) · [N15 派单时的技术稿](S3_SECTION2_PRODUCTION_N15_2026-12-22.md) · [六图反馈](../ForDesignScreenShot/2026-12-22_for-s3-section2-n16-feedback/README.md)

## 1. 从卡顿查到跟随取样

[N15 报告](../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/S3_Section2_N15.md) · [相机分区](../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/References/S3_Section2_N15/Camera.csv) · [修改前](../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/References/S3_Section2_N15/Before.csv) · [修改后](../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/References/S3_Section2_N15/After.csv)。第二节局部 x 9.6–28.8 为跟随区，10–23.9 为平地子集。两侧静止区是对照。1080p 不录制，恒向右再向左，固定物理步长 0.02 秒，插值开启，跑速约 5.6。只改 SectionTwo.LateUpdate 水平跟随的取样。

| 跟随区 | 向右 | 向左 |
|---|---|---|
| 相机每帧位移 p95，像素 | 11.20 → 1.33 | 11.20 → 1.28 |
| 相机静止帧占比 | 89.09% → 0 | 89.12% → 0 |
| 帧间隔 p95，毫秒 | 2.278 → 2.370 | 2.277 → 2.279 |

p95 表示第 95 百分位。修后角色横坐标保持 960。平地子集向右另为 1.35 像素。不能将录制时补帧的 30 fps 视频用于评估卡顿。分配计数器全零也不能证明零分配。

[连续走廊](../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/References/S3_Section2_N15/Feedback.md)带前章条件，从第一节进入第二节。四次收火到 9，石字 1、3、2，开门 2、1、3。门和字向左 3.372 单位，1.16 秒，95% 放行。两次过门只发一次事件。N15 的返回走廊逻辑已由 N16 的回菜单流程取代。N15 曾有刷新命令超时，后续导入与检查完成。

## 2. 补光与穿门

[N16 实现](../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/S3_Section2_N16.md) · [灯光输入](../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/References/S3_Section2_N16/LightingInput.txt) · [性能与重进](../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/References/S3_Section2_N16/PerformanceAndReentry.txt) · [门口输入](../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/References/S3_Section2_N16/DoorInput.txt)。局部 x 加 64 得世界 x。Renderer2D 下妮芙使用 Sprite-Lit-Default，墙和板为不受光材质。保留原四火触发，峰值 0.96，余光倍率 0.32。新增灯 RGB 95/220/255，360°、衰减 0.7、无阴影，进入一次创建。

| 位置 | 局部坐标 | 强度，内外半径 |
|---|---|---|
| 壁画、通道、石碑 | (19.5,1.4)、(23.6,1.7)、(32.84,2.2) | 0.31、0.23、0.31。半径 0.7/5.4、0.7/5.0、0.8/5.4 |
| 四板与上层 | (30.2,3.6)、(24.55,5.15)、(18.55,6.7)、(12.55,8.25)、(4.325,9.8) | 各 0.24，1.0/5.5 |
| 领口 | LateUpdate 插值跟随 | 0.60，0.85/2.65 |

[关](../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/References/S3_Section2_N16/BeforeFill.jpg)与[开](../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/References/S3_Section2_N16/AfterFill.jpg)九灯。壁画处 4 个 1.7 秒静止窗口按关、开、开、关取样，帧间隔 p95 依次为 2.470、2.416、2.414、2.467 毫秒。不能推断跳跃最差帧或其他设备表现。重返后已计 4、触发器启用数 0、四个灯半径均为 4.6。

穿门时 ChapterPause 锁输入，速度清零，隐藏背包、HUD 和提示。forceRenderingOff 覆盖角色子渲染器，关闭十字、光束和跟随灯。保留上层机位，帧末采样缩到 1/16，再双线性放大并压暗。标题 (0,38) 74 号，提示 (0,−65) 30 号。E 放开再按一次，ChapterSceneLoader.ReturnToMenu 只调用一次。旧监听器保留到主菜单加载完成。

[控制台](../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/References/S3_Section2_N16/Console.json)保留采集脚本空引用及 4 警告。早期机位回落、监听器交接空档已修，末次 1080p 与 [720p](../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/References/S3_Section2_N16/720p/FinalDoorInput.txt) 复测可返回、导航和重开。门口录像为独立定位，预给三块未嵌石字及开门条件。

## 3. 接图与回放

[N17 报告](../ForDesignScreenShot/2026-12-22_for-niamh-silver-eyes-n17/Niamh_SilverEyes_N17.md) · [GUID 映射](../ForDesignScreenShot/2026-12-22_for-niamh-silver-eyes-n17/References/Niamh_SilverEyes_N17/AssetMapping.csv) · [像素变化](../ForDesignScreenShot/2026-12-22_for-niamh-silver-eyes-n17/References/Niamh_SilverEyes_N17/PixelCheck.json) · [实际导入记录](../ForDesignScreenShot/2026-12-22_for-niamh-silver-eyes-n17/References/Niamh_SilverEyes_N17/Imported.txt) · [原帧与时间](../ForDesignScreenShot/2026-12-22_for-niamh-silver-eyes-n17/References/Niamh_SilverEyes_N17/Feedback.md)

- 五张 R12 v3 PNG 接入 Assets/_Project/Resources/S3Section2 的既有 v2 路径，五个 .meta 不变。工作站旧稿在 Docs/Backups/Niamh_SilverEyes_N17/pre-R12。未运行场景生成器，没改场景、脚本或全局颜色。重建后若结果回退，先核对以下运行引用。
- Opening_Chapter1 的正文和 chapterImage 共用 OP01，章卡 3.5 秒、淡出 1 秒、稳定亮度 0.64。OP03 为追跑。FP01 走 FirstIronPulseStory。TombCorridorBuilder 内的 R08 仅为备用，启动时 TombCorridorSequence 以 S3_HairpinReplay 覆盖，首播和回放都应核对。
- 森林从 x 45.6 定位，银簪从 x 23.28 带前置条件定位。序章从菜单进村。模拟按键和指针，1080p 六处与三页回看，720p 追跑和章卡。交还编辑模式 MainMenu，0 错误、0 警告、5 条日志。未做完整人工通关或独立构建。

## 4. 交还与发布

[发布记录](../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/02_Publish.md)只适用于 N15。Unity 先后提交 827d600、947d1fd。140 条路径对应 137 个 LFS 对象，独立下载首次 130 个，另 7 个重试通过。N16 和 N17 均未提交和推送。负责人在回传后认可 N17 银灰瞳实机效果。设计仓本次 Git 与 LFS 发布范围截至 N17。负责人已认可银灰瞳实机效果。保留用户现场。截至 N17 回传，三轮均已交付，无需再派。
