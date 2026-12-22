# 2026-12-22　N17 妮芙银灰瞳 · 五张原画、六处显示

项目与读者　The Fairy Hills · TheFairyHill2D 工作站 Codex 06。请在原工程实施本轮美术返修并回传。
状态　负责人已确认 R12 对照稿，待 Unity 接入与实测。上一轮 [N16 报告](../ForDesignScreenShot/2026-12-22_for-s3-section2-n16/S3_Section2_N16.md) 已交，勿重跑。与设计端 17 号尾声分开。
目标　原来偏亮的灰白瞳改为柔和银灰。保留眼形、小高光、线稿、奥伊芯和其余画面。只接这五张图，无新玩法、全局调色、程序降亮或整场重建。保留 N16 本地工作及手调现场。本单无 Git 提交、push 或 LFS 上传授权。

## 接单与基线

1. 先读本机 AGENTS.md、Docs/AI/CurrentHandoff.md、Docs/AI/UnityProjectContext.md、Docs/S3_Section2_N16.md。派单时 main 指向 947d1fdfca01380d53bf2398d0ab222b6f4b5b81，N16 在该提交之上本地实现。核实实际分支、HEAD、工作树、暂存区、未跟踪改动、未保存场景、Game View 和 Console。保护全部现场，不清理、不回退、不覆盖手调。
2. 回传目录 D = \\Haoxi-SurfaceP\Users\Administrator\Documents\MyFlie\AsArtPortfolioTeaching\Animation_yichun\ShareWorkFolder\ForDesignScreenShot\2026-12-22_for-niamh-silver-eyes-n17
3. 检查 D/00_Received.md、D/01_Delivery.md 与本机 Docs/Niamh_SilverEyes_N17.md。已交付勿重跑，已接则续做。初接写 D/00_Received.md，含时间、任务单 SHA-256、现场及输入核对。共享暂不可写则本机留证并继续独立步骤，恢复后回传。
4. 设计端仅预置 Docs/References/Niamh_SilverEyes_N17_Input/ 并登记入口，未改 Assets。核对 transfer_manifest.json 的 SHA-256 为 F80279AE4FC07E9DC4B5AF44F8F762CEB4B6FEC4169FFF7ABCAC7D4C02C3769B。校验本目录 copied 7 项及工程根 existing 12 项的长度、SHA-256。若有差异先辨明本地变更并保护，勿盲写。缺件可从 [同版交接包](../TechnicalArt/unity_drop/2026-12-22_Niamh_SilverEyes_N17/README.md) 核对。仅五个 v3 PNG 用于游戏，静态对照和 verified.json 不导入。

## 接入

源图全部为 *_eye_v3.png。下表运行路径相对 Assets/_Project/Resources/S3Section2/。先按清单核实当前 *_eye_v2.png 与 .meta，并将旧 PNG 和对应 .meta 原样留档至本机 Assets 外的版本备份目录，核验哈希。旧设计稿见 [R05](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R05/Eyes/index.html)。按表更新现有贴图内容，使用原路径和原 .meta 保持 GUID、导入参数、Sprite 与 Resources 名称不变。不要在 Resources 再放一份 v3。记录 v3 到旧路径的映射和更新前后 SHA。内容已匹配则跳过。

| R12 输入 | 运行贴图 | 原 GUID | 核对场合 |
|---|---|---|---|
| OP01_meadow_eye_v3.png | OP01_meadow_eye_v2.png | 3c41141bfcc62ee4eacc158642603cfa | 序章草地对白及 CHAPTER I / ASTRAY |
| OP03_chase_eye_v3.png | OP03_chase_eye_v2.png | 6b62ca5c111d6f148aab71edfd7f1ce5 | 村口追跑远景 |
| FP01_cross_eye_v3.png | FP01_cross_eye_v2.png | e79640fb86a3d1540b84634996d3b8a0 | 森林托付铁十字 |
| HM02_paint_eye_v3.png | HM02_paint_eye_v2.png | 72f914a351a6c144bb7de61f656a361e | 画簪 I made it for her. |
| HM03_wear_eye_v3.png | HM03_wear_eye_v2.png | b34a7058265443f41954825afbb5b804 | 戴簪 She liked it that way. |

- 检查 Opening_Chapter1.asset 中 OP01 正文与 chapterImage 仍共用同图。沿用原章卡暗幕、停留与淡出，不能在图上再压暗。OP03 在实际远景辨认。核对铁十字首次剧情和背包回看、发簪首次和 S3_HairpinReplay 两页的实际 Sprite 与动态加载路径。注意可能存在的 Builder 旧来源，勿重建场景。若发现其他独立的运行引用，先查证，仅对属于这六处的错接做最小修复并报告。
- [R12 设计核验](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R12/Eyes/README.md)。最终图已调色，切勿再减 20%。保留字幕、位置、提示、镜头、过场时长、输入、灯光与菜单。不要改尾声、花海追逐或其他人物。

## 原工程核对及交付

用当前原 Unity Editor 刷新、确认导入和编译状态。实际 Play Mode 从菜单查看 OP01、OP03、标题稳定帧和进村。再分段检查森林铁十字及石廊发簪首播与回看，确认退出控制恢复。可参考 Docs/S3_Section2_N15.md 的分段起点。无需新测试工程或整场重建。保留六处 1080p Game View 原帧、三处回放对照及 720p 追跑与压暗章卡证据。附一段或分段原速录屏、时间点及可读索引，记录使用的定位、模拟输入、手操、Console 前后差异、未验项与交还 Editor 状态。禁止用设计图代替实机或声称已人工验收。

本机写 Docs/Niamh_SilverEyes_N17.md 与 Docs/References/Niamh_SilverEyes_N17/，更新本机进度和接续。回传 D/Niamh_SilverEyes_N17.md 及同名相对 References 证据含 Feedback.md，核对链接、长度和 SHA-256 后最后写 D/01_Delivery.md。若受阻记录实际进展与阻塞，勿假报完成。交回后停止，勿推送。

