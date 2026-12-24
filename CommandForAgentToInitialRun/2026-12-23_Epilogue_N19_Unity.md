# N19 · 石门转场与尾声预告 · 工作站 06

《妖精丘陵》TheFairyHill2D。负责人已认可设计端 R07 中央背影 v3，并授权在 N18 实机基础上执行本轮。设计端已提供成品图、视频与现场截图。设计端这轮仅预置工作站 Docs 输入及交接入口。原 Unity 工程内实施、测试和回报由 06 负责。

## 接单

读工程 AGENTS.md、Docs/AI/CurrentHandoff.md、Docs/AI/UnityProjectContext.md、Docs/Epilogue_N18.md，核对现有 Editor、分支、现场修改和输入清单。保留 N16–18 的本地修改及原场景和 GUID。字体序列化排查已由负责人暂停，沿用现有字体材质，保护该文件。本轮无提交、Git push 或 LFS 上传授权。

工作站本机输入 I = Docs/References/Epilogue_N19_Input/。核对 transfer_manifest.json 的各文件大小和 SHA-256。Art/S5_back_v3.png 是唯一新增的运行美术，1920 × 1080，已含人物、地面修补及脚影。Review/ 内视频及截图只作对照。以共享设计目录 CommandForAgentToInitialRun/2026-12-23_Epilogue_N19_Unity.md 为唯一执行单。

回传 D = `\\Haoxi-SurfaceP\Users\Administrator\Documents\MyFlie\AsArtPortfolioTeaching\Animation_yichun\ShareWorkFolder\ForDesignScreenShot\2026-12-23_for-epilogue-n19`。接单先查 D/00_Received.md 和 D/01_Delivery.md。已交付则勿重跑，已接则续做。首次接单在 D/00_Received.md 写现场、时间与输入核对。

## 在原工程实现三处变化

1. 石廊先人回忆页（截图 9）掌心光束结束，人物、字与提示约 0.60 秒淡到完整白幕，再约 0.70 秒由白显出原石廊壁画。使用局部过渡，维持自然播放与按键回看。全程审片开头 0–5 秒是这个独立片段，随后剪到门前。实机仍按原关卡顺序触发。
2. 妮芙穿过左石门（截图 10）后，用门光内侧灰橄榄绿 #91926B 接到藤蔓谷首镜（截图 7）。约 0.5 秒覆满绿色，换场就绪后约 0.65 秒显出首镜。切场期间连续遮挡，确保没有黑帧、旧 HUD 或菜单一闪。保持现有控件释放、暂停、过门一次与 N18 音乐同步。
3. N18 红花上的两句疑问读完（截图 8），用约 0.9 秒将红花、字幕及提示淡黑。黑幕中央显示 **To be continued…**（单字符 U+2026，项目 Fondamento，淡暖米色）。黑幕共 2.7 秒，约 0.2 秒后淡字 0.5 秒，2.15 秒起淡出 0.45 秒。标题参考字号为 720p 下 49 像素，在原故事画布按比例适配。接 3.6 秒无字石阵预告，使用 Art/S5_back_v3.png 全幅等比，约 0.65 秒淡入，2.95 秒起淡黑 0.65 秒，再回可操作 MainMenu。镜内采用负责人选定的中央背影，高约画面 10%，勿叠放第二个人物。题卡和石阵按已认可预览只呈现题字或画面。保留 N18 自然播放、短按翻页、Esc 快速退出及防止按住键连跳的行为。保留门后问名悬念和原配乐，红花淡黑时收尾，新增尾声不重启曲子。

## 对照与验收

Review/Epilogue_R07_S5_v3.mp4 为 51.2 秒**剪辑对照**，不是实机新总时长。44.0 秒黑幕、46.7 秒石阵、50.3 秒回菜单。Review/S5_ending_v3.mp4 为末尾 11.2 秒。原工程在真实入口验先人回忆与回场、过门、自然播放、手翻及新题卡/石阵中 Esc，再从菜单 Start；确认菜单只返回一次、输入可用、音乐不重叠、银灰瞳与前段变调沿用既有结果。核对 1080p、720p 稳定帧及切换中间帧。用现有 Unity 播放器与运行资源实现，MP4 不作为运行演出。

回传 D/Epilogue_N19.md、D/References/Epilogue_N19/（含原速有声实机录像、时间索引、关键帧、快进/跳过结果、控制台差异、修改文件、已知问题和 Editor 交还状态）。工作站同步 Docs/Epilogue_N19.md 与本机交接。校验回传文件后写 D/01_Delivery.md，等负责人实机验收。
