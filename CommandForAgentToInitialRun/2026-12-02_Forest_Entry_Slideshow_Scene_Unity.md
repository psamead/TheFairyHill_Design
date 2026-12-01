# 入林三镜独立 Scene、字幕与翻页提示返修

**2026-12-02 归档状态**　本单工作站已实测，负责人已确认完成。 [实机归档](../ForDesignScreenShot/2026-12-02_for-forest-entry-accepted/README.md)。下文保留派单时的记录。

2026-12-02 · TheFairyHill2D 工作站接单。基线为已实机回报的[入林 v6](2026-12-01_Forest_Entry_v6_Unity.md)。负责人要求三页字色、透明度、投影及跳过提示与序章一致。按[制作规则](../TechnicalArt/SLIDESHOW_PRODUCTION_RULES.md)与[对照图](../ForDesignScreenShot/2026-12-02_for-forest-entry-caption-style/README.md)实施。

先读工程 AGENTS.md，核查现有未提交改动。在 Assets/_Project/Scripts/Gameplay/OpeningSequencePlayer.cs 中检查逐页设色和 ApplyStorybookLayout。入林分支现覆写色为 #FCEFD0、下衬为黑色 18%，并执行 pageLabel.gameObject.SetActive(false)。让入林复用序章的稳定态字色、alpha、下衬和可见提示，消除这些独立覆写。核对入林共用的 Caption Group 和父层 alpha，以及淡化后的最终可见性。保留 v6 已排好的字号、2/2/3 行、位置、1080p 下 72 px 基线间距、原有图片及 0.4 秒淡化。此前 v6 派单中的独立字色和投影由本轮规则更新。

从村门进森林，对照序章 OP02，按规则留两个分辨率的稳定截图。自然播完一次，手动翻过末页一次，另在叠化中按 Esc，核对提示文字、淡变、HUD 及唯一一次输入恢复，抽查首次十字光前故事仍可翻页与跳过。把脚本编译、Console、实际输入方式和证据写入工程 Docs/Forest_Entry_Caption_Parity_Review.md，截图与实录放 Docs/References/Forest_Entry_Caption_Parity/。待工作站回报及负责人复看。

## 本轮场景迁移

此单合并前一份字幕返修。已做部分核对后接续。图例见[负责人场景标注](../ForDesignScreenShot/2026-12-02_for-forest-entry-scene/README.md)。

在 Assets/Scenes 建立 Ch1_S1b_ForestEntryStory.unity，按 ch1_S0_prologue 的方式保存可编辑的故事播放器层级，并绑定 ForestEntryV6。把该 Scene 加入实际启用的构建场景列表。当前 ChapterSceneLoader 将自己的 gameObject.scene 传给 PlayInLevel，导致故事根位于 Core_Persistent。改为在村门转场的既有加载遮画中 additive 加载独立故事 Scene，取得其中唯一的播放器，等森林与画面就绪后启动。确认播放器初始化与自动 Start 的时机，防止重复实例或首镜计时提前。森林、妮芙、环境声、相机、EventSystem 与已有状态沿用现有实例。保持 Q 首发故事的独立触发点及挂起的同一次出射。

按上文三条真实路线验收。检查播放中 Hierarchy：独立场景可见，播放器、Story Pages、操作提示和淡化层均属该 Scene，Core 无重复故事根。退场只卸载本段 Scene；回到同一森林入口，HUD、输入、环境声各恢复一次。保留首镜与序章对版图、展开 Hierarchy 的截图、退场后的场景列表和原速录像；共用上文同一报告，注明实际 .unity 路径与构建登记。当前为设计端派单，工作站负责创建、编译与实机验收。
