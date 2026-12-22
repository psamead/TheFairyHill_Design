# 妖精丘陵 · R09 试玩反馈与界面预览

**2026-12-20　[1–9 号原图及校验表](ROOT_ARCHIVE.md)。** R10 试玩后的[新反馈](../2026-12-20_for-s3-corridor-r10-feedback/README.md)已单独归档。

**2026-12-19　R10 已回传。** 五项反馈与[里火 v2 交互预览](fire_v2.html)均已认可。点第 6 页看[新版火焰](Fire_Card_v2.png)，第 9 页查看[滚动后的银簪](bag.png)。[执行单](../../CommandForAgentToInitialRun/2026-12-19_S3_Corridor_Playtest_R10_Unity.md) · [实测导读](../2026-12-19_for-s3-corridor-playtest-r10/README.md) · [开发过程](../../TechnicalArt/S3_CORRIDOR_DESIGN_R10_2026-12-19.md)。

[第 10 张反馈](Originals/10_fire_v1.png)指向首稿的 SVG 火焰。只在获得卡改用 [MJ 组合、光晕与双格式母版](../../TechArtAsset/UI/Satchel/OtherworldFire_R01/README.md)。[原始截图](Originals/)中 1–9 原编号保留，3b 是第二次粘贴的十字架图。首稿 [HTML](index.html) 与[九格总览](overview.png)供追溯，其中第六张已被 v2 取代。[R09 旧实测](../2026-12-19_for-s3-corridor-playtest-r09/README.md)。

点击页签或左右键查看分镜。第 9 页在绿色区域滚轮上下查看，也可拖右侧滑块或按 ↑ ↓。各场景数量取自不同示例，步骤间省略正常游玩过程。

## 本轮五项意见

| 对照截图 | 修改与复核要点 |
|---|---|
| [4 地面](Originals/4.PNG) · [5 旧背包](Originals/5.PNG) · [8 获得卡](Originals/8.PNG) | Silver Hairpin 换成现行红花短簪。以 8 的完整轮廓为准，对照 4 的拾取物，保持比例。外发光属于场景效果。 |
| [6 小图对照](Originals/6.PNG) · [7 完整样式](Originals/7.PNG) | Relics 每件保持 7 的大图、花边、标题、副标题和全文。多件纵向排列，内容溢出时在右侧显示滚动条，标题与页签固定。6 实际选中 Memories，回放行保留，若共用旧长针则同步短簪缩略图。 |
| [3 铁十字](Originals/3.PNG) · [3b 再次粘贴](Originals/3b.png) · [8 银发簪](Originals/8.PNG) | 获得卡透出当前场景，暗色半透明模糊只作用于背景，物品、边框与文字清晰。期间屏蔽角色移动，保留推进和跳过，结束后恢复控制。与 FP02 回忆插画分开。 |
| [1 村口](Originals/1.PNG) · [2 草计数](Originals/2.PNG) | 开局隐藏草图标、光晕和 0。首次拾草显示同款获得卡，关闭后才出现草 × 1。此后正常计数，不重复弹卡。 |
| [9 石廊](Originals/9.PNG) | 首收前连后排火图标也隐藏。场景点火不算收取。首收显示里世界火获得卡，关闭后火 × 1 滚至前排，已有草退后且数量不变。后续拾取沿用原滚动计数。只收集，不充能。 |

## 预览边界与素材

HTML 使用静态场景与 CSS 模糊，展示关键状态。未模拟 Unity 移动、实时着色、音效或完整翻转动画。实际接入时还需验证关闭按键不触发跳跃、跨场景不重复弹卡、连续拾取不漏计。R10 执行单采用 Shamrock、Otherworld Fire 与 Red flower。首版火焰和预览中的 HUD 小图是 SVG 示意。游戏小图沿用 R09 动态表现。草和火不列入 Relics。

- Originals 保留编号截图的逐字节副本。剪贴板村口两图对应 1、2，十字架与发簪对应 3、8，重复提交的十字架另存 3b。原编号文件仍在上级目录。
- 村口与发簪取景来自 2、4。森林取自 2026-12-16_for-s3-corridor-r04-feedback/03a_forest_before.png，石廊取自 R09 回传 Corridor_before.jpg。取景有裁切，背景不代表精确拾取帧。
- assets 中的铁十字及纹理来自 TechArtAsset/UI/Satchel，框来自 UI/Frame/R06，草来自 FX/Shamrock，红花短簪来自 TechArtAsset/Scenes/S3_TombCorridor/2026-12-18_hairpin_r06，字体来自 TechnicalArt/fonts。整个目录可离线查看。
