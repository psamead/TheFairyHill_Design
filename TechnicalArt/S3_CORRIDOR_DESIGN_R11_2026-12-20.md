# 石廊的冷光、红花与回忆选择

**2026-12-20　负责人确认 R11 五项无问题。** [第二节设计试排](../StoryDesign/S3_SECTION2_R01_2026-12-20.md)。下方为 R11 当日实现与证据。

**2026-12-20　负责人确认 R11 五项无问题。** 适用于《妖精丘陵》原工程 Ch2_S3_TombCorridor。给关卡、美术、界面、测试与接手 Agent。R10 已改背包用图，R11 才改地面银簪。当前实机改动留在工作站本地。

[设计图解 PDF](石廊字幕与银簪_设计图解_R11_2026-12-20.pdf) · [Word](石廊字幕与银簪_设计图解_R11_2026-12-20.docx) · [开发过程 PDF](石廊字幕与银簪_开发过程_R11_2026-12-20.pdf) · [Word](石廊字幕与银簪_开发过程_R11_2026-12-20.docx)

[七张编号原图](../ForDesignScreenShot/2026-12-20_for-s3-corridor-r10-feedback/ROOT_ARCHIVE.md) · [全部反馈和局部](../ForDesignScreenShot/2026-12-20_for-s3-corridor-r10-feedback/README.md) · [执行单，已完成](../CommandForAgentToInitialRun/2026-12-20_S3_Corridor_Playtest_R11_Unity.md) · [报告和看片时间](../ForDesignScreenShot/2026-12-20_for-s3-corridor-playtest-r11/README.md) · [运行日志](../ForDesignScreenShot/2026-12-20_for-s3-corridor-playtest-r11/References/S3_Corridor_Playtest_R11/R11.txt) · [改动清单](../ForDesignScreenShot/2026-12-20_for-s3-corridor-playtest-r11/References/S3_Corridor_Playtest_R11/Changes.csv)

## 1. 先看见发光，再认出朋友的东西

“glow” 是负责人确认的原文。铁十字在森林和石廊各有一次呼应，沿用同一种浅底墨字。把一句话分在金属两侧，下一镜把字放去左侧暗壁，读者的视线从胸前移向石廊深处。拾起发簪后，先看短了一片的花瓣，再看到妮芙为朋友画簪，最后才见奥伊芯戴着它。

| 反馈 | R11 实际选择 | 复核位置 |
|---|---|---|
| 10、11 冷光 | 图 10 仅供暖光样式对照。图 11 的两段文字向内靠，内缘 44% 和 52%，基线由试排 77% 改为距顶 76%，避开领口。 | [特写 21.86 秒](../ForDesignScreenShot/2026-12-20_for-s3-corridor-playtest-r11/References/S3_Corridor_Playtest_R11/Cold.jpg) |
| 15 亮火 | 文字中心距左 24%、距顶 53%，保持 42 号、4 秒和原提示。里火只收集，不充能。 | [石壁 28.43 秒](../ForDesignScreenShot/2026-12-20_for-s3-corridor-playtest-r11/References/S3_Corridor_Playtest_R11/Stones.jpg) |
| 12 地面 | 旧横版留档。独立大花短簪做视觉子物件，顺时针 71°，缩放 0.53，暖闪同级，局部坐标 (1.11, 0.38)。交互根 (23.8, −0.223) 不旋转，范围 1.4 不变。 | [原倍率 42.09 秒](../ForDesignScreenShot/2026-12-20_for-s3-corridor-playtest-r11/References/S3_Corridor_Playtest_R11/Ground.jpg) |
| 16、17 首播和回放 | HM02 “I made it for her.” 由试排 23% / 77% 调到 21% / 75%，留在斗篷上。HM03 “She liked it that way.” 原位。两页正文 45 号，右下提示 20 号。HM01 仍为 44 号和居中 23 号提示。 | 首播 47.77、51.38 秒，回放 64.33、67.75 秒 |
| 13 回忆列表 | 焦点先回页签。静止指针忽略。两行初入 0.00，主动选择 0.17，其余 0.00。悬停移出清空，回放可留在银簪，重开清空。 | 57.53–74.55 秒 |

## 2. 开发时怎样定位

S3_corridor_01b_U3_cold_v1 是独立插入镜头，日志仍显示页码 0。TombCorridorSequence 通过 S3ColdPulse 使用原字幕和临时同级文字，借 FirstIronPulseStory 的 FP03 字体和 OpeningSequencePlayer 的材质配方。白闪峰值组透明度为零，随后撤掉额外文字并恢复字体。首播与 S3_HairpinReplay 的两帧都要复查。TombCorridorBuilder 同步布局和地面对象。

SatchelPages、RelicSatchel 与 MemoryButton 统一用 EventSystem 当前选择。不要给未选行留半透明填色。用无位移鼠标事件、向下、移动到另一行、向上、移出分别验证。回忆页只控制播放，遗物页继续使用 R10 滚动布局。

## 3. 美术来源与 Prompt 经验

[原单体](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-18_hairpin_r06/S3_Oisin_hairpin_r06_composite_v1.png) · [各版分工](../TechArtAsset/Scenes/S3_TombCorridor/2026-12-18_hairpin_r06/README.md)。工作站改动清单中的新图与该源文件 SHA-256 均为 013609F3732C207D8FBE4CFDF64268F0A50B8D955C97F9D5E05A656460AEC14F。新 Sprite GUID 为 769bc314568dda6438e6a0df58c0d148。地面选图由设计端根据存档判断，负责人已认可。背包与获得卡沿用 HM01 横版，HM02、HM03 沿用手修构图。

本轮没有生成图片或向 MJ 提交提示词。把图 10 写成样式参考、图 11 写成排字位置、图 12 写成待替换对象，再列明真正提供轮廓的独立透明图。不要让生成工具把标线、英文或发光烘进底图。可复用的准备句法和使用边界见[提示词记录](../MIDJOURNEY_PROJECT_LESSONS.md)。

## 4. 交接与验收

[接单](../ForDesignScreenShot/2026-12-20_for-s3-corridor-playtest-r11/00_Received.md)于 11:31:24，17 项输入、13 项基线一致。工作站原工程模拟输入两种分辨率，已回传[正式交付](../ForDesignScreenShot/2026-12-20_for-s3-corridor-playtest-r11/01_Delivery.md)。设计端检查文件、音视频解码、日志和关键帧，负责人看完确认五项无问题。未另留真实键鼠或听感单项测试记录。main 5b38480 是工作站记录的基础提交，不含本地 R10 / R11 修改。无提交、推送或 LFS 操作。不要重复派单。

两册 Word 与同名 PDF 对应，设计册 5 页，开发册 4 页。原图来自上述反馈及工作站回传，图注说明局部与全帧。Word 与 LibreOffice 分别导出逐页核过，标题、章标题和正文实查微软雅黑。交付 PDF 取 Word 导出。后续见[接续入口](../STORYBOARD_RESUME.md)。
