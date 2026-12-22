# 石廊第二节 R05 · 制作记录与 Unity 交接依据

<!-- R10-N15 -->
**2026-12-22　石廊第二节**　[设计与资料总览](../../StoryDesign/S3_SECTION2_N15_2026-12-22.md) · [开发复核](../S3_SECTION2_PRODUCTION_N15_2026-12-22.md) · [选稿与原词](../../MJ_ref/Scenes/S3_TombCorridor_v1/Section2_R01/R10/README.md) · [R10 试玩](../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/wall_u2_r10.html) · [分段检查](../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R10/index.html)。[N15 唯一执行单](../../CommandForAgentToInitialRun/2026-12-22_S3_Section2_N15_Unity.md) · [04:10 接单](../../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/00_Received.md) · [交付与发布回执](../../ForDesignScreenShot/2026-12-22_for-s3-section2-n15/README.md)。网页已认可，原工程待回传。旧轮次下文按当时状态查阅。
<!-- /R10-N15 -->


状态为本地 HTML 设计稿待回看。未改工作站工程，未派单。[画面与操作](../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R05/README.md) · [反馈原件](../../ForDesignScreenShot/2026-12-21_for-s3-section2-n14-feedback/README.md)

## 壁画附近的卡顿

反馈 15、16 的异常段从壁画左侧到右坡。读到 SectionTwoWorld.Origin 为 64，地面为一条 PolygonCollider2D，中央 8、14、21、24 的高度都为 0。SectionTwo.LateUpdate 仅在局部 X 9.6 至 28.8 跟随玩家，对应世界 X 73.6 至 92.8。其余位置镜头停住。这是值得优先核对的区间，截图只能估计边界。

PlayerController2D 开了 RigidbodyInterpolation2D.Interpolate，镜头横轴却取 world.X，即 Body.position.x。物理步长 0.02 秒。假设 60 Hz 匀速跑动、5.6 单位每秒、每单位 100 像素，直接跟随物理采样时每一步约 11.2 像素，部分渲染帧会沿用上一位置。插值后预期平均每帧约 9.33 像素。这是时序推算，尚无帧时间证据。

[单变量对照补丁](CameraX_AB.patch) 只将 LateUpdate 的水平镜头输入切换为插值后的 Body.transform.position.x 减局部原点。已对工作站原文件运行 git apply --check，未应用。核对时保留同一存档、同一帧率设置和分辨率，左右匀速各跑三次，不触墙。逐帧记录镜头 X 增量、角色屏幕 X、帧耗时、GC 和 GPU 时间，比较区间内外。若帧耗平稳且重复位置消失，再验斜坡、跳跃、触墙定位、总览及门口。若仍有帧耗峰值，恢复基线，分别关闭中段里火表现与透明覆盖层做对照，检查 Profiler，保留物理及触发。勿把网页流畅作为实机验收。

## 复用的参数

- Ch1_S1b_ForestPath.unity 断绳页采用中心锚点。1920×1080 下正文 y −378，44，底部 ANY KEY - NEXT · ESC - SKIP 为 y −498，23，同色 #EFE3C2，文本框 1500×72。石字同一基线，连字符后接 SectionTwoPages.Cuts 的原说明，40、#DEBD79。HTML 按 5/6 缩放。Unity 可使用同一个 TMP 富文本段落。
- SectionTwoProgress.StoneAt 原有 0.84 自动与 E 扩到 1.16 两档。预览统一同层落地 1.16，取消拾取确认。首次入袋后开卡，按住方向不跳卡，下一次新按键有效。回看返回原背包。门前嵌字仍用 E。
- 旧花取 R03/bloom_study，按轮廓蒙版去掉白点。地面与卡片用一张透明图。TombCorridorSequence.LateUpdate 发簪金星周期 1.2 秒，每第三周期 0.5–0.625 段加强，初始 28°，每轮转 45°。两单位内按距离缩至 27%。保留里火蓝色，四处用独立拾取 ID，参考 S3FirePickup 的 1.05×4 触发区、0.25 秒飞向胸口。HTML 的拾取音为试听合成音。
- 第一段石刻保持 N14 sweep。第二段白场 0–0.4 秒，0.4 秒开始出点，0.64–1.80 秒逐渐显图，3.10 秒完全退光，4.10 秒开始淡回，4.82 秒回到游戏。这里 1 秒停留为指定值，其他节拍为试排。回场不另停在 Who were they? 页面。保留 Esc 跳过与记忆一次性入账。
- 图腾 E 总览 2.45 秒，四块同时显影，无碰撞。Q 后最近一块可落脚。参考 S3RippleStone 接触与移动，0.12 秒显影，停步 0.45 秒后用 2.2 秒减到 24%，每走 0.42 单位补足波。双波间隔 0.21 秒。金边由板材透明轮廓预计算。胸前用 IronCross_BrokenCord，0.21 单位高。网页以 Canvas 模拟，Unity 继续复用原材质与角色领口锚点。
- SectionTwoWorld 的门扇和三个字符共用同一水平位移，固定 Y。试玩约 1.16 秒，左移 268 个画布像素，门框裁切，95% 后让行。VillageGate 的三种 SFX_Gate_Creak_0x_v3 随机不连用，音量 0.7，开到位播放 SFX_Gate_Latch_v3。进度行与提示互斥，Available = 已获减已嵌。
- 花海由 OP01 双人稿参考生成，依 HEART_BUCKLE_REF 单独修腰前。PhotoCraft 只合回 x 1165–1284、y 485–589。五镜眼色使用现成妮芙独立层去饱和并调整亮度，奥伊芯图层和底图未动。五镜、花海、旧花与石门的 PSD 复开导出均与 PNG 逐像素相符。

## 浏览器核对

Edge 本地文件实测。按固定步长驱动试玩逻辑，从入口收齐四处里火、花和记忆，三枚石字按 1、3、2 入袋，完成五次跳跃，错误字被拦截，按 2、1、3 开门并到达终点。另用键盘、按钮和背包点击检查任意键回看、触墙自动回场和两段开门音效播放调用，无浏览器脚本及资源请求错误。截图在 R05/Checks。
