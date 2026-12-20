# 2026-12-19　《妖精丘陵》R10　首次拾取、获得卡与遗物背包

项目 / 读者　TheFairyHill2D 工作站 Codex、负责人及后续接手者。用途为 Unity 开发、原工程实测与回传。
状态　设计预览已认可（里世界火以 v2 为准），现派发执行，尚待工作站登记。收到本文件名即按本单执行至交付。若已有 R10 记录则续做，避免重复启动。
依据　R09 原工程回报 main 5b38480，现场以实际分支、HEAD 和未保存工作为准。R09 已结，不重跑旧单，不沿用其一次性发布授权。目标为让玩家首次拾取后才认识和看到对应资源，并能在背包读完整遗物卡。
输入　工程本机 P = Docs/References/S3_Corridor_R10_Input/，设计端对应 TechnicalArt/unity_drop/2026-12-19_S3_Corridor_Playtest_R10/。本地同名任务单是共享正文逐字节副本。只按这一份内容执行。
回报　工程 Docs/S3_Corridor_Playtest_R10.md 与 Docs/References/S3_Corridor_Playtest_R10/。设计机接收目录 D 见末节。

## 1　接单与保护现场

先读本机 AGENTS.md、Docs/AI/UnityProjectContext.md、Docs/AI/ART_ASSET_TRANSFER.md 及 Docs/S3_Corridor_Playtest_R09.md。记录接单时间、现场改动、Editor 已开场景与未保存状态、Console 基线。先在报告登记并向 D 回传 00_Received.md，注明已读 R10、输入检查结果与当前状态。按 P/README.md 校验清单，离线也可本地继续。先保护手调与他人工作，禁止重建覆盖未保存数据。
范围为 Assets/_Project/Scripts/Gameplay 下的 GameState、ChapterHUD、ShamrockLight、S3FirePickup、背包、获得卡及直接相关的输入与暂停逻辑。按需改 RelicSatchel.prefab、对应 UI 资源、URP 2D 兼容的局部模糊着色器及材质、必要引用和生成器。同步可再生成配置，不改无关场景、关卡布局、音效、剧情或全局渲染设置。不操作设计仓代码、暂存区、Git 或 LFS。工程本轮只做实施、验证和交付，不提交或推送，保留本地成果。

## 2　按依赖实施

先看 P/Review/fire_v2.html（离线浏览器，打开即第 6 页），点选 1–9 看流程与可滚动示例。以本单、Fire_Card_v2.png、bag.png、Originals/7.PNG 为准。静态背景、图片中的英文按键、示例计数和 SVG 小图不直接进游戏。以下五项一起实施。

1. **统一短簪。** 对照 Originals/4、5、8.PNG，Relics 的 Silver Hairpin 改用现有 Art/Storyboards/S3_Hairpin_Memory/S3_HM_01_Relic_R08.png，完整红花、短银环，保持比例，去除旧长针图。不要只按文件名选场景 Hairpin.png，不替换地面物件。检查 SatchelPages 的共用引用，Memories 同一物件缩略图如仍是旧长针也同步为短簪，保留回放行布局、故事引用和两幅手修回忆图。
2. **Relics 完整纵向浏览。** 参照 Originals/7.PNG 现有单件完整版。在 SatchelPages 中消除双件时切换紧凑行的分支。每件维持单件大小，左侧花边大框与等比图，右侧名称、副题、全文。先 Iron Cross / Broken cord / “I left it with her. The cord has snapped, but the iron is whole.”，再 Silver Hairpin / Red flower / “One petal was always shorter.”。只展示已得遗物。超高时绿色内容区裁切、右侧竖条可拖、滚轮上下浏览，两端可完整停留，不滚动外框、页签及关闭键。单件能放下则隐藏滚动条。Originals/6.PNG 选中的是 Memories，保持其回放功能。草与火不列入 Relics。
3. **共用获得卡。** 十字、银簪、首株草、首团火使用同一展示方式。只对获得页替换旧黑底。取打开时当前场景的干净画面，先柔焦再半透明压暗，透过框内外仍能辨认场景。前景绘制清晰物品、金框、英文和原操作提示。避免黑帧、旧 UI 残影、二次模糊、退场残留和纹理泄漏。尊重现有暂停栈，展示期间冻结移动和玩法输入，卡片可推进或 Esc 跳过，关闭时恢复原状态，吞掉关闭输入以防跳跃、交互或 Q 穿透。保留十字和银簪原获得文字、时序、已有过场及回忆回放路径；FP02 v3、HM02/HM03 等回忆页和其他故事页不套此背景。
4. **幸运草。** 新流程两者皆未得时左侧完全隐藏，包括光晕、数字 0 和后排。保留世界拾取物。以 GameState.TryClaimShamrock 首次成功 0 → 1 为触发点，保留原拾取飞入与声音，在合适的收束点弹单页，物品用现有 Art/FX/Shamrock/FX_shamrock_256.png，文字 “Shamrock”。卡关闭后再显示前排草和数量 1，不要先闪出读数。后续只更新、换位，无重复弹卡。
5. **里世界火。** 对照 Originals/9.PNG，首收前后排连小火也不露出；世界五火点亮不记收取。TryClaimFire 首次成功 0 → 1 后展示 “Otherworld Fire”，仅此卡导入 P/Art/OtherworldFire_Card_R01_v2.png，作为独立透明 Sprite 放在 Assets/_Project/Art/UI/，1024 方图等比居中，含光晕，按新版参考的可见焰高约占框高 78%，不叠加第二遍强光。关闭后火 × 1 滚至前排，已取得的草退后并保留数量。未曾取得草则无后排草。小图沿用 R09 实际 Wisp 三形、白芯、光晕与火星，前动后静。只收集，不充能、不消耗，不改 Q。

首次状态按两类资源分别判定，同一局跨场景、回访、重开背包不得再弹，真实新局恢复首次逻辑。保留唯一拾取键、独立数量与两者已得后的双向滚动。区分计数入账与 HUD 可见时机。连拾、同帧触发或另有剧情时串行处理，避免漏记、重复入账、遮盖、卡死或重置别的暂停原因。

## 3　原工程验收与交付

在工作站原 Editor 中核对编译和 Console，使用真实或模拟玩家输入跑 Play Mode。说明测试入口与方法，标清临时起点或注入，恢复测试设置。不要用 HTML 或静图代替实机。至少交付下列带时间点的原速 1080p 录像（尽量含游戏声），另做 1280×720 关键状态复测。
- Ch1_S1_Village 从零到首草、按住方向键期间开卡、关闭后 1、后续草不弹。Ch1_S1b_ForestPath 检查铁十字获得卡与 FP02 分离、单件背包、返场恢复。
- Ch2_S3_TombCorridor 录到亮火未收、首火获得卡、火前草后、后续连续收取、再拾草与火双向换位、回访防重。记录拾取前后两项真实数量，补测只有火、暂停恢复、跳过与空中拾取。临时测试用例不留在发行场景。
- 银簪拾取、完整双件、滚轮和拖条至两端、切换 Memories、回放及关闭。两种分辨率检查框线、文字、滚动条、透明边、背景清晰度差异与输入恢复。展示期间验证角色位置不因输入变化，检查重复开关的性能与渲染资源释放。
- 报告实际改动、引用和新图哈希、关键帧、录像时间索引、计数与输入证据、Console 新旧问题、未验证项。同步工程 Docs/AI/UnityProjectContext.md、Docs/CH1_UNITY_PROGRESS.md。负责人最终观感、手感与听感待试玩。遇阻先修复复测，无法继续则给出具体阻塞和保留进度。

D = `\\Haoxi-SurfaceP\Users\Administrator\Documents\MyFlie\AsArtPortfolioTeaching\Animation_yichun\ShareWorkFolder\ForDesignScreenShot\2026-12-19_for-s3-corridor-playtest-r10`。仅在 D 写接单回执、同名报告及 References/S3_Corridor_Playtest_R10/ 下的证据。核对大小及 SHA-256，最后写 01_Delivery.md，列已完成、缺项和人工待验收项。异版加时间后缀，断连保留本机完整副本待回传。只回传本轮，勿转发旧任务或恢复旧上传。

