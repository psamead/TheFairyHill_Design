# 首次 Iron Pulse 白场后的四页回忆

2026-12-03。共享 Unity 工程已接入，使用 Unity 6000.3.24f1 的 Roslyn 与本工程 Bee 引用离线编译通过。九张运行用 PNG 已对照设计原件校验 SHA-256。工作站 Editor 导入、Play Mode 及画面验收待回报。

## 播放位置与素材

森林首遇红墙按 Q，沿用已验收的入场 v7。第一段白场揭开后，原两张占位图的位置播放 FP01 托付 v4、FP02 断绳 v2、FP03 胸前光 v2、FP04 森林破障 v1。镜序和英文字幕保存在 Unity 工程的 `Assets/_Project/Resources/FirstIronPulseStory.asset`。森林与回忆共存于原有的加法加载流程。

| 镜头 | 英文字幕 | 时长 |
| --- | --- | --- |
| FP01 | The iron cross was a family heirloom. / Niamh had asked Oisín to keep it safe. | 4.5 秒 |
| FP02 | The cord Oisín had woven was torn. / She had come this way. | 4.0 秒 |
| FP03 | The iron cross began to glow. | 4.2 秒 |
| FP04 | In its light, the thorns fell away. | 4.2 秒 |

表中的斜线表示实际换行。后两镜各先给字幕 1.5 秒，再播放完整的 2.70 秒动效。两次闪光、断弧、圆环和白幕由 uGUI 分层播放。画面使用原图归一化光心适配屏幕。FP03 的白场揭开 FP04，FP04 的白场揭开仍在举十字的妮芙，随后沿用原有出射与消障流程。

## 工作站核验

在实际工程刷新并查看 Console，经森林首次有效 Q 播放四页。对照 [FP03 v2](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP03_fullscreen_pulse_v2/FP03_U1_fullscreen_white_v2.mp4) 和 [FP04 v1](../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/FP04_fullscreen_pulse_v1/FP04_U3_U1_fullscreen_white_v1.mp4) 核对星芒贴住十字中心、正圆越框、背景清晰和末帧纯白。在 720p、1080p 检查两行字幕及右下操作提示。在自然播完、按键翻过末页和镜间 Esc 三条路径核对只续接一次原有出射，荆棘消散后恢复操作。将实录、分辨率、Console 结果及异常写入 Unity 工程 `Docs/First_Iron_Pulse_Story_2026-12-01.md` 的本轮记录。

2026-12-03 后续记录：四页已在 Unity 工作站完成核验，负责人评价待收。[实录与观察](../ForDesignScreenShot/2026-12-03_for-iron-pulse-four-pages/README.md)。

2026-12-04。负责人已给出四张字幕标注。下一轮请执行[字幕 R02 实机复核](2026-12-04_Iron_Pulse_Caption_R02_PlayMode.md)。
