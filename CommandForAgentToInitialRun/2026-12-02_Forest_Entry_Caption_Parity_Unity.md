# 入林三镜字幕与翻页提示返修

**2026-12-02 归档状态**　后续要求合入 [独立 Scene 与字幕任务](2026-12-02_Forest_Entry_Slideshow_Scene_Unity.md)，已完成。 [实机归档](../ForDesignScreenShot/2026-12-02_for-forest-entry-accepted/README.md)。下文保留派单时的记录。

**2026-12-02 · 当前执行入口**　[入林三镜独立 Scene 与字幕返修合并单](2026-12-02_Forest_Entry_Slideshow_Scene_Unity.md)。待工作站实施及实机回报。

2026-12-02 · TheFairyHill2D 工作站接单。基线为已实机回报的[入林 v6](2026-12-01_Forest_Entry_v6_Unity.md)。负责人要求三页字色、透明度、投影及跳过提示与序章一致。按[制作规则](../TechnicalArt/SLIDESHOW_PRODUCTION_RULES.md)与[对照图](../ForDesignScreenShot/2026-12-02_for-forest-entry-caption-style/README.md)实施。

先读工程 AGENTS.md，核查现有未提交改动。在 Assets/_Project/Scripts/Gameplay/OpeningSequencePlayer.cs 中检查逐页设色和 ApplyStorybookLayout。入林分支现覆写色为 #FCEFD0、下衬为黑色 18%，并执行 pageLabel.gameObject.SetActive(false)。让入林复用序章的稳定态字色、alpha、下衬和可见提示，消除这些独立覆写。核对入林共用的 Caption Group 和父层 alpha，以及淡化后的最终可见性。保留 v6 已排好的字号、2/2/3 行、位置、1080p 下 72 px 基线间距、原有图片及 0.4 秒淡化。此前 v6 派单中的独立字色和投影由本轮规则更新。

从村门进森林，对照序章 OP02，按规则留两个分辨率的稳定截图。自然播完一次，手动翻过末页一次，另在叠化中按 Esc，核对提示文字、淡变、HUD 及唯一一次输入恢复，抽查首次十字光前故事仍可翻页与跳过。把脚本编译、Console、实际输入方式和证据写入工程 Docs/Forest_Entry_Caption_Parity_Review.md，截图与实录放 Docs/References/Forest_Entry_Caption_Parity/。待工作站回报及负责人复看。
