# 幸运草与里火 · HUD 翻转布局 R01

**R10 修订（2026-12-19）**　尚未收取的类型连后排也不显示。首次介绍关闭后再显图标；双资源都得到后沿用 R09 的前后排。新增的 [v2 大图](../../Satchel/OtherworldFire_R01/README.md)仅用于获得页。[时序](../../../../TechnicalArt/S3_CORRIDOR_DESIGN_R10_2026-12-19.md)。

**2026-12-19　R09 工作站已回传，待负责人试玩。** 草与火分别累计，只显示前排数字。里火三种火形加白芯，蓝光范围 150，后排无光无动画。暂不充能。 后排缩至 65%，不透明度 45%。R01 只供位置参考。 [设计与开发记录](../../../../TechnicalArt/S3_CORRIDOR_DESIGN_R09_2026-12-19.md) · [影片时间与数据](../../../../ForDesignScreenShot/2026-12-19_for-s3-corridor-playtest-r09/README.md) · [当前任务](../../../../STORYBOARD_RESUME.md) 以下按日期留档。

**2026-12-18　R08 已回传，待负责人验收。**　工作站已按下图在原工程演示双向翻转。草与里火独立累计，不做充能。后排左移 30、下移 27，缩至 65%、不透明度 45%。　[制作记录与提示词](../../../../TechnicalArt/S3_CORRIDOR_DESIGN_R08_2026-12-18.md)　[录像与实测](../../../../ForDesignScreenShot/2026-12-18_for-s3-corridor-playtest-r08/README.md)　[当前任务](../../../../STORYBOARD_RESUME.md) 下方保留各阶段记录。

2026-12-18　负责人布局稿，已在 Unity R08 模拟输入中复核。[手修 PSD](UI_HUD_Shamrock_OtherworldFire_R01_m.psd) · [PhotoCraft](UI_HUD_Shamrock_OtherworldFire_R01_m.pcraft) · [原尺寸预览](UI_HUD_Shamrock_OtherworldFire_R01_m.png) · [换位箭头与截图](../../../../ForDesignScreenShot/2026-12-18_for-shamrock-otherworld-fire-hud-r01/README.md) · [Word](../../../../TechnicalArt/石廊拾取_R08_里火收集与翻转计数_2026-12-18.docx) · [PDF](../../../../TechnicalArt/石廊拾取_R08_里火收集与翻转计数_2026-12-18.pdf)

## 一处显示，两份数量

幸运草留给日后购买物品，里火单独累计。沿用[幸运草 R04 的数字位置、字号与样式](../../../../TechnicalArt/STORY_CAPTIONS_AND_SHAMROCK_HUD_2026-12-04.md)。数字只跟随前方图标，翻到后方不会清空数量。

| 刚拾取 | 翻到前方 | 翻到后方 |
|---|---|---|
| 里火 | 里火恢复正常大小和亮度，显示里火数 | 幸运草缩小、变淡，不显示草数 |
| 幸运草 | 幸运草恢复原有大小和亮度，显示草数 | 里火缩小、变淡，不显示火数 |

参照箭头做前后翻转，前后图标沿弧线交换位置。手稿中的 5 是示例。连续拾取同类时只更新数字。R08 换位用时约 0.35 秒。示例核对可从 5 株幸运草、0 团里火开始，先捡一团里火显示火 1，再捡一株草显示草 6，原来的火仍保留。

## 来源

原件 `MJ_ref/otherworldfire.psd` 按负责人手稿规则改名移入。907 × 548，保留原层名 Layer 3、Layer 4、Layer 1 和全部显隐状态。Layer 4 的原始不透明度约 55%，仅记录手稿。原件移动前后 SHA-256 均为 `74EEEA79A8AF31C0BACDC8A16F21B77280400044ED1099D42B3321F3DE7063E2`。重开两种母版核对图层与合成 PNG 一致。
