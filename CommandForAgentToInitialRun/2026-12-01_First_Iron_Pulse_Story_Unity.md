# 核验首次十字光前两页故事试装

2026-12-01 · Unity 工作站接单入口。先读工程 `AGENTS.md`，记录当前工作区、分支、Editor Console 与 R05 归档回执。两页试装已写入共享 `TheFairyHill2D`，无需重建场景或复制开场资产。[分镜与出处](../TechnicalArt/FIRST_IRON_PULSE_STORY_2026-12-01.md)

## 现有接入

`Assets/_Project/Resources/FirstIronPulseStory.asset` 引用工程内 OP01、OP03 和序章的 Fondamento。森林首遇红墙 `ThornWall.Illuminate` 发起屏幕叠层，`OpeningSequencePlayer` 自然结束、末页翻过和 Esc 共用同场景退场。退场结束后原协程续跑。同一次首遇的墙体占用来自原有 `IsPresenting`。

## 手动检查

1. 由菜单正常开新局，确认原五镜的自然播放和 Esc 仍经章卡进村。走进森林，等铁十字显形并进入拾取区，核对 G 可以打开挎包并查看断绳图。关包走至红墙，确认出现 Q 提示。
2. 第一次按 Q 后松开。应先举高，然后看到 FP01、FP02。自然播完，画面淡回同一举高位置，再看到约 1 秒蓄亮和一束光。命中时检查白臂、金芒同心转动、白臂尖端与 0.80 秒伸缩，命中维持约 3 秒后墙湮灭。确认墙的碰撞消失后才恢复移动、跳跃和 G。
3. 新开一局，长按 Q 拨入第一页，在第一页可见时按 Esc，再重复一次于两页溶解时按 Esc。应完成退场并发射一次。另走一次手动翻过末页，按住方向键到破障结束，检查松开重按后可继续。确认一次 Q 无双出射、无重新拾取要求和无输入锁残留。
4. 至少看 1280×720 与 1920×1080，记录字幕对比度与可读时间、过场入退、受控墙的演出、Console。保留自然播放与跳过两条原速录像，逐条写进工程 `Docs/First_Iron_Pulse_Story_2026-12-01.md`，注明实际环境、分辨率与是否通过；素材按工程惯例放 `Docs/References/First_Iron_Pulse_Story_v1/`。R05 旧证据见[认可的原速记录](../ForDesignScreenShot/2026-12-01_for-white-cross-pulse-r05/README.md)。

本轮字幕、回想画和 S3 措辞仍待负责人确认。单列本轮源文件与实机回报，R05 的归档/推送仍由[原收尾单](2026-12-01_R05_White_Cross_Closeout_Unity.md)跟进。
