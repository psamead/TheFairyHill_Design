# 2026-12-20　《妖精丘陵》R11　石廊字幕、地面银簪与回忆选择

项目与读者　TheFairyHill2D 工作站 Codex、负责人和接手者。用途为原工程实施、定向试玩、录制和回传。
状态　R10 试玩后五项新反馈，已获负责人授权派单。收到本文件名即可执行本单至回报。先查本机 Docs/S3_Corridor_Playtest_R11.md 和回传目录，已登记则续做，已交付勿再启动。R10 已执行，不重跑。
依据　现场以实际分支、HEAD、Editor 与未提交内容为准。上次基线 main 5b38480 另外包含本地 R10 成果，不能用提交快照覆盖。读 AGENTS.md、Docs/AI/UnityProjectContext.md、Docs/AI/ART_ASSET_TRANSFER.md、Docs/S3_Corridor_Playtest_R10.md。
输入　P = Docs/References/S3_Corridor_R11_Input/。与设计端 TechnicalArt/unity_drop/2026-12-20_S3_Corridor_Playtest_R11/ 对应。P 内同名正文是共享单的副本，只有本单一个入口，Review/README.md 列图号与素材说明。
现场保护　开工前核对 P/README.md 的校验清单，登记分支、本地改动、未保存场景、原 Game View 和 Console 起点。在本机报告及文末 D/00_Received.md 写明接单时间、输入状态和现场差异。保护用户手调、R10 尚未提交的代码和美术、其他人的改动及暂存区。本轮不提交、不推送、不恢复上传，不做 Git LFS 操作。设计端仅复制输入与登记文档，没有改 Assets。
改动范围　只改石廊演出、银簪地面引用和显示、回忆选择相关脚本、数据、局部资源与必要生成器。兼顾 Assets/Editor/Chapter1/TombCorridorBuilder.cs 的重建结果，不整场重建覆盖手调，不改全局 UI 规则、剧情门槛、场景位置、收取范围、光脉时序、音效和资源用途。里火仍只收集。

## 1. 蓝光十字特写（10、11）

10 是暖色森林 FP03 字体和浅底提示参考，保持森林本身不动。11 的橙线标位置，不是要绘制的线。S3_CorridorStory 中 S3_corridor_01b_U3_cold_v1 是插入镜头。检查 TombCorridorSequence 当前直接将 story.captionGroup.alpha 置零的路径，不能只给 asset 填字。让两块独立 TMP 文字与右下提示随本镜一起可见，避免透出上一页字幕；白闪、跳过和退场及时清掉，不能漏到下一镜。

- 左边一行 “The iron cross”，右边一行 “began to glow.”。glow 已经负责人确认。两段同基线同时显示，左段靠十字一端右对齐，右段靠十字一端左对齐，保留中央净空。对照 11 的游戏画面，基线约距顶 77%，可为避让衣领线微调。不能把两句排成一条穿过竖杆。
- 浅底沿用 Resources/FirstIronPulseStory.asset 的 FP03 与对应 TMP 材质，Opening Fondamento，参考画布 1920 × 1080，正文 36，#655642 深墨，#F5CF80 细金边，描边 0.12。浅底提示用 FP03 的 #F1C1A2 与深衬影。保持现有冷光与白闪时机，文字可读但不抢光心。

## 2. 银簪回忆文字和操作提示（16、17）

HM02 画簪页左下蓝线处新增妮芙第一人称 “I made it for her.”，用这句说明她亲手为朋友制作发簪。用 HM03 同类正文样式作为起点，中心约在距左 23%、距顶 77% 的深绿斗篷区，避开手、笔尖与簪子。HM03 戴簪页保留 “She liked it that way.” 的位置和样式。两页将原底部居中提示移到右下蓝线处，只留一份。HM01 获得卡 “One petal was always shorter.” 及卡式版面保持原样。

同时落实 TombCorridorSequence 首播和 S3_HairpinReplay.asset / OpeningSequencePlayer 的 Memories 回放。两条路径逐页检查，蓝线和引号均不进游戏。回放仍是两张回忆，不重复获得或发物。

共通规范见 P/Rules/SLIDESHOW_PRODUCTION_RULES.md。第 1、2 项右下提示复用现有 NavigationHint “ANY KEY — NEXT · ESC — SKIP”，保持项目原分隔符，20 号，右下单行，归一化锚点 (0.60, 0.026) 到 (0.972, 0.073)。深底提示 #EFE3C2、alpha 223/255，正文同色满不透明，按原规则设衬影。浅底见第 1 项。首播与回放不得重复提示、串色、漏字或把推进键穿透给下一镜或角色。

## 3. 只替换地面发簪（12）

R10 修了背包，地面实测仍用 12 月 14 日旧横版 Hairpin.png（SHA-256 以 5F0431337F88 开头）。本次按负责人“用游戏图标”要求，设计端据存档选 P/Art/S3_Oisin_hairpin_r06_composite_v1.png 大花短簪独立透明单体用于地面。它是竖向道具原图，不能直接把它竖着放在地面。按游戏画面等比缩放，顺时针约 71° 为起点，让红花在右上、簪尖朝左下贴地。核对可见尺寸接近原地面物件，保住红花和短银环的辨识度。禁止使用 HM01 幻灯片卡图、HM02 / HM03 画面、手修回忆稿或截图裁块代替。

用独立地面 Sprite 和新 GUID，保留旧图与 .meta，仅换该拾取物的可视引用。建议在原交互根下独立调整图像与 Petal flash，不要连交互根一起旋转。同步生成器，暖闪重新对齐花心，不能让高亮把形状盖住。核对 x≈23.8 的地面、走近、E、拾后消失、折返不重复。保持 R10 的背包与获得页、首播回放原画。报告给出源图校验、最终运行路径/GUID、正常倍率与花心局部，供负责人认图。

## 4. Memories 只亮当前选择（13）

标题页签仍保留金色标记和下划线。进入 Memories（包括切回、关包重开）时列表无默认选择，所有未选行底色完全透明，露出绿色布面。检查 SatchelPages.Refresh 中默认选 iron 和 Select()、MemoryRow 的 normalColor 及 RelicSatchel 的焦点恢复。停着的鼠标不能在进页时自动点亮第一行。

用户主动移入某行或键盘导航到某行时，只亮当前目标一行，切换立即清掉旧行。键盘选择与指针悬停同时存在也不能双亮。保留单击与键盘确认回放，焦点无需自动播放。播放返回时允许保留刚才主动选中的一项，重新进页恢复无选中。核对一件、两件、纯键盘首选、指针移出、点击、Esc 返回和反复进页，不破坏 Relics 的竖向滚动。

## 5. 石廊亮火页（15）

S3_02_BlueFire_U4_R02 的 “Then the stones lit up.” 从右上移至 15 标示的左侧暗石壁。以游戏画面宽 24%、距顶约 53% 为文字中心试排，整句一行，按文字实际宽度让开妮芙、门缝、蓝火。保留原 42 号、字体、颜色、停留与右下提示。用实际图核对，不把编辑器边框算入坐标。

## 验证与交付

1. 原工程编译，记录 Console 增量。用原 Editor Play Mode 实际或模拟输入验证。1920×1080 留原速带声录像，1280×720 复查关键帧。可分段，注明预置进度、临时起点、输入和分辨率。临时驱动不进正式场景，恢复原现场。不得用静态排版替代实测。
2. 录到正常入场 01b、02、地面簪接近和拾取、HM02 与 HM03、单件与双件 Memories 的初入空白、两种输入切换、银簪回放、关闭后恢复。补测跳过、无双触发、回放不重领、Relics 两端与 R10 首火/首草计数无回退。每项记片内秒数、全帧与必要局部。不能覆盖的项目列为未验证。阻塞先排查复测，仍无法解决则明确报告。
3. 更新本机 Docs/S3_Corridor_Playtest_R11.md、Docs/AI/UnityProjectContext.md 与 Docs/CH1_UNITY_PROGRESS.md。证据存 Docs/References/S3_Corridor_Playtest_R11/。原报告、相对 References 目录回传 D，核对文件名、长度和 SHA-256，最后写 01_Delivery.md。报告区分实际操作、模拟输入和人工待验收。仅在 D 写本轮回报，不修改设计端其他文件。同内容跳过，异版留存，断连时本机保存并列缺传清单。

D = `\\Haoxi-SurfaceP\Users\Administrator\Documents\MyFlie\AsArtPortfolioTeaching\Animation_yichun\ShareWorkFolder\ForDesignScreenShot\2026-12-20_for-s3-corridor-playtest-r11`

