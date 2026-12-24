# N21 · 补齐 TheFairyHill2D 的 Git 与 LFS 发布，归档工作站经验

2026-12-24 · 设计 17 → Haoxi-RTX 工作站 06 · 负责人已明确授权执行本轮 Unity 工程剩余有效内容的提交、Git push 和 Git LFS 上传。此前各轮暂停上传的指令在本次范围内已解除。请执行到远端复验并回传。设计仓、Psamead 提交包、其它项目及 GitHub Release 不在本单内。

## 接单与保护现场

原工程 P = C:\Users\Administrator\Documents\UnityProject\TheFairyHill2D
回传 D = \\Haoxi-SurfaceP\Users\Administrator\Documents\MyFlie\AsArtPortfolioTeaching\Animation_yichun\ShareWorkFolder\ForDesignScreenShot\2026-12-24_for-git-lfs-publish-n21
知识页 K = D:\MyObsidian\NoteBookmark\TheFairyHill2D\Workstation Publishing and Incident Recovery N21 2026-12-24.md

从共享目录读本单，不复制进工程。先查 D 的 00_Received.md、01_Delivery.md 和 02_Publish.md。已接续作，已完成先核验，勿重复推送。读 P 的 AGENTS.md、Docs/AI/CurrentHandoff.md、UnityProjectContext.md 字体规则和 N15–N20 实施记录，遵循共享 AGENT_PROCESS_GUIDELINES.md 的各仓独立与先制作后发布顺序。

1. 在 P 核对分支 main、origin 对应 psamead/TheFairyHill2D、Git LFS、已有暂存和工作区。写 D/00_Received.md，记录时间及时区、单号、本单 SHA-256、分支与接手基线。派单前本机 HEAD 和本地 origin/main 都是 947d1fdfca01380d53bf2398d0ab222b6f4b5b81。先 fetch 和 ls-remote 核实真实远端。若仓库不符、历史分叉或混有无关待推提交，保护现场并报告阻塞，不强推、不改历史、不清理本机对象。
2. 保留用户在编现场、已有暂存、文件及 .meta。原工程说明归 P/Docs/N21_Publish.md，清单、比对副本与验证材料只在 P/Docs/References/N21_Git_LFS_Publish/。UnityProject 同级不得放产物。无需重做游戏、重录或改剧情。

## 逐项确定发布内容

- 核对 N16 灯光、返回及菜单，N17 银簪，N18 尾声，N19 转场和石阵中央背影 v3，N20 构建录像及说明。包括工程所需场景、脚本、配置、资源与对应 .meta、原稿和可复用文档。回查 N15 的 02_Publish.md 所列保留项和此前尚未提交的有效工作，尤其是 ArtSource、早期场景、UI 与手动改动。按来源、用途、引用和 GUID 确认，不能只按轮次或修改日期筛选。
- 字体沿用 12 月 24 日确认规则。保留接手版本及哈希，区分接手基线与 HEAD。Fondamento、Opening 和 LiberationSans 回退等只跳过已经核实的动态字形、图集缓存差异。字体及 .meta 继续跟踪，源文件、材质、配置、回退链和人工预置改动按实际用途审查。混合变更另列。不复查旧缓存去向，不整文件还原，不用 .gitignore、skip-worktree 或 assume-unchanged 隐藏变更。
- N20 在 Docs/References/N20_Windows 下各取一份最终成品走 LFS，先核对路径、现有属性、限额、长度与 SHA-256。已有相同成品时去重，不重复推解压版。成品不符或受配额限制就报告该项，继续独立可发布内容。
  - TheFairyHills_N20_Win64.zip · 483195957 bytes · B2051298BEC40CDDDB3DF746D843A8A3D07F0819B5B6FAA08F6C15D5FA840CD7
  - TheFairyHills_N20_Full_Playthrough.mp4 · 258119939 bytes · 2E0084EB3FC69956276BD67560779E1C5DC08EF2677BE58A306BD26ADBDDD356
- 排除可再生缓存、Thumbs.db 及误生的配套文件、临时备份、重复输入或构建副本、排练采集、私密日志和凭证。保留原位，逐类记录暂缓原因。对来源不明的改动单列，不全仓 add，不改已有无关暂存。检查普通 Git 大文件及每个 LFS 指针、本地对象、实际字节和引用完整性。需要新增 LFS 规则时精确到相关路径，禁止改写历史。

## 工作站经验和突发事件

阅读 K 已整理的案例，再查本机 N16–N20 的实施报告、现场记录和本次 N21 实际操作，补入设计端还没有的经验。关注加载过渡、跳过与返回、构建与录屏、文件放置、字体保护和网络中断。每项附轮次、现象、证据、判断、处理与停止条件、复验结果及适用边界。只记录真实观察，未解决或未复验的明确标注，无新增事故可如实注明。更新 K 及项目索引，长期执行规则同步到 P/Docs/AI/UnityProjectContext.md，阶段状态写 CurrentHandoff.md。知识库留在 Obsidian，不上传整个库。若库不可写，将脱敏增补稿放 D/N21_Knowledge.md，标明待入库。

## 按顺序交付与复验

1. 完成归档、审阅和验证，再写 D/01_Delivery.md。列出准备提交的范围、排除项、分批方案、关键依赖、LFS 路径数与唯一对象数、总字节、知识页和本机报告位置。核对按路径暂存的 diff、属性与敏感信息。该回执只证明准备情况。
2. 先提交并正常推送可独立成立的普通文件，再将 LFS 指针及依赖它们的场景、代码、.meta 和属性放在同一完整批次。保留 pre-push 钩子，按本轮 main 范围上传 LFS 对象并正常 git push origin main。避免让远端出现缺素材的中间提交。禁止强推、跳过校验和上传所有历史引用。遇瞬时中断先核实远端和剩余对象，降低并发后有限重试。
3. fetch 后比对 HEAD、origin/main、ls-remote 的 main 和 ahead/behind。对本轮新增或变更的 LFS 指针按 OID 去重，在独立空 LFS 存储从远端回读，逐项核对 SHA-256 和字节数。核查 git lfs fsck、git lfs push --dry-run origin main、剩余状态及未传对象。预演为空不能替代回读。
4. 更新 K 的本轮经验，在 D/02_Publish.md 回传时间、提交号、三方远端核对、对象统计和校验、剩余路径与原因、经验条目位置和阻塞项。发布后的结果写回共享区和知识页，不为回执循环提交。分别标明已完成、部分完成或阻塞，不以本机存在、制作完成或已有录像推断发布和试玩验收。
