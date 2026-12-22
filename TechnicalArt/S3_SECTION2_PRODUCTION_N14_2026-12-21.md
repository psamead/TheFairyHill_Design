# 石廊第二节 · 从手势到光环

<!-- R10-N15 -->
**2026-12-22　石廊第二节**　[设计与资料总览](../StoryDesign/S3_SECTION2_N15_2026-12-22.md) · [开发复核](S3_SECTION2_PRODUCTION_N15_2026-12-22.md) · [选稿与原词](../MJ_ref/Scenes/S3_TombCorridor_v1/Section2_R01/R10/README.md) · [R10 试玩](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/wall_u2_r10.html) · [分段检查](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R10/index.html)。[N15 唯一执行单](../CommandForAgentToInitialRun/2026-12-22_S3_Section2_N15_Unity.md) · [04:10 接单](../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/00_Received.md) · [交付与发布回执](../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/README.md)。网页已认可，原工程待回传。旧轮次下文按当时状态查阅。
<!-- /R10-N15 -->


2026-12-21　制作与回归记录　R04 · N14

[图解](石廊第二节_从手势到光环_开发与反馈_N14_2026-12-21.pdf) · [可编辑稿](石廊第二节_从手势到光环_开发与反馈_N14_2026-12-21.docx) · [设计依据](../StoryDesign/S3_SECTION2_N14_2026-12-21.md) · [按问题查截图](../ForDesignScreenShot/2026-12-21_for-s3-section2-r03-feedback/README.md) · [提示词与取舍](../MJ_ref/Scenes/S3_TombCorridor_v1/Section2_R01/R04/N14_prompt_review.md) · [录像与测试索引](../ForDesignScreenShot/2026-12-21_for-s3-section2-n14/README.md)

## 回来先看什么

负责人说“这版没什么问题”时看的是 N14 HTML。原工程已交回可玩的第二节。当前工作是看录像、手动跑跳和听音，记录需改的位置。原执行单只供复查。保留工作树，勿重派、重建整场或覆盖 R10/R11。没有独立包、提交或发布。下一次如有反馈，记录镜头秒数、分辨率、进入方式、输入、背包和门槽状态，再定位责任层。

## 从反馈找到改动

| 玩家遇到的事 | 决定与依据 | 应回归的场景 |
|---|---|---|
| 簪花线索被另一幅自画打断 | 地上用 L U3 修短卷瓣，花海沿用修眼色的 OP01。M U4 只参考跑姿 | 先漏花，再回头收。首收与花冠回忆连续 |
| 壁画回头显得突兀，握手挡住十字 | 墙用 HI 06 局部遮罩与补线，白底用 N08 选稿。两镜共用相向留空的手势 | 从第一节自然进入，检查手指和两镜光心 |
| 自动描边重线，鞋和十字过黑 | N09 分层蓝影，N10 按参考画蓝线，N12 裁掉外溢，N13 把交点及两句放到中轴 | 正常停帧看裁边，再看动态，末帧不留外晕 |
| 整屏亮闪压住石刻 | N14 将墙上双拍、底图失焦和白底 01b 拆开 | 看 46.67、51.18、53.46 秒。重看、跳过后均应归还控制 |
| 走过了字，提示还指向右边 | 站稳判定和 E 同归一次入账。每枚停下展示。背包只回放 | 64.79–79.36 秒核对三张图、Space 防误关、鼠标和键盘焦点 |
| 走到门口才发现遗漏 | 检查五项后才允许嵌入。记录与可用数量分开 | 缺件折返、错放、放一枚关页、开门后往返 |

## 接入位置与参数

原工程 Unity 6000.3.24f1，main 5b38480，交付依据是当时的工作树。第一节拿簪、站稳且 x ≥ 37.6 后由 TombCorridorSequence 转到同场子区。世界 x = 64 + 局部 x，y 不变。起点局部 1.55，落稳 −0.65。未重建或保存场景。v8 跑速 5.6、走速 2.30、跳速 12、上下重力 30/45。全速持续前冲可能越过落点，先比较放键和 Shift 收步再判断手感。

| 从 Assets/_Project 开始查 | 负责内容 |
|---|---|
| Scripts/Gameplay/SectionTwo.cs、SectionTwoWorld.cs | 同层、局部 Q、镜头和门。预告四板仅改变可见性。平时同一个最近板结果控制显示与单向碰撞 |
| SectionTwoProgress.cs、GameState.cs | 花和记忆各计一次，获得序列与已放槽分别记录。本局保存 |
| SectionTwoPages.cs、SatchelPages.cs、RelicSatchel.cs | 获取暂停、焦点和回到背包。ChapterHUD、AcquisitionCard 沿用 |
| S3ColdPulse.cs、PlayerController2D.cs | 衔接光效，第二节单独处理 Q，保留森林路径 |
| Resources/S3Section2 | 24 张单精灵，100 PPU，无压缩或 mip。Flower、Meadow、Palm 为直接拷贝，另 21 张预合成。重制工具 Docs/Tools/S3Section2N14.cjs，先核对 Temp 输出，保留原 meta |

近板判定优先脚下支撑。腾空候选水平距板边 ≤ 1.57，高差在 [−2.55, 1.79]，取水平距 + 0.28 × 绝对高差最小者。固定上层独立。不要将预告时四板可见解释为可踩。

**墙面。** 1.1 秒推近，触墙后 1.45 秒另起光效计时。WallSweep.shader 在 1600 × 900 左上坐标 (800, 321.96) 对准十字。走廊 S3ChestSweep 双拍 0.96 秒、尺寸 0.22 / 0.32、转速 2.3 rad/s、横向衰减 0.032、光芯 0.095。蓝环 0.68–2.06 秒，宽 0.011 → 0.13，半径 (reach + 0.14) × travel^1.36，2.42 秒退尽。森林 ChestMemoryTransition 取一次背景，24 点圆盘角步进 2.39996。0.16–3.02 秒渐虚至屏高 × 9/360，2.06 秒起扩白 0.96 秒，拖影 0.24。光与提示保持清晰。

**白底。** N12 图在 1600 × 900 上从 (164.625, 36) 铺 1288 × 828。01b 有独立光芯，避免自然播完开场后胸光关闭导致这里缺光。1080p 用 Fondamento 36，#655642 与 #F5CF80 金边，基线 294 / 578。返场提示同行避让。[分层及参数来源](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R04/README.md)

## 核验边界

派发前登记 80 份输入和 17 项工程基线。工作站 06:19:25 收单，交付后设计端按 01_Delivery 核对 101 个文件共 120,380,030 字节，并按 Worktree.csv 核对工作站 68 项大小与 SHA-256。哈希只代表核对时刻，包含既有改动。设计端完整解码了视频和音轨。封存的交付文件与后补的中文索引分开计数。

[工作站原报告](../ForDesignScreenShot/2026-12-21_for-s3-section2-n14/S3_Section2_N14.md) · [六个扩展脚本与十一项未改基线](../ForDesignScreenShot/2026-12-21_for-s3-section2-n14/References/S3_Section2_N14/Baseline.csv) · [素材](../ForDesignScreenShot/2026-12-21_for-s3-section2-n14/References/S3_Section2_N14/Resources.csv) · [工程清单](../ForDesignScreenShot/2026-12-21_for-s3-section2-n14/References/S3_Section2_N14/Worktree.csv) · [交付清单](../ForDesignScreenShot/2026-12-21_for-s3-section2-n14/01_Delivery.md) · [原执行单](../CommandForAgentToInitialRun/2026-12-21_S3_Section2_N14_Unity.md)。测试与尚未验证的场景见[回看页说明](../ForDesignScreenShot/2026-12-21_for-s3-section2-n14/README.md)。
