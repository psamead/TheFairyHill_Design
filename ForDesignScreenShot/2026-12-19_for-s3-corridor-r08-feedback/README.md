# 《妖精丘陵》｜石廊里火和森林断绳回忆

2026-12-19 · 第 15 轮对话 · 负责人试玩 R08 后的两项反馈。负责人已确认完整计数器预览、拾取粒子慢放及 FP02 全画面。工作站已交付，待负责人实机复核。[看原工程证据](../2026-12-19_for-s3-corridor-playtest-r09/README.md)。[接续入口](../../STORYBOARD_RESUME.md) · [R08 实录](../2026-12-18_for-s3-corridor-playtest-r08/README.md) · [R09 工作站正式单](../../CommandForAgentToInitialRun/2026-12-19_S3_Corridor_Playtest_R09_Unity.md)

## 01　同一团火，从石廊到计数器

[播放 13 秒翻转预览](preview_v1/Fire_HUD_R09.mp4)　·　[拾取粒子慢放至原速的四分之一](preview_v1/Fire_particles_025x.mp4)　·　[前排定帧](preview_v1/Fire_HUD_frame.png)

先看左侧原尺寸，再看右上角同步放大。幸运草给出位置、视觉大小、光晕范围与数字样式。里火自己的轮廓、白芯、蓝光和上飘火星来自石廊。退到后面的图标只保留缩小、变淡的静态图形。两类数量各自保存，只显示前排数量。

| 时间 | 观察重点 |
|---|---|
| 0–1.65 秒 | 草 5 在前，小火在后，检查后排是否静止、没有独立光晕。 |
| 1.65–4.50 秒 | 首次拾火，蓝白光点向妮芙聚拢并散开，里火翻到前面显示 1。对照右侧的场景火。 |
| 4.50–7.20 秒 | 连收里火，只把 1 改成 2。 |
| 7.20–10.10 秒 | 草翻回来显示 6，里火停止跃动。 |
| 10.10–13 秒 | 火再翻回前面显示 3，恢复焰芯、火光与飘粒。 |

**这版的试值**　前排火焰等比放到场景火的 1.13 倍，光晕对齐幸运草的 150 参考单位。拾取过程借用森林幸运草靠近人物的节奏，约 0.25 秒汇到胸前，12 粒蓝白光点在 0.4 秒内散去。持续上升的小火星与拾取瞬间的光点分别处理。色彩、比例和散开速度可独立调整。

底画取自 R08 的 Corridor_R08.mp4 约 43.5 秒。用静止角色演示第一处拾取，后几次用模拟事件检查换位和数字。原场景的三张 Wisp、Glow 见 [ref](preview_v1/ref/)，取自工作站 Assets/_Project/Art/Backgrounds/S3_TombCorridor。实际显示还受 Unity 混合、缩放和光照影响。影片无声，放大窗、进度条与中文说明只供审图。

## 02　落叶旁的铁十字

[前后对照](preview_v1/FP02_compare.png)　·　[连字幕看整幅构图](preview_v1/FP02_view.png)　·　[无字 v3](../../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP02_U3_fallen_cross_composite_v3.png)（与原候选逐字节一致）

![落叶旁铁十字的原画与等比试排](preview_v1/FP02_compare.png)

原画的中央圆饰被压扁，绳结下方的挂环留有浅色底。用 [FP02 v2 分层底画](../../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP02_U3_fallen_cross_composite_v2.psd) 和[原十字架](../../TechArtAsset/Scenes/S1b_ForestPath/props/F_prop_cross_src.png) 重排。挂环中心对到 2912 × 1632 画布的 (863, 1263)，逆时针旋转 68°，横纵均缩至 42.3%。按 BrokenCordImage.cs 的绳端和内孔轮廓遮罩，保留叶沿遮挡与贴地阴影。请看圆饰比例、环内透出的林地和绳端与叶缘相接处。只调整 FP02，物件卡与其他回忆页保持原状。

## 原图和复核

本批来自负责人 12 月 19 日发完的反馈及同目录对应的底图、标注。保留原文件内容和尺寸。[原名与 SHA-256 对照](source_manifest.json)

| 收件名 | 归档图及作用 |
|---|---|
| 1.PNG、1a.png | [前排现状](01_Fire_front.png) · [前排标注](02_Fire_front_markup.png) |
| 4.PNG | [幸运草视觉尺寸与光晕范围](03_Shamrock_scale.png) |
| 3.PNG、3a.png | [后排现状](04_Fire_rear.png) · [后排标注](05_Fire_rear_markup.png) |
| 2.PNG | [森林 FP02 挂环和比例](06_FP02_cross_markup.png) |

[预览脚本](preview_v1/review.cjs) 读取设计仓相对路径及本批 ref。使用 Node、@napi-rs/canvas、ag-psd、FFmpeg 和 Windows 微软雅黑，--forest 只输出森林镜头。预览已核过截帧、解码和原图哈希。后续工作站实测和工程发布见页首入口。
