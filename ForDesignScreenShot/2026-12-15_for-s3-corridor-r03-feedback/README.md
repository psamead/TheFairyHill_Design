# 石廊第一节 · R03 试玩反馈

2026-12-15 收图并归档，反馈已收齐并交 R04。[工作站原报和实录](../2026-12-15_for-s3-corridor-playtest-r03/README.md) 另存。本批来自负责人标注，未记录输入方式，R04 实机复核待回报。

## 01　封门字幕下移

[原始标注](01_sealed_door_caption.png) · [单镜位置试排](01_caption_preview.html)

第一镜「The stone sealed the way back.」移到妮芙右前方的暗处。以画面左上角为原点，蓝线中点约在宽度 70.8%、高度 56% 处。1920 × 1080 下文字中心约为 (1360, 605)，按实际文字边界对齐。保留原有字号、右下角操作提示和第二镜位置。仅单镜网页预览，正式预览和 Unity 均未改变。

原文件 codex-clipboard-c810224d-81ea-492d-8c4f-afac794083b5.png，SHA-256 为 F35B07CFFDE896F8361FCF5537403587910E2AB5EC1F617B05F3967B0C0B2086。

## 02　十字光脉后先播里火自燃，再回到游戏点火

[负责人截图 · 光脉时刻](02_cross_pulse_before_fire.png) · [R03 原流程记录](../2026-12-15_for-s3-corridor-playtest-r03/S3_Corridor_Playtest_R03.md)

封门后，按以下顺序自动推进，取消 R03 以妮芙第一次贴地移动触发点火的条件。

1. 游戏黑场中，妮芙胸前的铁十字发出一次淡蓝光脉。此时石廊里的火保持熄灭。
2. 光脉结束后自动播放第二镜 U4，让玩家先在幻灯片里看到里世界的蓝火自行燃起。
3. 幻灯片播完，画面回到可玩的石廊，再让场景里的蓝火自行亮起。玩家应能看到点燃过程。

复核时让妮芙全程站定，不按方向键也能看完上述过程。随后迈步不重复点火。截图只记录光脉时刻，以上列入 R04 待实施。

原文件 codex-clipboard-96b4f94a-0119-4cd2-ad1a-c3de135f8412.png，SHA-256 为 A24BAA056531FF6647DB7AF084E74EA659AC3765088F06EAD6A23F20391ED1BD。

## 03　深沟内壁补岩石材质

[石廊现状 · 红圈](03a_corridor_gap_marked.png) · [第一章第二节森林参照 · 蓝圈](03b_forest_gap_reference.png)

负责人要求红圈内的沟壑有森林沟壑那样的材质层次。现在只有两岸较窄的断面，中间大面积发黑。建议从路面破口向沟内延伸手绘岩壁，露出后壁、碎裂的石层和纵向裂纹。沟口受光，往下逐渐没入阴影，保留石廊的冷色岩石和深处的暗部。

复核时看正常游戏视距下，起跳前能否读出沟沿和向下延伸的深度。保留跳跃距离、碰撞及隐形石板的落脚闪边与承托，避免岩纹连成看似可走的路面。

2026-12-15 负责人反馈，已留存两张原图，列入 R04，设计端未改 Unity。

- codex-clipboard-67aa74b6-68e6-4cb4-a900-05885d0f4ea2.png → 03a_corridor_gap_marked.png · SHA-256 06A77E51B37019F7D7BF356426266E1FED94C39549E306B82EE4C687DB09B1E0
- 5.PNG → 03b_forest_gap_reference.png · SHA-256 6BF7EE0408AC778D71F404F5E0ABC0B7699E9333094023E6D75EC446804A4637

## 收图清单与拾簪试装

[本轮执行单](../../CommandForAgentToInitialRun/2026-12-15_S3_Corridor_Playtest_R04_Unity.md) · [5 张原图 SHA-256](SHA256SUMS.txt)。2026-12-15 原编号按下表归档。1–4 与先前的剪贴板稿解码后像素相同，文件编码不同，保留两种来源。5 与森林参照逐字节一致，合用一份。

| 原编号 | 内容与来源 |
| --- | --- |
| 1.PNG | [拾簪回忆 R02 标注](Owner/01_hairpin_profile_caption.png)，[第三镜 R03 试排](../../MJ_ref/Slideshow/S3_Hairpin_Memory_v1/preview_r03.html) 已补金发并移字，供本轮试装 |
| 2.PNG | [封门字幕位置](Owner/02_sealed_door_caption.png)，第 01 条 |
| 3.PNG | [十字光脉](Owner/03_cross_pulse.png)，第 02 条 |
| 4.PNG | [沟壁现状](Owner/04_corridor_gap.png)，第 03 条 |
| 5.PNG | [森林参照](03b_forest_gap_reference.png)，第 03 条 |
