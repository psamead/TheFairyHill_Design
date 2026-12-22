# 石廊制作与提示词记录

**续篇**　[R06–R07 设计、测试与验收范围](S3_CORRIDOR_DESIGN_R06_R07_2026-12-17.md)。本页保留旧版制作原文。

2026-12-16 · 《妖精丘陵》第一章森林与第二章石廊第一节。供美术、关卡、程序和接手的 Agent 追查决定。读者可先翻[十页图解](石廊与铁十字_设计开发复盘_R03-R05_2026-12-16.docx)或[固定版 PDF](石廊与铁十字_设计开发复盘_R03-R05_2026-12-16.pdf)，复核结果从[录像导读](../ForDesignScreenShot/2026-12-16_for-s3-corridor-playtest-r05/README.md)进入。

保留封门 U1、第二轮里火 U4、拾簪三镜和森林金光。更新石廊点火的起点与石板的可见时长。新增铁十字展示卡、冷光特写、黑场人物微光和脚步涟漪。设计试片获认可，工作站已回报 Play Mode，负责人试玩待收。下文 R03–R05 指试玩轮次，文件名中的选图轮次单独计算。

## 1　玩家怎样发现同一件东西的第二种用法

在森林，玩家靠近柴堆先看见一点金光。地上斜放的铁十字和挎包小图都看不清断绳。拾取时切到与银簪相同的黑底细框，换用[正置源图](../TechArtAsset/Scenes/S1b_ForestPath/props/F_prop_cross_src.png)，读完“The cord has snapped, but the iron is whole.”再学 G。四页金色回忆仍由 Q 触发。这样到石廊再次看见这个十字时，玩家认得它，也能从光色看出环境变了。

| 阶段 | 当时的问题 | 改动与观察 |
|---|---|---|
| [试玩 R03](../ForDesignScreenShot/2026-12-15_for-s3-corridor-playtest-r03/README.md) | 等迈步才点火，人停下时难分辨脚下。拾簪还在借用开场画。 | 确立石沟、承重面和拾取路径。把“出发”和“看见路”分开查。 |
| [试玩 R04](../ForDesignScreenShot/2026-12-15_for-s3-corridor-playtest-r04/README.md) | 画中火和关卡火容易混在一起，沟壁缺少深度。 | 封门字幕移入暗廊，U4 结束才自动点火。补石壁断面和拾簪三镜。短促亮边仍不够说明女孩站稳。 |
| [R04 反馈](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/README.md) → [试玩 R05](../ForDesignScreenShot/2026-12-16_for-s3-corridor-playtest-r05/README.md) | 黑场里看不清谁发出光，站稳后脚下又空了。 | 加一张吊坠特写，切回人物仍能看见发梢。石板承重时有淡纹理，旧涟漪留下，脚边光跟人走。 |

## 2　同一次回应横跨两种画面

[三镜设计片](../MJ_ref/Slideshow/S3_Corridor_v1/01b_pulse_v1/S3_door_pulse_fire_v1.mp4)用于对照美术。完整切换看[实机录像](../ForDesignScreenShot/2026-12-16_for-s3-corridor-playtest-r05/References/S3_Corridor_Playtest_R05/Corridor_R05.mp4)。从关门声开始，U1 的字心在 1080p 左上原点 (1360, 605)。切到 2.70 秒无字 01b，接 1.75 秒实机黑场，最后进入 U4。角色一直停在 x=2.70。U4 淡出后等约 0.40 秒，五处里火依次升起，相隔约 0.28 秒。松开过场按键后恢复控制。全程无需 Q，不扣资源，不提前显板。

- **颜色和图层。** [分区标注](../MJ_ref/Slideshow/S3_Corridor_v1/S3_corridor_01b_cross_pulse_r03_U3_blue_white_markup_v3.png)将胸前留近白、衣料淡蓝、背景青蓝，脸和颈部也收进冷色。[PhotoCraft 八层母版](../MJ_ref/Slideshow/S3_Corridor_v1/01b_pulse_v1/README.md)从高清 U3 重做，试色图只比色。保留森林第三镜的笔迹和透明度，光心改成里火的青白。[交接四图](unity_drop/2026-12-16_S3_Corridor_Playtest_R05/README.md)包含底图、断弧、环、星芒，峰值截图只供比对。
- **位置和时机。** 5824 × 3264 母版交点 (2864, 1656) 映到 1080p 的 (944.12, 547.94)。星芒在 0.50 秒首峰，0.98 秒再展开并只响一次，1.96 秒到 8.6 倍，累计顺时针 30°。断弧 0.92–1.40 秒。光环到 1.96 秒为 6.9 倍。1.63–2.16 秒推白。回到实景后改跟领口，先星芒、后光晕。
- **排错。** 首录房间仍亮，先查径向遮罩有没有 CanvasRenderer。脚步事件有记录但画面不见环，查 URP 2D 材质能否读取网格顶点色。两项修复后再对照[双分辨率画面](../ForDesignScreenShot/2026-12-16_for-s3-corridor-playtest-r05/References/S3_Corridor_Playtest_R05/Comparison.jpg)。触发日志不能代替画面。

## 3　脚下能站多久，就让玩家看见多久

[十二秒设计片](../ForDesignScreenShot/2026-12-16_for-s3-corridor-r04-feedback/04_ripple_v1/S3_04_ripple_v1.mp4)把四个固定点改成水纹。用实际承重碰撞体区分窄沟和宽沟，接触约 0.15 秒显出石纹和边缘，停住仍有微波，离开约 0.70 秒退去。落地只响一次。行走累计约 0.42 单位再留一个接触点，每块至多 12 处。双圈相隔 0.21 秒，寿命 0.96 和 0.95 秒，纵横半径比 0.16。以[折返局部](../ForDesignScreenShot/2026-12-16_for-s3-corridor-playtest-r05/References/S3_Corridor_Playtest_R05/Steps.jpg)判断旧圈有没有被鞋子拖走。停步、打开挎包、倒走、跳离和回来分别检查。另一块板应一直隐去。

## 4　拾簪回忆和人物校正

[三镜合成](../MJ_ref/Slideshow/S3_Hairpin_Memory_v1/preview_r03.html)沿用银簪 v3，银簪 3.5 秒，画花 3 秒，戴簪 4.2 秒。画花看笔尖和红花，戴簪看两人交谈。奥伊辛为咖啡色，妮芙依 2026-12-21 负责人确认改用 v3 浅灰褐色。原镜头绿色为旧稿，见[眼色对照](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R04/Eyes/index.html)。用金发遮住侧脸拼接痕迹，第三镜把“She liked it that way.”放在红披肩上。字幕独立保留，回到关卡用挎包验证两件物品并存。

## 7　Prompt 集增补与原文

下表逐项链接完整原文和回图。准备词保留当时的版本，能从机器人截图核对的内容另列。带签名的 Discord 直链可能过期，重发时从同一份归档图取得新链接，保留原记录。

| 目标 | 参考与原文 | 如何判断 |
|---|---|---|
| 沟壑、隐板、里火变体 | [五组准备词](S3_Corridor_Playtest_R03_MJ_2026-12-14.md) · [五张放大稿与来源](../MJ_ref/Scenes/S3_TombCorridor_v1/Playtest_R03/README.md) | 侧视时 U1 取深沟两壁，U2 留浅槽，U3 的水平顶边对齐脚底。以实机火作身份参考，两组 U3 对齐焰根，变化留在焰尖。 |
| 封门与点火 | [点火原文](../MJ_ref/Slideshow/S3_Corridor_v1/preview_r01/S3_02_MJ_prompt.txt) · [两轮八图](../MJ_ref/Slideshow/S3_Corridor_v1/compare_02.html) · [原图对照](../MJ_ref/Slideshow/S3_Corridor_v1/README.md) | U1 控门缝和透视，石廊 v7 控笔触。01:59、02:11 截图显示 16:9、V8.2、raw、s 80、sw 90。短链最终指向与任务号待核。第二轮 U3 中央黑成一块，U4 在最远一团火后仍能读出下一段路，故选 U4。 |
| 吊坠近景 | [准备词一](../MJ_ref/Slideshow/S3_Corridor_v1/S3_corridor_01b_cross_pulse_r01_discord_ready.txt) · [二](../MJ_ref/Slideshow/S3_Corridor_v1/S3_corridor_01b_cross_pulse_r02_discord_ready.txt) · [三](../MJ_ref/Slideshow/S3_Corridor_v1/S3_corridor_01b_cross_pulse_r03_discord_ready.txt) | [首轮](../MJ_ref/Slideshow/S3_Corridor_v1/S3_corridor_01b_cross_pulse_r01_grid_capture.png)布纹过重，[次轮](../MJ_ref/Slideshow/S3_Corridor_v1/S3_corridor_01b_cross_pulse_r02_grid_capture.png)线条对了却转到肩侧。[第三轮](../MJ_ref/Slideshow/S3_Corridor_v1/S3_corridor_01b_cross_pulse_r03_grid_capture.png)同图分别引导构图和笔触，选 U3。iw 1.5、s 60 来自准备稿，未见完整提交回执。 |
| 两人回忆 | [画花准备稿](../MJ_ref/Slideshow/S3_Hairpin_Memory_v1/S3_hairpin_painting_r01_discord.txt) · [戴簪准备稿](../MJ_ref/Slideshow/S3_Hairpin_Memory_v1/S3_hairpin_wearing_r01_discord.txt) · [合成与来源](../MJ_ref/Slideshow/S3_Hairpin_Memory_v1/README.md) | OP01 提供两人外观和画风。画花取 U1。戴簪用 U3 的动作、眼神和画笔，换入 U2 妮芙侧脸。局部重绘试验与最终分层合成分开留档。 |

吊坠构图的可复用写法是先约束相机 “The camera faces the pendant squarely at its own height.”，再限定 “Only the pendant tilts slightly”。只说倾斜，人物和肩膀也容易跟着转。先检查吊环、四端和投影是否可读，再合成冷光。以上判断限于本组回图。

## 附录 B　续作入口

[本轮执行单](../CommandForAgentToInitialRun/2026-12-16_S3_Corridor_Playtest_R05_Unity.md) · [原始回报](../ForDesignScreenShot/2026-12-16_for-s3-corridor-playtest-r05/S3_Corridor_Playtest_R05.md) · [接续](../STORYBOARD_RESUME.md) · [分工](../handoff.md)。图解第 7 节收录选图对照，附录 B 按页回查素材。下轮先收负责人对走跳、字幕、亮度和声音的观察，再决定调整哪一段，保留本轮原报、原图和试片。
