# 石廊第一节 R04 · 2026-12-15 试玩回报

[71 秒带声录像](References/S3_Corridor_Playtest_R04/Corridor_R04.mp4) · [工作站原报](S3_Corridor_Playtest_R04.md) · [沟壁前后对照](References/S3_Corridor_Playtest_R04/Walls.png) · [五页双分辨率对照](References/S3_Corridor_Playtest_R04/Pages.jpg) · [执行单](../../CommandForAgentToInitialRun/2026-12-15_S3_Corridor_Playtest_R04_Unity.md)

原工程 Unity 6000.3.24f1 已完成这轮 Editor 试玩。等负责人反馈。下表按录像时间定位，运行日志约比录像多 1.99 秒。

| 录像位置 | 画面与实测 |
| --- | --- |
| 00:25–00:32 | [封门字位](References/S3_Corridor_Playtest_R04/natural_sealed.jpg) 移至走廊暗部，1080p 字行中心 (1360,605)。接一次[淡蓝光脉](References/S3_Corridor_Playtest_R04/natural_pulse.jpg)。 |
| 00:32–00:39 | [里火 U4](References/S3_Corridor_Playtest_R04/natural_firepage.jpg) 期间实机火光为零。36.49 秒[返场](References/S3_Corridor_Playtest_R04/natural_dark.jpg)，36.90 秒开始点火，约每 0.28 秒一处。女孩回望后朝右，38.36 秒恢复操作，41.17 秒才首次向右移动。开场镜头只覆盖部分火位，[运行记录](References/S3_Corridor_Playtest_R04/full4.log)确认五处依次亮起。 |
| 00:49–01:01 | [银簪特写](References/S3_Corridor_Playtest_R04/natural_memory1.jpg) → [画花](References/S3_Corridor_Playtest_R04/natural_memory2.jpg) → [戴上](References/S3_Corridor_Playtest_R04/natural_memory3.jpg)。停留 3.5、3、4.2 秒，只有首镜有框。末镜字幕位于披肩，中心 (1489,763)。 |
| 01:02–01:11 | [书包](References/S3_Corridor_Playtest_R04/natural_relics.jpg) 内十字和银簪各一件。经过宽沟后抵达终点，回到主菜单。 |

两道沟都增加了冷灰色后壁。对照图左列为 R03，右列为 R04，固定机位用工具定位。另一次模拟操作中，[窄沟](References/S3_Corridor_Playtest_R04/keys4rest.png)和[宽沟](References/S3_Corridor_Playtest_R04/keys4rest2.png)落板闪边约 0.56 秒，熄灭后仍可站立、向两侧跳出。五个开场阶段分别按 Esc，工作站记录均能恢复操作。

建议试玩时留意回到横版后那一拍是否合适、每处点火新增的短促气声和配乐的平衡、宽沟后壁与落脚面的区分，以及画花镜浅底上的按键提示和末镜字幕可读性。

[Console](References/S3_Corridor_Playtest_R04/Console.json) 编译成功，0 错误、4 警告，新增两条均为 [Unity Account API 超时](References/S3_Corridor_Playtest_R04/Console-events.json)。由临时工具发送键盘事件，从 S2 预置森林进度开始。未测实体键鼠、手柄、独立包或从第一章全程连玩。工作站实现至 4ac024e，记录提交 63c0dca，未推送。尚未人工验收。

原报与 102 项附件从工作站 Docs 以相对路径复制，103 个文件逐一核对 SHA-256，另核对工作站清单的 101 项。原报中指向 Assets 和 ArtSource 的源码链接须在 Unity 工程内打开。
