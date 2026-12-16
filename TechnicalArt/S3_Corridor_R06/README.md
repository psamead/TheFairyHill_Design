# S3 第一节　点光接入说明 R06

**2026-12-16　版本补记**　12 月 14 日暂存清单的 182 个路径已按文件大小与 SHA-256 复核，纳入本轮设计仓 LFS 范围。试玩已改为返场自动点火，见[R05 导读](../../ForDesignScreenShot/2026-12-16_for-s3-corridor-playtest-r05/README.md)。下文保留当次交付条件。

2026-12-14　[浏览器对照](../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-14_section1_r06/index.html) · [时序和光源位置](../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-14_section1_r06/README.md) · [S3CorridorLights.cs](S3CorridorLights.cs)

[本次保留在共享目录的媒体清单](SHARED_MEDIA_2026-12-14.tsv)按相对路径、字节数和 SHA-256 登记。此次 Git 同步不上传新 LFS 对象，单独克隆可能缺少试排图和实录。工作站按[执行单](../../CommandForAgentToInitialRun/2026-12-14_S3_Corridor_Section1_R01_Unity.md)取五图包，避免重复提交临时副本。

本目录是设计端提供的组件。已用工作站 Unity 6000.3.24f1 的 CoreModule、URP、URP 2D 及其依赖做 Roslyn 独立编译。工程的 S3 当前只有 Ch2_S3_ThresholdStory。不要挂到过门两镜、森林或 Core_Persistent。等待可操作石廊接入和 Play Mode 验证。

## 依据与挂接

核对 Assets/Editor/Chapter1/Chapter1SceneBuilder.cs。森林幸运草由图标和柔光 SpriteRenderer 组成。Niamh_Light 和铁十字用 URP Light2D.Point。S3 取幸运草的柔和边缘，用场景独立的原生点光照亮石材。

1. 组件放到可操作石廊的常驻场景节点。player 绑定角色根，entryMark 是入口初始站位的固定空节点，不能随角色或相机移动。场景配置关闭森林随身暖灯，避免 ChapterSceneLoader 同时写亮度。
2. cross 绑定独立的 360° Light2D，跟随角色手边十字锚点。fires 按从左到右绑定各火焰中心的 Light2D。只绑定本场景的新灯。组件初始化设置冷色、半径及衰减。L2 墙和 L3 地面使用能受 2D 光照的材质，核对点光的 Target Sorting Layers。检查衣裙还保留明暗层次。
3. warmRays 绑定三道暖光及配套投光精灵，保留各自原始透明度。门侧光挂门框，独立光随 L2 顶石走。开门直射、全黑遮幅、火舌动画和角色演出由关卡管理。
4. 重播时调用 ResetOpening()。黑场结束后在 1.05 秒内将 SetSeep 从 0 平滑推进到 1，跳过封门直接调用 SetSeep(1f)。待步期间不点灯。落地且有实际水平位移时调用一次 OnFirstGroundedStep()。从第一簇起每隔 0.28 秒启动下一簇火舌，和灯的索引对齐。拾簪回忆返回不重置。
5. 对照门边待步、首步后一秒、浅槽前和折返。看跟随、跳跃、前路落点、待步不亮、折返不重播。还要验证跨场景卸载后不残留点光、森林原灯不受影响。保留截图与 Console 结果。
