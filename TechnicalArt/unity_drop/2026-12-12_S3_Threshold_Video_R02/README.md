# S3 门外绿光 v3 · 视频编码修订 R02

2026-12-12　[负责人本次 Console 截图](../../../ForDesignScreenShot/2026-12-12_for-s3-threshold-video-r02/01_owner_video_warning.png) · [原片](../../../MJ_ref/Slideshow/S3_Threshold_v1/S3_01_doorlight_review_v3.mp4) · [修订运行片](Assets/_Project/Art/Storyboards/S3_Threshold/S3_01_Threshold_Exterior_v3.mp4) · [工作站复测单](../../../CommandForAgentToInitialRun/2026-12-12_S3_Threshold_Video_R02_Unity.md)

截图与工作站 Editor.log 均点名同一 MP4。黄色条目是 Color primaries 0，白色信息是 Unexpected timestamp values detected。原片 High 有 B 帧，首包 DTS −1024，色彩字段未知。工作站 Windows Editor 6000.3.24f1。原片已随 2f9e744 提交，本次检查时工作站 HEAD 454a8a2，目标及 .meta 均干净。其他未提交修改保留。

| 项目 | 原 v3 | 运行 R02 |
|---|---|---|
| SHA-256 | 4FE9FAF1AC9C09FC87A867EE54167EDC3E14041D12878E0A8C89DAF5D443C9F8 | C493E9D7F23E0BFCCC56FAD7750946E8A99E5460DBD2A691F95084C25728353D |
| 编码 | H.264 High，时间重排 | Constrained Baseline 3.1，无 B 帧，BT.709，有限范围 |
| Windows Media Foundation 解码输出 | 主色 0，末帧时间 2.5416666 秒 | 主色 2（BT.709），末帧时间 2.375 秒 |
| 帧与时长 | 1280 × 720，24 fps，58 帧，无声 | 同规格，2.416667 秒。PTS = DTS，从零起每包 512/12288 秒 |

原片没有矩阵声明。以负责人 v2 无字底图左侧稳定区域抽比，按 601 解读的 RGB PSNR 34.24 dB，按 709 为 33.07 dB。因此暂按 601 转 709。此为近似判断。用 FFmpeg 对照前者和新版的解码 RGB，58 帧平均 PSNR 47.05 dB。重编码有轻微损失，暖坡和绿光仍需在同一 Editor 内看。

```sh
ffmpeg -n -i S3_01_doorlight_review_v3.mp4 -map 0:v:0 -an -vf "scale=in_color_matrix=bt601:out_color_matrix=bt709:in_range=tv:out_range=tv:flags=accurate_rnd+full_chroma_int,setsar=1" -c:v libx264 -profile:v baseline -level:v 3.1 -bf 0 -refs 3 -crf 10 -preset slow -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart+write_colr S3_01_Threshold_Exterior_v3.mp4
```

FFmpeg 连续两轮解码无误。设计机用 Windows IMFSourceReader 读两片，并对共享工程中的新片再次解码为 NV12，均完整 58 帧。原生压缩流接口两者仍报 0，解码后只有新版报 2。工程内同路径已替换，.meta 哈希保持 5D664ABDFC10ADAF56F3A80B1741B53B9DB6CE848A749007E540D6D90D2DBBD3。保留 v3 画面名与引用。尚未核实工作站 Unity 重新导入及 Play Mode。若仍报错，先核对实际导入版本与播放日志。
