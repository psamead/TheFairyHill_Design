# 石廊 01b　铁十字的冷光

**2026-12-16　森林拾取与石廊试玩 R05 已回报，待负责人试玩**　[R05 录像导读](../../../../ForDesignScreenShot/2026-12-16_for-s3-corridor-playtest-r05/README.md) · [原报](../../../../ForDesignScreenShot/2026-12-16_for-s3-corridor-playtest-r05/S3_Corridor_Playtest_R05.md)。本轮[执行单](../../../../CommandForAgentToInitialRun/2026-12-16_S3_Corridor_Playtest_R05_Unity.md)已完成工作站复查。以下状态按制作日期保留。

2026-12-16　负责人确认冷光展开的设计效果可以采用。工作站随后已接入四图。另见[森林拾取展示页反馈 03](../../../../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/README.md)。

2026-12-16　[单镜 2.70 秒](S3_01b_pulse_v1.mp4) · [封门至里火 10.30 秒](S3_door_pulse_fire_v1.mp4) · [展开帧](S3_01b_pulse_peak_v1.png) · [附录 B 与 Prompt 集第 7 章](S3_01b_asset_index_v1.docx) · [PDF](S3_01b_asset_index_v1.pdf)

## 1. 来源与制作

[原始 U3](../S3_corridor_01b_cross_pulse_r03_U3_download_v1.png) 对应 [R03 四格左下](../S3_corridor_01b_cross_pulse_r03_grid_capture.png)。原下载名 `psamead_Straight-on_insert_shot_of_a_single_iron_cross_pendant._ba2b2e36-1316-4c28-90bc-9f9e937c2335.png`，15,170,290 字节。移动前后 SHA-256 同为 `D34ACF629C49EBAF5BFE89700B46CFB4B70F79ADE052FEB1DD63DF24B6B1DF33`。保留原始 PNG 与元数据。[R03 准备稿](../S3_corridor_01b_cross_pulse_r03_discord_ready.txt) 不是提交回执，未核实实际参数。

[PhotoCraft 八层母版](S3_corridor_01b_U3_cold_v1.pcraft) · [分层 PSD](S3_corridor_01b_U3_cold_v1.psd) · [无字底图](S3_corridor_01b_U3_cold_v1.png)

保留高清 U3 的构图和墨线。[试色 v3](../S3_corridor_01b_cross_pulse_r03_U3_blue_white_preview_v3.png) 仅用于比色。底层为 MJ 原画，02–04 层分开处理冷色、发后背景、胸前白色及投影。05 层是固定的里火光心。06–08 为可编辑的三层光效，默认隐藏，单独启用可查看。两种母版均以 PhotoCraft CLI 重开，画布 5824 × 3264、八层像素图层顺序与显隐一致。PSD 重导 PNG 与母版 PNG 的 SHA-256 一致。

## 2. 复用与节奏

原始 [FP03 分层与计时](../../Iron_Pulse_Memory_v1/FP03_fullscreen_pulse_v2/README.md) 保持不变。以下副本按[里火原色](../../../Scenes/S3_TombCorridor_v1/Playtest_R03/S3_blue_fire_r01_REF.png)换色，三张 1280 × 1280 图的 Alpha 通道均与原件逐像素一致。

| 自下而上 | 单镜计时 |
| --- | --- |
| [断弧](01b_Arc_cyan_v1.png) | 0.92 秒开始，1.40 秒淡尽。 |
| [完整光环](01b_Ring_cyan_v1.png) | 1.00 秒开始，1.23 秒为 1.3 倍，1.96 秒到 6.9 倍。 |
| [十字星芒](01b_Star_cyan_v1.png) | 0.24 秒起，0.50 秒达第一峰，0.72 秒回收后再亮。0.98 至 1.96 秒从 1 倍放大到 8.6 倍，累计顺时针转 30°。 |
| 全屏白幕 | 1.63 至 2.16 秒渐白，单镜保留纯白至 2.70 秒。 |

原图左上起算 (2864, 1656)，一倍尺寸 1280 像素。输出时等比按高度缩放，居中裁切至 1920 × 1080，光心约在 (944, 548)。静帧固定，三层特效以中心为轴。单镜 30 fps，共 81 帧，无声。

## 3. 连播与验证

连播借用 [R02 无字版](../preview_r02/S3_Corridor_clean_r02.mp4) 的封门和照廊两段，沿用项目石廊背景音乐。0–4 秒封门，3.60 秒起叠化 0.40 秒，4 秒开始特写，6.30 秒起从白幕过渡至 U4。10.30 秒结束。两段 H.264 均已完整解码并抽帧检查。连播只看三张故事画，不包含实机黑场与返场点火。未修改 Unity，未发工作站任务。

## 4. 重制

制作环境为 PowerShell 7、PhotoCraft 0.5.0、FFmpeg、Node.js（sharp 与 @napi-rs/canvas）。在副本目录运行，避免覆盖手修。先建临时目录 $env:TEMP/s3p16，运行 `node palette.cjs` 准备调色分层与冷光纹理，再执行 `./composite.ps1` 由 PhotoCraft 合成、导出并回读。运行 `./preview.ps1` 渲染两段预览。
