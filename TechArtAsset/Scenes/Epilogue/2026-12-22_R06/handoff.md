# R06 · 妮芙和林间岔路

<!-- N20-story25 -->
**2026-12-24 · 故事 v2.5**　此处保留各版当时的审片记录。问名无需回答，R06 挂坠与短瓣、R07 石阵 v3 进入工作站版。N18–20 已回传。　[四册、字幕与续写对照](../../../../StoryDesign/N20_REVIEW_2026-12-24.md)
<!-- /N20-story25 -->

## 2026-12-22　派单记录 · 设计端 17 → 工作站 06

[完整有声 MP4](Epilogue_R06.mp4) · [对话 MP4](Noble_R06.mp4) · [完整 HTML](music.html) · [对话 HTML](noble.html) · [N18 唯一执行单](../../../../CommandForAgentToInitialRun/2026-12-22_Epilogue_N18_Unity.md) · [回传](../../../../ForDesignScreenShot/2026-12-22_for-epilogue-n18/README.md)

负责人已确认 35.70 秒有声预览，已派 N18，等接单与原工程实测。两端未提交、未推送。交接用 12 张无字画面与分层从当前播放页导出，见 composite/N18 和 export-n18.cjs。保留旧原图与分层。下方早期无字野花记录仅供对照。

- 末镜采用 U2 巨石，叠用石廊 Flower_v2.png 短瓣花形呼应银簪。妮芙不在场。末句为 “Oisín… can you hear me? / Are you still there?”。全片正文 45 号、行距 1.22、提示 20 号，按 1920 × 1080 缩放，六页均有右下提示。两种分辨率留帧在 checks，原花对照见 checks/flower-wild.jpg。
- [Gemini 准备词](audio/Epilogue_If_I_Give_You_My_Name_Gemini_prompt_r01.txt) · [两首下载映射](audio/downloads.csv) · [剪辑脚本](audio/music.ps1)。实际生成参数与模型版本未核实。负责人选 At the Edge of the Wood，因中段变调适合冒牌贵族。取原曲 8.0–39.8 秒及 57–62 秒，交叉淡化 1.1 秒，变调约在成片第 12 秒。另一首 The Empty Cairn 只归档。[单次配乐](../../../Audio/Chapter_II/Epilogue_At_the_Edge_of_the_Wood_cue_v1.ogg) 与同名 WAV 在 Chapter_II。
- 本地附件入口避免带查询串，改动 index.html 后运行 node entrypoints.cjs 更新两个独立入口。node music-test.cjs 已验自然播放、直达、跳过及重播。两段 MP4 已核对 H.264、双声道 AAC、时长与解码。HTML 播放与本地视频仅代表设计稿。

[播放](index.html) · [人物和镜头](review.html) · [石阶](index.html#steps) · [伸手](index.html#iron) · [问名](index.html#fork) · [无人岔路](index.html#thoughts) · [前版](../2026-12-22_R05/review.html)

## 第一镜藤蔓 · R06 高清合成

[首镜预览](checks/vines.jpg) · [无字版](composite/A_ivy_all.png) · [三层 PSD](composite/Epilogue_A_ivy_U4_v1.psd) · [PhotoCraft](composite/Epilogue_A_ivy_U4_v1.pcraft) · [旧藤蔓对照](index.html?vines=old)

- [高清原图](../../../../MJ_ref/Slideshow/Epilogue_v1/Epilogue_A_vines_r01_U4_download_v1.png) 5824 × 3264，按螺旋形状、左上石阶和藤根比对为[首轮右下 U4](../../../../MJ_ref/Slideshow/Epilogue_v1/Epilogue_A_vines_r01_grid_capture.png)。[后续变化四格](../../../../MJ_ref/Slideshow/Epilogue_v1/Epilogue_A_vines_r01_U4_variations_grid_capture.png) 单列存证。原名与校验值见 [downloads.csv](../../../../MJ_ref/Slideshow/Epilogue_v1/downloads.csv)。
- 预览用同一张石阶 U4 固定螺旋和两侧岩壁，只取新图中间 x1827 y60 w2700 h2675 的垂藤与根部，沿叶缘遮罩，避开原图左上台阶。第一镜没有人物，约 2.85 秒后显路，推到入口才显示原背影。石阶 U3 对照保留旧藤蔓。
- scene.js 的 curtain 控制遮罩和阴影。node vines.cjs 与 ./vines.ps1 依次导出 1920 × 1080 的石阶底图、藤蔓与投影、暗角三层并回读 PSD。合成试排待审，保留 MJ_ref 相对路径。
- [提示词页](mj/vines_r01/index.html) · [准备词](mj/vines_r01/A_vines_r01_prepared.txt) · [原试排](mj/vines_r01/owner_capture.png)。石阶 U4 作构图参考，OP01 无字图作笔触参考。图首权重 1.2 仍可能带回台阶，保留相同机位时优先提取可用的遮挡物。准备词和实际发送记录分开。

## 来源和改动

负责人下载的 [岔路 U3](../../../../MJ_ref/Slideshow/Epilogue_v1/Epilogue_D_fork_r01_U3_download_v1.png) 已按 [清单](../../../../MJ_ref/Slideshow/Epilogue_v1/downloads.csv) 归档，四格左下，5824 × 3264，移动前后 SHA-256 一致。下载图含上下黑带。只在画布取 x376 y206 w5072 h2853 等比铺到 1920 × 1080。旧版手绘岔路保留在 R05。此轮不更改任何旧结果试排。

主版不作选择。左句在转场开始后 360 ms 起，右句从 2580 ms 起，两边都按 45/1920 画宽使用 Fondamento。左句先想起 Oisín，右句担心失名后奥伊芯该如何称呼自己。两条路都不高亮。红花只让观众看见。点击或按键推进，Esc 进入本地重播页。石阶预览仍默认 U4，另有 [U3](index.html?u=3)。

[无字画面](composite/Epilogue_D_U3_clean_v1.png) · [带字预览](composite/Epilogue_D_U3_v1.png) · [PSD](composite/Epilogue_D_U3_v1.psd) · [PhotoCraft](composite/Epilogue_D_U3_v1.pcraft)。底图、暗角与树影、左句、右句分四层，PSD 文字为透明像素层，HTML 文字可在 index.html 编辑。播放直接引用 MJ 原图。保留与 MJ_ref 的相对路径。

## 当前审片 · 以胸前吊坠版为准

[问名近景](checks/question.jpg) · [见铁](checks/iron.jpg) · [旧背影](checks/steps.jpg) · [PSD](character/Niamh_OP01_pendant_v3.psd) · [PhotoCraft](character/Niamh_OP01_pendant_v3.pcraft)

- 负责人指定以 [OP01 单人裁图](source/master_note.png) 定造型，使用 [OP01 灰白眼原画](source/OP01_meadow_eye_v2.png) 的对应高清像素，左上 (300,50)，1140 × 1010。只用肩部以上与胸前十字架。02 控制暗银灰眼色。03/04/05 逐一可见，对应迎接、见铁和听到条件。问名时眉峰抬起，眼神略散，嘴微张。局部眼色只用于尾声。黑眼线和长发来自原画。
- 双手垂下，手和脚在播放画幅以外。06/07 为裙褶与衣袖承接，画幅外不作全身交付。08/09 用于领口和胸前吊坠。三拍都佩戴吊坠，迎接和见铁时眼神聚焦，贵族见铁缩手。只有问名时妮芙才显得茫然。之前的 v2 吊坠试排已留存。铁十字取自森林关卡 F_prop_cross_full.png，731 × 1009。原图不动，吊环在合成中裁去。手持试稿保留于 character/held_trial，不参与播放。运行 node character/layers.cjs 与 ./poses.ps1 可重新组装九层并从 PSD 回读三个状态。脚本按图层名称前两位切换。原画裁图在 checks/master.png。
- 石阶沿用 R05 的 art/back.png，绘制位置和时序相同，SHA-256 核对一致。之前的 ImageGen 人物均已退出播放。
- [红花四格](source/flower_grid_r01.png) 与 [准备词](source/flower_r01_discord_prepared.txt) 单独保存，未核实实际参数或作业号。负责人倾向 U1 或 U2，认为 U3 像石碑。当前预览由设计端暂选 [U2](index.html?flower=2#thoughts) 并保留 [U1](index.html?flower=1#thoughts)。两张均已换成 5824 × 3264 的 MJ 放大原图，沿用画中的石头和花，不显示文字。U1 取 x376 y206 w5072 h2853 去黑带，U2 取 x16 y3 w5792 h3258。各保留底图和暗角两层。[U2 PSD](composite/Epilogue_E_U2_v1.psd) · [U1 PSD](composite/Epilogue_E_U1_v1.psd) · [U2 PhotoCraft](composite/Epilogue_E_U2_v1.pcraft) · [U1 PhotoCraft](composite/Epilogue_E_U1_v1.pcraft)。左下 U3 短瓣合成只保留在 checks/flower-3.jpg，不进入尾声。node flowers.cjs 检查两种预览。石阶的 u=3/4 与红花的 flower=1/2 独立。
- 本轮文件与版本仅在独立尾声目录和 MJ 归档维护。没有 Unity 实装结论。未推送或上传 LFS。

## 已退出播放的 ImageGen 与持铁试验（历史）

[两张补充四格](source/owner_1.png) 和 [第二张](source/owner_2.png) 均为退回案例，不能从截屏确认已使用 R03 模板。负责人要求改用 ImageGen，以 [OP01 单人](source/owner_3.png)、[眼与发](../2026-12-22_R05/mj/niamh_r03/OP01_ink_face.png)、[发与披风](../2026-12-22_R05/mj/niamh_r03/OP01_ink_cape.png) 定形与笔锋。[生成输入](source/ImageGen.json) 保存分轮英文提示和源位置。以上试稿退出播放，背影修改已取消。

1. 初稿 [侧身](source/Niamh_side_ig_v1.png) 和 [背影](source/Niamh_back_ig_v1.png) 的手指、长靴太成熟。[侧身圈注](source/side_notes.png) · [背影圈注](source/back_notes.png)。
2. [侧身 v2](art/Niamh_side_ig_v2.png) 用短前臂、小圆掌、简短指线与圆头平底靴。[背影 v2](source/Niamh_back_ig_v2.png) 手脚比例已变，鞋带错误地画在后跟。另作 [背影 v3](art/Niamh_back_ig_v3.png) 保留后跟短缝和素色反面。核对靴子时，正背面同时看鞋口高度、两脚间距、鞋面方向和落脚线。
3. [持铁动作](art/Niamh_iron_ig_v1.png) 以侧身 v2 及原持铁设定作参考。铁十字属新绘，保留深铁色、金边与红心。HTML 在 y412 以上复用侧身 v2 的头部，避免切换时眼睛和发饰跳动。手部和衣袖采用持铁稿。原透明图保留。
4. 沿用 R05 的贵族两姿、原图石阶、红花及英文字体。妮芙只在推到洞口之后出现。无人物岔路与红花均保留空镜。

## 本地检查

在 R06 目录用 Edge + Playwright 运行 node shots.cjs 导出镜头，node test.cjs 检查 1280 × 720 与 1920 × 1080 自动与手动播放、左右心声时序、无选项、红花、重播和 Esc。node fork.cjs 导出岔路画布与两句单层，fork.ps1 通过 PhotoCraft 0.5.0 生成两种母版并回读。node audit.cjs 检查审片入口、资源和 390、1280、1920 三种宽度。node flowers.cjs 与 ./flowers.ps1 导出两版红花。python verify-art.py 验证七份下载原图、三张分层合成的回读差异、吊坠位置、眼神变化和旧背影。目录只含设计端 HTML 与画面试稿，未接 Unity 或改石廊原件。
