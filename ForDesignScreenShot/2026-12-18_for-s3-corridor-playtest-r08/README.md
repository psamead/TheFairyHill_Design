# 石廊 R08 工作站回传导读

**2026-12-19　R09 工作站已回传，待负责人试玩。** 下方是 R08 录像，当前计数器、粒子和森林第二镜请看 R09。R08 运行图片随 R09 工程推送，原回执保留。 [设计与开发记录](../../TechnicalArt/S3_CORRIDOR_DESIGN_R09_2026-12-19.md) · [影片时间与数据](../2026-12-19_for-s3-corridor-playtest-r09/README.md) · [当前任务](../../STORYBOARD_RESUME.md) 以下按日期留档。

2026-12-18　供负责人复看和下一位制作者核对。R08 已在原工程编译和完成模拟输入验证，待负责人看样。**本目录为工作站回传，非设计预览**。原始文件名、相对路径与哈希保持不变，以下用编号定位。

[八页图解](../../TechnicalArt/石门、里火与银簪_设计与实测图解_R08_2026-12-18.pdf)　[设计与开发记录](../../TechnicalArt/S3_CORRIDOR_DESIGN_R08_2026-12-18.md)　[接续入口](../../STORYBOARD_RESUME.md)

## 01　[正常路线，约 101.53 秒](References/S3_Corridor_Playtest_R08/Corridor_R08.mp4)

从已有剧情进度的 S2 出发，走正常入口，未加临时草。以下时间从影片开始算。

| 秒 | 建议复看 |
|---|---|
| 25.30 / 25.36 / 48.07 | [落门中段](References/S3_Corridor_Playtest_R08/Corridor_GateMid.jpg)、[后段](References/S3_Corridor_Playtest_R08/Corridor_GateLate.jpg)和[演出后闭门](References/S3_Corridor_Playtest_R08/Corridor_GateClosed.jpg)。看暖光里左边缘的石纹。 |
| 26.49–45.27 | 关门、黑场、蓝点、人像、星芒、插画与[实景点火](References/S3_Corridor_Playtest_R08/Corridor_Ignition.jpg)。点火本身不计数。 |
| 48.31 / 50.82 / 58.21 | 步行、空中和从窄石跳起分别收下前三团火。[第一团入账后](References/S3_Corridor_Playtest_R08/Corridor_FirstFire.jpg)。 |
| 60.82–74.58 | 试听短音，对照 [63.10 秒大花卡](References/S3_Corridor_Playtest_R08/Corridor_HM01.jpg)、[67.03 秒画簪](References/S3_Corridor_Playtest_R08/Corridor_HM02.jpg)、[70.42 秒戴簪](References/S3_Corridor_Playtest_R08/Corridor_HM03.jpg)。 |
| 75.16–87 | 挎包回看只含[上色](References/S3_Corridor_Playtest_R08/Corridor_Replay02.jpg)和[戴簪](References/S3_Corridor_Playtest_R08/Corridor_Replay03.jpg)。回到原选择，草 5、火 3。 |
| 89.17–101.53 | 第四、第五团火，[两种数量同为 5](References/S3_Corridor_Playtest_R08/Corridor_Equal5.jpg)，火在前。右端正常退出，本轮未穷举跳法。 |

## 02　[交替拾取，约 25.57 秒](References/S3_Corridor_Playtest_R08/ResourceFlip_R08.mp4)

直接切入 S3 后跳过开场。工作站在 Play Mode 临时放了六株带独立标识的草，角色移动触发正式拾取组件。退出后未保存，不能用这个片段推算正式关卡奖励数。

| 秒 | 检查 |
|---|---|
| 6.80–7.42 | [前](References/S3_Corridor_Playtest_R08/Flip_ToFireBefore.jpg) → [中](References/S3_Corridor_Playtest_R08/Flip_ToFireMiddle.jpg) → [后](References/S3_Corridor_Playtest_R08/Flip_ToFireAfter.jpg)。草 5 转为火 1。往返同点不重复收取。 |
| 11.79–13.78 | 火 2 原位更新，随后翻回草 6。[前](References/S3_Corridor_Playtest_R08/Flip_ToGrassBefore.jpg) → [中](References/S3_Corridor_Playtest_R08/Flip_ToGrassMiddle.jpg) → [后](References/S3_Corridor_Playtest_R08/Flip_ToGrassAfter.jpg)。 |
| 15.23–17.53 | [挎包打断](References/S3_Corridor_Playtest_R08/Flip_pause.jpg)，关闭后显示火 3。 |
| 18–24.67 | [草 10](References/S3_Corridor_Playtest_R08/Flip_ten.jpg)，火 4 后约 0.10 秒又收草，[快速反转](References/S3_Corridor_Playtest_R08/Flip_Reversal.jpg)回草 11，最后[火 5](References/S3_Corridor_Playtest_R08/Flip_last.jpg)。 |

## 03　验证条件和归档边界

[720p 同数](References/S3_Corridor_Playtest_R08/Check720_Equal.png)与[两位数](References/S3_Corridor_Playtest_R08/Check720_Ten.png)是独立补查，用九株临时草，计数检查后移动角色到簪旁。两段录像采用模拟键盘和界面点击。音轨有场景切换静音对齐，捕获帧有保持，不能据此推断设备性能。控制台有一次编辑器命令超时和一条账号服务警告。具体情况见[英文原报](S3_Corridor_Playtest_R08.md)。

[接单](00_Received.md)与[交付](01_Delivery.md)为回执。设计端核对 59 份清单文件，共 79,921,682 字节，内层[哈希表](References/S3_Corridor_Playtest_R08/SHA256SUMS.txt)列 57 项。两片完整解码成功。[开工表](References/S3_Corridor_Playtest_R08/Intake.csv)与设计端清单的 26 个路径和哈希一致。[拾取表](References/S3_Corridor_Playtest_R08/Counts.csv)记录 40 行，含三条开局状态。[显示表](References/S3_Corridor_Playtest_R08/Display.csv)共 79 行，各可见行的数字和前排资源一致，隐藏时数字栏为空。只代表记录到的时点。

维护时不要改名、覆盖原始报告与证据。这个导读为设计端后加，不在原交付清单里。原单已执行，勿再次派发。R08 工程本地记录到 1ff5dc6，报告注明没有推送 Git 或 LFS。
