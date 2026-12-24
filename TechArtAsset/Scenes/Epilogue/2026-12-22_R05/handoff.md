# 妖精丘陵 · 门后尾声 R05 · 2026-12-22

<!-- N20-story25 -->
**2026-12-24 · 故事 v2.5**　此处保留各版当时的审片记录。问名无需回答，R06 挂坠与短瓣、R07 石阵 v3 进入工作站版。N18–20 已回传。　[四册、字幕与续写对照](../../../../StoryDesign/N20_REVIEW_2026-12-24.md)
<!-- /N20-story25 -->

[审片与 MJ 提示词](review.html) · [播放 U4](index.html) · [播放 U3](index.html?u=3) · [从问句开始](index.html#fork) · [仅停在问句](question.html) · [归档清单](../../../../MJ_ref/Slideshow/Epilogue_v1/downloads.csv)

## 叙事试排

沿用左石门后的起点。先见藤蔓，显路后推向入口，推近才见妮芙的背影。假贵族先伸手，见铁十字缩手，呼应森林荆棘遇铁退缩。此时妮芙仍想找到 Oisín，却有理由不信任对方。问名之后切到她心里的林间岔路，不表示人已离开石厅。

左边先出现 “Oisín… which way did you go?”，右边随后出现 “If I give him my name… what will you call me?”。左右无按钮、无引路光、无结果标记。只让观众看见巨石间的红花。自动回到本地重播页。按键或点击推进，Esc 跳至重播页。独立的 question.html 会停在问句。[交名](outcomes.html#give) 和 [拒绝](outcomes.html#refuse) 仅供回看旧提案，不接入主版。

## 素材与审定范围

- 负责人认可 [R04 伸手和收手这组造型](source/accepted_R04.png)。R05 已套入下载的第一组 U2，不代表本轮整段或 Unity 已验收。见 [伸手](art/offer.png)、[收手](art/withdraw.png)。同一张脸与轮形胸扣。收手时披风遮袖，深色夹克保留 V 领。打开 [PSD](Noble_B_U2.psd) 或 [PhotoCraft](Noble_B_U2.pcraft)，切换 05 层即可。2160 × 2120，五层。
- 本轮试排默认用右下 U4，入口较窄，适合先藏后显。左下 U3 作比较。两张原图均保留。composite/U4 与 U3 各有两镜的 1920 × 1080 PSD、pcraft、分层 PNG 及回读图。播放直接引用归档中的高清原图，移动目录时一并保留相对路径。
- 妮芙仍为旧侧身、持铁与背影占位。N1 选右向略仰的脸，再在同一底稿上补拿铁十字的手。N2 选石阶背影。D 是无人岔路，文字分两边后加。三组均待负责人在 Discord 生成与回传，mj 目录是备好的词和参考，不代表已经发送。
- [石阶出图经验](../2026-12-22_R02/MJ_A3_LESSON.md) 适用于人物。图首内容参考固定构图或身份，OP01 单独放在 --sref 控制笔触。实黑下笔的位置、细线收笔的位置、转面短排线分别写清。先在缩小后的游戏画幅检查轮廓，再看发梢、眼下和衣褶。一次只换一个目标。
- 只做本地 HTML 设计审片，不改 Unity、石廊或公共文档。未提交、推送或上传 LFS。

## 复查与重建

Edge + Playwright，工作目录为本目录。node verify-scene.cjs 检查 1280 与 1920 问句版，node test.cjs 检查 U3/U4、空镜推近、问句、两行心声、红花、重播与跳过。node verify.cjs 复查旧后果。node review.cjs 重建审片页并核对链接与提示词。脚本会更新本目录的相应导出，保留人工修改前先另存。

石阶依次使用 node frames.cjs、compose.ps1、python verify-psd.py。贵族依次使用 node export.cjs、noble.ps1、python check.py。PhotoCraft CLI 0.5.0。回读贵族 PSD 的两态与 PNG 对照，透明度逐像素一致，深浅两底上最大可见通道差为 1/255。脸与胸扣两态一致。

## 妮芙第二轮更新

首轮三组人物均因过于 Q 版退回。当前 [审片页](review.html) 已切到 [OP01 单人裁图与 OP03 旧例](mj/niamh_r02/README.md) 的方法。N1 和 N2 直接复制，均待新回图。无人岔路 D 仍用前置图链。保留旧参考和原词供对照。

## R03 笔触与岔路更新

R02 两组人物回图都更接近，但笔触未通过，背影四格均露出脸。改用 OP01 灰白眼版的两张原尺寸笔触截图。 [R03 记录与两张回图](mj/niamh_r03/README.md) 保留来源、坐标和两条新模板。当前 [提示词页](review.html) 的 N1 / N2 需要各上传对应的一张笔触截图，粘入链接后复制。R02 直接复制的说明仅适用历史版本。新模板还没有 MJ 回图。
 
岔路 D 已收 [四格](mj/D_fork_r01_grid.png)。[按播放位置试排](checks/fork-r01.jpg) 推荐 U3，待负责人选格。R05 播放仍保留试排背景。node review.cjs 实测了三条词的图链拼接、两种屏宽、四格单图切换和本地链接。
