# R09 回传导读｜森林断绳与石廊里火

**后续反馈已收齐。** [R10 设计决定](../../TechnicalArt/S3_CORRIDOR_DESIGN_R10_2026-12-19.md)已纳入获得卡背景等五项。下文“黑底获得卡不在这次修改范围内”只指 R09。

2026-12-19 · 《妖精丘陵》设计端复核。工作站完成原工程接入、模拟输入测试、录像及 **Unity 工程** Git 和 LFS 推送。负责人已认可三项设计预览，尚待试玩反馈。[七页图解](../../TechnicalArt/森林铁十字与石廊里火_设计与开发图解_R09_2026-12-19.pdf) · [开发与修订记录](../../TechnicalArt/S3_CORRIDOR_DESIGN_R09_2026-12-19.md) · [设计预览](../2026-12-19_for-s3-corridor-r08-feedback/README.md) · [当前任务](../../STORYBOARD_RESUME.md)

## 01　看森林

[播放 Forest_R09.mp4，约 64 秒](References/S3_Corridor_Playtest_R09/Forest_R09.mp4)。22.23–26.24 秒看断绳回忆第二页，约 50 秒看挎包回放。先看全图里铁十字与落叶的关系，再看 [首次局部](References/S3_Corridor_Playtest_R09/Forest_FP02_Detail.jpg) 和 [回看局部](References/S3_Corridor_Playtest_R09/Forest_ReplayFP02_Detail.jpg) 的圆饰、挂环和绳端。黑底获得卡不在这次修改范围内。[720p 跳过测试](References/S3_Corridor_Playtest_R09/Forest720_FP02.png)

## 02　看石廊

[播放 Corridor_R09.mp4，约 47 秒](References/S3_Corridor_Playtest_R09/Corridor_R09.mp4)。以下秒数对应影片播放头。优先看片段，再查表格，避免把采样时钟当成影片时间。

| 影片时间 | 看什么 | 证据 |
|---|---|---|
| 4.44–26.25 秒 | 草 5、火 0。演出点亮五盏火，不自动收取。 | [左侧读数恢复后](References/S3_Corridor_Playtest_R09/Corridor_before.jpg) |
| 27.49–31.83 秒 | 第一团火靠近衣领，前排显示火 1。驻足、折返不多领。 | [接近](References/S3_Corridor_Playtest_R09/Corridor_Approach_Detail.jpg) · [散开](References/S3_Corridor_Playtest_R09/Corridor_Spread_Detail.jpg) · [换位后](References/S3_Corridor_Playtest_R09/Corridor_ToFireAfter.jpg) |
| 33.22–34.87 秒 | 跳起连收，数字变 2。拾草后翻回草 6。 | [火 2](References/S3_Corridor_Playtest_R09/Corridor_two.jpg) · [草 6](References/S3_Corridor_Playtest_R09/Corridor_six.jpg) |
| 37.13–39.41 秒 | 火 3 飞行途中开包，关闭后约 38.49 秒散开。 | [暂停](References/S3_Corridor_Playtest_R09/Corridor_pause.jpg) · [恢复](References/S3_Corridor_Playtest_R09/Corridor_three.jpg) |
| 40.65–46.50 秒 | 两位数、不到 0.10 秒的反向拾取和最后一团火。草 11 与火 5 各自保留。 | [草 10](References/S3_Corridor_Playtest_R09/Corridor_ten.jpg) · [折返后](References/S3_Corridor_Playtest_R09/Corridor_rapid.jpg) · [火 5](References/S3_Corridor_Playtest_R09/Corridor_last.jpg) |

## 03　设计端核验

- 两片各自完成画面和音轨全长解码，H.264、1080p、30 fps 封装，AAC 双声道。原工程采用模拟按键和界面点击。部分进度预设，石廊 1080p 交替测试临时放六株草，720p 临时放九株。正式关卡未增加这些草。录像保留采样帧并做音频起尾对齐，切勿按单帧推断真实延迟。
- [领取表](References/S3_Corridor_Playtest_R09/Counts.csv)和[界面表](References/S3_Corridor_Playtest_R09/Display.csv)分开记录。第四团火 42.4032 秒入账，草 42.5024 秒入账，换位未过中点就折返，火没有丢失。[图标表](References/S3_Corridor_Playtest_R09/CorridorIcons.csv)中 423 次可见采样，212 次为火光和四颗火星、211 次为草光和零颗火星。各有一盏光。[720p 表](References/S3_Corridor_Playtest_R09/Check720Icons.csv)的 258 次可见采样分别为 102 与 156 次。
- [石廊事件](References/S3_Corridor_Playtest_R09/CorridorEvents.txt)记录 5 次、每次 12 粒。[720p 事件](References/S3_Corridor_Playtest_R09/Check720Events.txt)覆盖途中卸载、同点再访和余光，切场后没有迟到的粒子。原工程编译通过，无新增错误，新增一条账号服务警告。没有实体键鼠或独立包测试。听感、手感和美术认可由负责人决定。
- [接单回执](00_Received.md) → [实测原报](S3_Corridor_Playtest_R09.md)与[首批交付清单](01_Delivery.md) → [工程 Git](02_Git.md) → [工程 LFS](03_LFS.md)。设计端重新计算首批 62 份文件的 SHA-256，共 71,541,842 字节，另核过[内层清单](References/S3_Corridor_Playtest_R09/SHA256SUMS.txt)的 60 项。后两份回执不在首批清单内。
- 工作站普通推送到 1f2f68c，标准钩子传 5 份必需运行图。随后归档两段正式实录，最终 main 5b38480。工作站从独立缓存回读七个对象共 100,942,848 字节，待传 0。工程既有九项改动未纳入提交，R08 临时证据仍留原处。原报里“后续推送”是当时状态，最终结果看后两份回执。

原始文件按回传目录和原名保留。下一次反馈请附片名、时间、操作和希望改变的地方。分批收图等负责人说发完再统一整理。
