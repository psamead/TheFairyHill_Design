# R10 首次拾取与遗物背包｜回传导读

**2026-12-19 15:35:33　工作站本地实施并回传。** 原 Unity 6000.3.24f1 Editor 编译与定向模拟输入通过。设计端复算交付 73 项、内部清单 71 项（两者有包含关系），三片 FFmpeg 全程解码成功。待负责人亲自判断视觉、节奏、滚动手感与声音。未提交、未推送。

[接单](00_Received.md) · [正式交付清单](01_Delivery.md) · [工作站原报](S3_Corridor_Playtest_R10.md) · [变更表](References/S3_Corridor_Playtest_R10/Changes.csv) · [媒体数据](References/S3_Corridor_Playtest_R10/Media.json) · [设计与实测](../../TechnicalArt/S3_CORRIDOR_DESIGN_R10_2026-12-19.md) · [反馈](../2026-12-19_for-s3-corridor-r09-feedback/README.md)

## 1. 看哪几秒

| 原速影片与日志 | 片内时间（秒） | 观察点 |
|---|---|---|
| [村口](References/S3_Corridor_Playtest_R10/Village.mp4) · [记录](References/S3_Corridor_Playtest_R10/Village.txt) | 0.71、2.35、3.78、6.90 | 零值隐藏、[首草卡](References/S3_Corridor_Playtest_R10/Village_Shamrock.jpg)、关卡片出现 1、第二株直接 2。 |
| [森林](References/S3_Corridor_Playtest_R10/Forest.mp4) · [记录](References/S3_Corridor_Playtest_R10/Forest.txt) | 2.92、4.44、10.34、23.19 | [十字获得卡](References/S3_Corridor_Playtest_R10/Forest_Iron.jpg)、排队的草卡、单件背包、[落叶回忆](References/S3_Corridor_Playtest_R10/Forest_FP02.jpg)。 |
| [石廊](References/S3_Corridor_Playtest_R10/Corridor.mp4) · [记录](References/S3_Corridor_Playtest_R10/Corridor.txt) | 31.02–41.73 | 已亮未收只见草 5。看[里火大图](References/S3_Corridor_Playtest_R10/Corridor_Fire.jpg)、[火 1 在前](References/S3_Corridor_Playtest_R10/Corridor_FireAfter.jpg)、折返防重和火 2 → 草 6 → 火 3。 |
| 同片 | 45.47–49.70 | [银簪](References/S3_Corridor_Playtest_R10/Corridor_Pin.jpg)大图切入手修回忆，背景不串页。 |
| 同片 | 55.76–61.76 | [页首](References/S3_Corridor_Playtest_R10/Corridor_BothTop.jpg)、[滚至短簪](References/S3_Corridor_Playtest_R10/Corridor_WheelBottom.jpg)、拖回页首、[回忆行](References/S3_Corridor_Playtest_R10/Corridor_Memories.jpg)。 |
| 同片 | 62.48–71.06、82.01 | 回放、关闭、再入石廊，草 6、火 3 保持。 |

## 2. 测到的边界

村口正常出生。森林临时起点 x=45.6。石廊由 S2 预置剧情进度后进入，前五株为已有拾取点，x=15.98 的第六株只在 Play 测试存在。主片覆盖前三团火。用临时驱动提供键盘状态、滚轮和拖动，没有把测试对象保存进场景。非完整主菜单路线、实体键鼠或独立包测试。

[720p 村口](References/S3_Corridor_Playtest_R10/SmallVillage.txt) · [森林](References/S3_Corridor_Playtest_R10/SmallForest.txt) · [石廊](References/S3_Corridor_Playtest_R10/SmallS3.txt) · [无草首火](References/S3_Corridor_Playtest_R10/Solo.txt) · [同帧与嵌套暂停](References/S3_Corridor_Playtest_R10/Nested.txt)。无草时空中收火并 Esc 关闭，只见火 1。两次同帧直接调用加重复请求返回真、真、假、假，另一暂停持有者仍可维持暂停。八次额外开关后纹理数回到 17，仅限短测。

控制台 0 错误、4 警告、3 日志。三片均为 1080p、30 fps、48 kHz 双声道。最大采样空隙 0.1864 秒，石廊音轨短约 0.25 秒，片尾静音，精确同步与人工听感未确认。详见[编辑器记录](References/S3_Corridor_Playtest_R10/Editor.txt)。[早期快照](Review_1532/README.md)保留追溯，正式片以本页链接为准。
