# 从石阶到雾中巨石阵　｜　附录 B 与提示词第 7 章案例

2026-12-22 至 23 制作，24 日整理。[故事与四册](../../../StoryDesign/N20_REVIEW_2026-12-24.md) · [9 张原图、原名及 SHA-256](downloads.csv) · [回图对应表](process/captures.csv) · [工作站实测](../../../TechnicalArt/N20_UNITY_REVIEW_2026-12-24.md)

## 1. 一次只改一件事

r 表示出图轮次，R 表示设计审片，N 表示工作站任务。U 是本张四格内的格位。以下正文与参数来自存档准备稿，链接中包含完整措辞和参考图位置。未拿到发出记录的参数、实际引用 URL、种子和任务号不补写。回图只能证明看见的内容。

| 准备稿和回图 | 稿中参数 | 选片理由 |
|---|---|---|
| [A_stairs_r03](Epilogue_A_stairs_r03_discord_prepared.txt) · [四格](Epilogue_A_stairs_r03_grid_capture.png) | --iw 1.45 --ar 16:9 --v 8.2 --raw --s 55 --sw 165 | U4 主／U3 对照。机位、左螺旋与窄阶梯 |
| [A_vines_r01](Epilogue_A_vines_r01_discord_prepared.txt) · [四格](Epilogue_A_vines_r01_grid_capture.png) | --iw 1.2 --ar 16:9 --v 8.2 --raw --s 55 --sw 165 | 首轮 U4 作遮挡层。变体未用 |
| [B_noble_r03](Epilogue_B_noble_r03_discord_prepared.txt) · [四格](Epilogue_B_noble_r03_grid_capture.png) | --iw 1.1 --ar 1:1 --v 8.2 --raw --s 55 --sw 165 | 第一组 U2 保脸、手掌与披风 |
| [D_fork_r01](Epilogue_D_fork_r01_discord_prepared.txt) · [四格](Epilogue_D_fork_r01_grid_capture.png) | --iw 1.25 --ar 16:9 --v 8.2 --raw --s 55 --sw 165 | U3 留两处文字空间 |
| [E_flower_r01](Epilogue_E_flower_r01_discord_prepared.txt) · [四格](Epilogue_E_flower_r01_grid_capture.png) | --iw 0.55 --ar 16:9 --v 8.2 --raw --s 55 --sw 150 | U2 主／U1 备，最终换短瓣 |

**A 同一地点。** R02 试图让地面平整时丢了阶梯。用构图参考固定台阶和左石，另用无字 OP01 给线条和颜色。石阶 U4 比 U3 更能把视线送进缝里。藤蔓沿用石阶 U4 作布局参考，连写排除台阶也仍有台阶。取首轮 U4 中部 x1827 y60 w2700 h2675，沿叶缘保留垂藤与根部，盖在同一张石阶底上。别误取[下一批变化](Epilogue_A_vines_r01_U4_variations_grid_capture.png)。[三层 PSD](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/composite/Epilogue_A_ivy_U4_v1.psd) · [推近显路](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/checks/steps.jpg)。

**B 动作连续。** [负责人认可的造型](process/noble.png)。贵族手心朝上，从披风下伸出。R03–04 补披风、保留 V 领，把内衣压到 #2B2618。R05 用同一 U2 分层，收手时隐藏伸手层，固定脸、胸针和肩线。见 [PSD](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R05/Noble_B_U2.psd)、[PhotoCraft](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R05/Noble_B_U2.pcraft) 和 [审定范围](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R05/handoff.md)。

## 2. OP01 的脸和披风分别取样

- [侧身初稿](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R05/mj/N1_profile.txt)、[背影初稿](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R05/mj/N2_back.txt) → [第二轮与历史对照](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R05/mj/niamh_r02/README.md)。[侧身四格](process/niamh.png) 和 [Niji 6 回图](process/ink.png) 都出现圆脸、夸大头部或光滑卷发。不要把颈部、手和鞋的比例问题归结为一个风格权重。
- [眼睑与发梢](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R05/mj/niamh_r03/OP01_ink_face.png)、[披风边与排线](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R05/mj/niamh_r03/OP01_ink_cape.png) 是笔触样本。角色母版管轮廓，背景管构图，局部笔触管下笔轻重。[N1](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R05/mj/niamh_r03/N1.txt)、[N2](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R05/mj/niamh_r03/N2.txt) 属 R03 准备词，不能用上一轮四格证明这轮有效。对照 [BG02 与 OP01 的取样依据](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R05/mj/niamh_r03/README.md)。
- [ImageGen 原始记录](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/source/ImageGen.json)。侧身手指、前臂和靴筒显得成熟。截短后比例仍别扭，背影视图的修改取消。手持铁十字试过内收到胸前，最后按 [对话可见区域](process/crop.png) 让双手垂出画面。不要重做看不见的脚。
- [灰白眼原画](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/source/OP01_meadow_eye_v2.png) 取 (300,50) 1140 × 1010。[九层 PSD](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/character/Niamh_OP01_pendant_v3.psd) 与 [可编辑母版](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/character/Niamh_OP01_pendant_v3.pcraft) 保留 02 暗银灰、03/04/05 三态，08/09 领口和森林 F_prop_cross_full 吊坠，合成裁去吊环。三拍都有铁，只有听到条件时才茫然。与 N17 全局银灰眼分开维护。

## 3. 岔路与红花

岔路 U3 按 x376 y206 w5072 h2853 去黑带，不动原图。左句在转场开始后 0.36 秒出现，右句 2.58 秒。这里是心声，不画人物、路标或亮路。红花 U3 像两块石碑。U2 取 x16 y3 w5792 h3258。边缘的石头只框景。把 [发簪短瓣](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/art/Flower_v2.png) 与 [野花对照](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/checks/flower-wild.jpg) 分开看。交付用 [E_Flower](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/composite/N18/E_Flower.png)，早期的两层野花 PSD 不是最终交付图。

## 4. 把镜头留给下一章

| 过程 | 这一次只判断什么 |
|---|---|
| [原提案](../../../TechArtAsset/Scenes/Epilogue/2026-12-23_R07/Otherworld_MJ.txt) · [树根水道](process/root_scene.png) | 森林占位太像已走过的地点。查 [场景表](process/layout.png)，选 S5 银灰、极光青的雾中巨石阵。 |
| [人物版](../../../TechArtAsset/Scenes/Epilogue/2026-12-23_R07/Otherworld_S5_OP01_r02.txt) · [人物太大](process/oversized.png) | 妮芙不像 OP01，石阵也看不见。改成 [独立背景稿](../../../TechArtAsset/Scenes/Epilogue/2026-12-23_R07/Otherworld_S5_plate_r03.txt)，人物留给合成。 |
| [实拍感](process/photo.png) → [过简](process/simple.png) | 概念图只给位置。[构图](../../../TechArtAsset/Scenes/Epilogue/2026-12-23_R07/S5_layout_r04.png) 与 [石廊笔触](../../../TechArtAsset/Scenes/Epilogue/2026-12-23_R07/S5_stone_ink_r04.png) 分离，按 [r04 参考卡](../../../TechArtAsset/Scenes/Epilogue/2026-12-23_R07/S5_MJ_r04.html) 对照。 |
| [V1 强变化](process/strong.png) · [U1 轻变体](process/subtle.png) | 前者增加石缝却变成金黄，后者保留冷雾。用 [Remix r05](../../../TechArtAsset/Scenes/Epilogue/2026-12-23_R07/S5_U1_remix_r05.txt) 指出斜切面、缺角、裂缝和欧甘短刻痕，限于近石。 |
| [Remix 四格](process/remix_grid.png) → [U4 方图](process/remix_U4.png) | 当时 Discord 卡片未显示横向扩展键。[网页 Reframe](process/reframe.png) 显示 v9，选择 16:9，左留较多待补区。正文写比例没有改变方图。 |
| [网页 Edit 四格](Epilogue_F_S5_reframe_r01_grid_capture.png) · [下载记录](process/download.png) | U2 主底、U3 备。两张 5824 × 3264。四格均有黑影，需先修掉人和脚印。 |

**界面可核的 Edit 文本**　[逐字记录](process/Reframe_edit.txt)

> Extend the misty stone circle on both sides. Keep the lower-left ground open for a walking figure to be added later. Match the original black pen hatching, muted blue-grey washes and low silver mist. Leave the scene empty of people.

前文提到 walking figure，即使末句要求清空也出现人形。无法仅凭一组判定原因。下次可只描述地表，固定母图、画布、参考和其他参数，单测措辞。下面为未发送草稿。

> Continue the low silver mist and the distant arc of stones on both sides. Leave an uninterrupted patch of damp bare earth in the lower left, with a few flat pebbles along its edge. Match the original tapered black pen strokes and blue-grey washes.

**人物合成。** [缩小建议](process/small.png) → [中央位置标记](process/centre.png) → [左右对比](../../../TechArtAsset/Scenes/Epilogue/2026-12-23_R07/S5_final/S5_compare_v2_v3.jpg)。v1 左边 OP01 占高约 20%，v2 为原来约 59%，v3 复用 [石阶背影](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/art/back.png)，高约 10%，底部留约 17.4%。亮度约 0.84、饱和度约 0.73。U2、邻地补片、脚影和背影独立。见 [参数](../../../TechArtAsset/Scenes/Epilogue/2026-12-23_R07/S5_final/layers_v3.cjs)、[PSD](../../../TechArtAsset/Scenes/Epilogue/2026-12-23_R07/S5_final/S5_back_v3.psd) 和 [N19 实机](../../../ForDesignScreenShot/2026-12-23_for-epilogue-n19/References/Epilogue_N19/1080p/Stones.jpg)。负责人选 v3。

## 5. 配乐也保留来源和选择依据

[Gemini 准备稿](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/audio/Epilogue_If_I_Give_You_My_Name_Gemini_prompt_r01.txt) 以一段慢慢失去回应的曲调表现心情。调式、拍速和乐器是创作提示，实际模型与实发参数未经确认。[两首下载](../../../TechArtAsset/Scenes/Epilogue/2026-12-22_R06/audio/downloads.csv) 中保留 The Empty Cairn 作比较。负责人选 At the Edge of the Wood，中段变调适合收手。取 8–39.8 秒和 57–62 秒，交叠 1.1 秒。N19 以配乐起点计 12.373 秒铁光、13.867 秒收手。先按动作听，再把音乐关掉检查动作能否单独读懂。
