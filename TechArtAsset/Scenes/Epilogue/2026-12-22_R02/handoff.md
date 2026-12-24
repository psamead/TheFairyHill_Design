# 17 · 门后的石阶与假贵族　2026-12-22　R02

<!-- N20-story25 -->
**2026-12-24 · 故事 v2.5**　此处保留各版当时的审片记录。问名无需回答，R06 挂坠与短瓣、R07 石阵 v3 进入工作站版。N18–20 已回传。　[四册、字幕与续写对照](../../../../StoryDesign/N20_REVIEW_2026-12-24.md)
<!-- /N20-story25 -->

[三条 MJ 词与参考图](review.html)　[问句前演出](index.html)　[第四段两幅和第五段红花](outcomes.html)

## 05:00 石阶第三轮回图

[三轮对照、参考图与落笔方法](MJ_A3_LESSON.md) · [四格原截图](checks/A3_discord_0500.png)。负责人认为明显改善，未指定最终格位。

## 当前决定

先看故事画。问句停在 “If I show you the way to Oisín, will you give me your name?”。普通页可点击、按键或等待，Esc 到问句。问句无按钮，按键和点击不继续，刷新重播。完整两选一逻辑保留在 [R01](../2026-12-22_R01/index.html)。不修改石廊、Unity 和公共文档。

[第四段标注](checks/owner_consequences.png)要求两张图在同一条岔路上同时看见路和名字。审片页依次展示两种可能，单独试读用 [交名](outcomes.html#give) 或 [拒绝](outcomes.html#refuse)，各自接同一张无字远景。两路互斥。现为独立审片，停在红花方便看图。正式菜单不在 R02 范围。图在 plates，正文单独在 outcomes.js 中。岔路、衣装和光均待看稿。

## 如何接回回图

先看 [04:22 四格](checks/A1_discord_0422.png) 和 [U3 裁片](checks/U3.png)。负责人指定左下构图，左侧螺旋立石、右侧石阶和明亮窄缝不可丢。A1 用 S04 作风格参考导致苔藓厚重。[04:31 四格](checks/A2_discord_0431.png)改 OP03 且把台阶写成平路，空间变成砖砌门洞，负责人否决。准备稿在 mj/history，截图中缩略链接以截图为准。未保有 U3 放大原文件，拿到原图优先替换裁片作为图像参考。

负责人指定 [OP01 截图](checks/OP01.png) 的钢笔硬黑线。当前 A、B、C 分别读取 mj/A_passage.txt、B_invitation.txt、C_withdraw.txt。正文和 --sref 已含 OP01 无字底画对应的历史 Git 链接，HTTP 200 image/png，6155635 字节，与本地 Git blob 核对通过。页面仅在本机将填写的图链前置，复制时不提交或保存。准备参数为 8.2 raw，s 55，sw 165，场景 iw 1.45，两幅人物 iw 1.1。A 已收到 05:00 四格，完整实参待核。B、C 暂无回图。较早藤蔓、岔路及远景草案放 mj/parked，不列入本轮试拍。

第一轮贵族过于亲切。第二轮仅借阴影里的眼神、斜笑和伸手缩手姿势。负责人指出 [U3 重绘](art/U3_ink.png) 和 [伸手](art/noble_r02.png)、[缩手](art/noble_r02_back.png) 均过于卡通，缺手绘钢笔线。三图只供试排，未选定。下一步对照 OP01 看变粗的落笔、断续的细线、转折积墨和成组排线。两张人物对齐眉眼、领扣和帽尖，若表情不连续优先保留同一头部。一次改一个问题。不要把全身多视角概念表当笔触参考。

## 来源和复核

以 ShareWorkFolder 为根。OP01_clean.png 来自 TechArtAsset/Storyboards/Opening_v1/placeholder/OP01_friends_dusk_placeholder_v1.png。OP03 取 MJ_ref/Slideshow/Opening_v1/OP03_running_to_trees_2026-11-22。门厅和石阵在 MJ_ref/AUTHOR_L7_66，仅概念参考。NOBLE_DARK_REF 在 MJ_ref。ImageGen 原词按贵族一稿、U3 重绘、贵族二稿存 studies/prompts.json，缩手另存 studies/withdraw.txt。初版构图和试读截图保存在 studies/early，旧代码为版本快照。正式预览以本目录为准。

妮芙侧面来自 TechArtAsset/Characters/Niamh/Niamh_side_static_v3.png，胸前动作来自同目录 Cross_Actions/current。背影沿用 R01/back.png。铁十字试排采用现有胸前姿势。开场的两张入林底图取 MJ_ref/Slideshow/Forest_Entry_v1。红花与石板来自 TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R05 的 Flower_v2 和 Slab_v1。Fondamento 在 TechnicalArt/fonts。所有原件保持不变。

复制本目录即可离线打开。文字调整后用 node build-review.cjs 重建审片页。安装 Playwright 且可调用 Edge 时，node verify.cjs、node verify-outcomes.cjs 和 node verify-review.cjs 分别复核按键与跳过、三种审片路径、参考页和自然播放。前两项会刷新 checks 和 plates 的同名截图，改稿请先另起版本。已实测 1280×720、1920×1080 手动翻页及后果分路，另测自然停在问句。未进行 Unity 验收或 MJ 代投。
