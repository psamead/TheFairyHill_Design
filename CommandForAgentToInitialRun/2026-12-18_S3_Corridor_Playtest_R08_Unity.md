# 2026-12-18　《妖精丘陵》森林与石廊 R08 · 里火收集、双资源翻转、石门与银簪

**2026-12-18　已执行并回传，勿重发。**　[两段实录及证据](../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/README.md)　[接续入口](../STORYBOARD_RESUME.md)。后续视觉返修见 [R09](2026-12-19_S3_Corridor_Playtest_R09_Unity.md)。下方保留原派单正文。

项目与读者　TheFairyHill2D 工作站 Codex、负责人及后续接手人员。此文件是 R08 唯一执行单。请现在接单，完成 Unity 开发、实测和回传。设计端只预置输入和登记入口，未改场景、脚本、运行图。接单过则续做，避免启动两轮。

依据　负责人看过 R07 回传，认可声音与光照、森林宽坑文字可读性。右端防坠暂通过，复现再处理。新指示明确要求在 Unity 做出里火收集、独立计数和翻转显示，另修落门石材及拾簪三镜。[R07 历史单](2026-12-17_S3_Corridor_Playtest_R07_Unity.md)已回报，旧发布授权不延用。设计记录见[反馈](../ForDesignScreenShot/2026-12-18_for-s3-corridor-r07-feedback/README.md)与[清单](../TechnicalArt/unity_drop/2026-12-18_S3_Corridor_Playtest_R08/README.md)。除上述溯源链接及文末回传地址，路径相对工作站本地 Unity 项目。

## 0　接单与开工

1. 首先在本地 Docs/S3_Corridor_Playtest_R08.md 登记接单时间、分支、实际 HEAD、Git 工作区及原 Editor 场景、未保存状态、Console 基线和本单要点。请将接单简讯以 00_Received.md 回传文末目录，若已断连则继续本地任务。只读本单，不能依赖设计机运行。设计端只读核到工作站 main 指向 7d0ba2f，现场以你检查的为准。读本机 AGENTS.md、Docs/AI/ART_ASSET_TRANSFER.md、Docs/S3_Corridor_Playtest_R07.md。
2. 输入目录 P = Docs/References/S3_Corridor_R08_Input/。按 P/README.md 校验 transfer_manifest.json 中 15 份已预置文件与 11 份已有引用，先看 Review/01–08 与 Rules。输入已复制到本机。只将实际用到的图从本地 P/Art 与 P/Gate 派生或复制进 Assets 再导入，场景不可链接 Docs 或共享盘。参考截图、PDF、整张 UI 稿不导入游戏。若有差异先记录，保护用户现场，不盲目覆盖。
3. 允许改动与本轮直接相关的 Assets/_Project/Scripts/Gameplay、专用素材、S3_HairpinReplay.asset、必要的 Core_Persistent 与 Ch2_S3_TombCorridor、局部场景生成器 Assets/Editor/Chapter1/TombCorridorBuilder.cs 及其必要配置。先保全手调值、序列化引用、碰撞、布局和生成器一致性，不全量重建，不改无关场景、输入、字体、音乐和故事。保留旧图、原 GUID、.meta 及他人改动。禁止删图，确认无引用且弃用的才按 deprecated/日期_轮次_用途 保留来源、替代版、原因与 SHA-256，疑问图原位保留。原工程原 Editor 小批修改和 Play Mode 验证，不跑暂停的自动测试套件、临时工程或出包。本轮不推 Git 或 LFS，不操作设计仓版本库。

## 1　必做玩法 · 只收集里火，独立计数

- Ch2_S3_TombCorridor 中让 Niamh 真的能拾取已点燃的蓝色里火。沿用 R07 五盏逐次点燃和原有光照，保留 S3FloatingFire、S3CorridorLights 的视觉与声音节奏。演出中只点亮，不入账。正常结束或 Esc 跳过并恢复可操作后，已点燃且未领的火才可收。按现有幸运草靠近拾取的体验，设置与实际走跳路线相交的触发范围，注意火在人物上方。拾取成功时让火焰和前排计数给出清晰反馈。建议取走火种后留淡的环境光或余焰，避免石廊失去可读性，已领点不可误导玩家再次拾取。
- 参照 ShamrockLight.cs 和 GameState.cs，按场景和稳定点位标识领取。每收集一团新里火，里火数量加一。两种数量相等时仍按最后实际拾取的种类更新前排。停留、折返、重复碰撞、进挎包、章节内重进与回放不重复发放也不丢失。检查拾取过程中切场或暂停。按现有单局生命周期保留和重置，不新造永久存档。
- 负责人最新范围为只收集里火。暂不实现铁十字充能，不增加能量字段、能量条、消耗、升级或商店。现有 Q 技能与剧情光脉不变。幸运草继续独立累计，留给日后购物。两份数量互不抵扣。

## 2　必做界面 · 两个图标在同一个位置前后翻滚

- 对照 Review/02_Shamrock_HUD.png、03_Fire_front.png 和 04_Flip_arrow.png。初始保留原幸运草 HUD。沿用 ChapterHUD.cs 中计数位置、字形、字号 46、颜色描边、间距、对齐和显隐逻辑。用现有幸运草及蓝色 Wisp 图，复用一个前排读数位置。后排图标常可辨，小、淡、略偏左下，没有数字。不要画两套并列数字、固定写 5 或让旧刷新的 ShamrockCount 覆写里火值。
- 收到里火，蓝火向前翻至正常大小和亮度，显示已收集的里火总数。幸运草向后翻，小且淡，草数隐藏。之后收到幸运草，草向前翻回原位并显示累计数量，火往后缩小变淡并隐去火数。前排由最近一次有效拾取决定，保持到下一种拾取。不靠计时自动切回。
- 做看得出前后换位的翻滚。两图标沿互补弧线绕行，前半段旧前排下沉、后退，新前排向上翻出，交错时换层级与数字归属，后半段收稳。建议 0.35 秒、后排约 65% 大小、45% 不透明度起调。图标自身保持正立。不要只淡入淡出。连续同类只更新数字，快速交替以最后有效拾取为准，别丢数、错配或闪出双数。切场、暂停、幻灯片、挎包隐藏及恢复后核对前排和数量。
- 必须演示两个方向。如果正式路线中没有紧邻的草和火，用原工程 Play Mode 临时放入复用正式拾取组件的验证点，走真实触发链，并标明临时点。退出后不保存临时点，不永久新增关卡奖励，不靠手填计数、直接改 HUD 或播放视频代替验证。

## 3　落门要有真实石材表面

Review/01_Gate_slab.png 左上是问题位置。只改入场落下的门板。先试 Gate/S3_gate_slab_r01_U3_download_v1.png 的正面，U1 同目录同后缀为备选。两图 2560 × 7616 是原始候选，未指定最终图。以能看清岩纹和受光为准，取内侧石面、裁掉底座、背景、地影和留白。必要时用透明派生图，记录选图与裁区，避免压扁。不可把整张浅底原图直接贴入门洞。
当前生成器 s.door 与 Door travel 的 SpriteMask 都引用 Slab.png。独立换可见石面，保留门洞遮罩和行程，检查材质与暖光不把纹理冲成黄板。保持封门、黑场、十字蓝光、人物、星芒返场、点火和日光延迟的原节奏。不要给门加符号或改封门插画。

## 4　银簪三个镜头按用途分别接入

P/Art 下三张 PNG 依次复制到 Assets/_Project/Art/Storyboards/S3_Hairpin_Memory/ 同名新路径。统一核对 Sprite 导入尺寸和压缩质量。保护旧图，不使用 Review 里的局部、旧截图或前稿。

1. S3_HM_01_Relic_R08.png 是 960 × 480 透明获得卡大花版。TombCorridorSequence.Memory() 当前第 0 页读取地上 hairpin 的 SpriteRenderer，改为获得卡单独引用。保留黑底金框、文案、原比例，避免裁切。地上 Hairpin.png、亮点、交互和挎包 Relics / Memories 图标均不替换。
2. S3_HM_02_Painting_R08.png 是画簪 R05 v2，已按最后意见将手修原件等比旋转放在布上。不要再压窄或二次叠簪。
3. S3_HM_03_Wearing_R08.png 是戴簪 R05 v1，青线位置和卷发遮挡已合成。两幅均为 5824 × 3264，无烘焙字幕。正常首次拾簪按 01 → 02 → 03，挎包只回看 02 → 03。同步剧情序列、生成器旧 R02/R03 引用及 Assets/_Project/Data/Storyboards/S3_HairpinReplay.asset。检查挎包重播、跨场与已有进度。保护原英文、翻页、跳过和暂停恢复，首次短音只响一次。

## 5　原工程实测和回传

- 在现有 Editor 编译并跑 1920 × 1080 原速带游戏声验证，兼查 1280 × 720 和两位数。录一段正常路线及一段交替拾取。正常录像包含入场门板下降、封门后点火、里火到账、拾簪三镜、挎包回看和右端退出。确认旧版声音、光照、石板和边界无回归，旧版右端若再坠落则记录复现条件。
- 交替录像覆盖草 → 火 → 火 → 草 → 火，包含同点往返、快速换向和暂停。示例从草 5、火 0 开始，三处不同里火和一株新草依次给出火 1、火 2、草 6、火 3。实际起点可不同。记录两类数量的前后值、前后图标、数字归属、触发点身份和临时验证条件。另测跳过开场、回访、回忆重播不发奖励。未做到的明确写未验证和阻塞原因。
- 在 Docs/S3_Corridor_Playtest_R08.md 写清实际改动、接单与结束时间、分支和本地提交或未提交状态、导入配置、参数、原工程编译、Console 增量、Play Mode 输入方式、录像时间索引、未验收项。区分人工键鼠、模拟输入与临时验证。同步项目进度与 Docs/AI/UnityProjectContext.md 顶部状态。负责人实机与美术验收留给本人。
- 交付放 Docs/References/S3_Corridor_Playtest_R08/，含 Corridor_R08.mp4、ResourceFlip_R08.mp4、石门中段和闭合、换位前中后、三镜及回看关键帧、计数表与 SHA-256。完成后将报告原名复制到以下专用回传目录，证据保留 References/S3_Corridor_Playtest_R08/ 相对结构，核验后最后写 01_Delivery.md。只在该目录新增本轮交付件，禁止改动其他设计文件。若不可达，在工作站留存并说明待补回传，不依赖设计机继续工作。

`\\Haoxi-SurfaceP\Users\Administrator\Documents\MyFlie\AsArtPortfolioTeaching\Animation_yichun\ShareWorkFolder\ForDesignScreenShot\2026-12-18_for-s3-corridor-playtest-r08`

