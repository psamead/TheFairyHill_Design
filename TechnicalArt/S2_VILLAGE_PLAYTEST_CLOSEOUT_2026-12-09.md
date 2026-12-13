# 村庄提示与丘陵古墓入口开发记录

**12 月 12 日续记**　本文留存 R04–R08 的原始时序。鞋印时长、读石姿势及过门后两镜以 [R09–R10 开发记录](S2_PLAYTEST_R09_R10_DEVELOPMENT_2026-12-12.md)和 [S3 记录](S3_THRESHOLD_STORY_DEVELOPMENT_2026-12-12.md)为准。

2026-12-09。负责人已试玩本次村庄修订，反馈「改完这一版没什么问题」。古墓入口的图文线索与三叶草也分别收到试玩确认。本页记录设计调整、工作站实测和下一段剧情的起点。

[三页试玩图解](村庄与古墓入口_线索采集与试玩收尾_2026-12-09.docx)　[六段连续实机录像与对照图](../ForDesignScreenShot/2026-12-09_playtest_closeout/README.md)　[工作站任务时间线](../CommandForAgentToInitialRun/README.md)

## 从静态构图到可走的坡面

远山树形从照片般的碎边和卡通圆冠，收为稀疏、低对比的淡绿平涂笔触。场景中景加一道连续灌木；路沿草丛与镜头前的大草分层布置。前景左右要留出镜头移动时露出的宽度。静态合成用于看疏密，移动录像用于看视差和端点。洞外定下《Under the Cold Canopy》，洞内石廊预备《Threshold of the Cairn》。源材、试听循环及 Unity 投递版按用途分开保存。

R04 以靴底接触路面的橘线检查入口平地、坡中和坡顶。工作站复核靴底误差约 1–2 像素，并往返走跑、在坡上主动起跳。普通上下坡连续播放走跑，真正起跳仍有起跳与落地动作。用同一条路线做两种操作，才能分辨是碰撞高度偏了，还是动作在坡上切换。

## 调查线索如何开门

1. 按 E 查看石面的三旋纹，写入第一条 Note，鞋印显现，开放鞋印调查。
2. 在鞋印旁按 E，先出现 “Small shoeprints lead inside.”。地上七枚印迹闪金光约一秒，随后妮芙双脚着地，低头、上身前俯查看。动作结束写入第二条 Note。
3. 墓门读取两项已完成的调查。反复调查不会重复添加记录；玩家可以直接到门口，也可以先打开挎包回看。当前试玩在越过门槛后结束。

R05 将两小块路边草局部上移，露出脚印。误按 Q 时，说明在原 E 提示的高度显示约一秒。时间到后，按角色此刻的位置恢复适用提示。半透明底色收在金框内。R06 将贴地动作改成站姿俯身，并修复 Relics 与 Settings 的编结金框。R07 的 Note 每行左图右文，两张 4∶3 图片裁自正式场景，采用与内衬外框相同的细金线。工作站录像记录了提示出现、约 0.999 秒金光和约 2.401 秒的俯身调查；反向接近时也检查了金光。

## 三叶草怎样累计

R08 在刻石前放置四枚三叶草，沿用前两关的吸入和金色粒子。录像从森林拾取后带入 4 枚，在古墓入口依次收到 5、6、7、8 枚。只拾两枚再进关，已领取的点继续保持已领；漏掉一枚仍可调查并过门。本轮验证的是同一次冒险的跨场景余额和拾取点去重。跨启动读档、装备或魔法交易留到对应系统设计阶段。

## 为什么村门两句文字现在对齐

“Press E to push open the gate” 是靠近门时的操作提示，“The gate swings open.” 是按键后的限时结果。旧版由两个 HUD 框各自定位。修订后，村庄的结果框读取当前操作框的锚点与偏移，两个框按先后占用同一行。结果消失时再根据角色位置决定显示什么。切场时撤销借用的布局。

| 工作站 Play Mode 检查 | 结果 |
| --- | --- |
| 1920 × 1080，门前／门后 | 两框中心均距底边 85.00 px |
| 1280 × 720，门前／门后 | 两框中心均距底边 56.67 px |
| 11,374 次村庄更新 | 两框同时显示 0 次 |
| 跨场复查，1920 × 1080 | 森林 Q 提示 180 px，古墓交互提示 216 px；回村恢复 85 px |

开门结果期间离场也复查了门音效协程。最后一轮编辑器通过编译，新增 Console 消息为账户服务警告。工作站报告写作时还在等负责人目检，随后负责人试玩确认了本版。验证范围为上述编辑器路线与分辨率，独立构建和其它宽高比仍待实测。

## 下一次设计从哪里开始

建议接第二章 S3 墓内石廊，先画清玩家跨过门槛后落在哪里、第一眼看见什么、何时能行走、最先可以调查什么，以及洞外音乐怎样交给洞内循环。S2 的两条笔记和已收集余额是进入时的既有状态。S3 已备有 58.20 秒循环音乐，尚无从本轮实机确认的可玩石廊。旧大纲的发簪和「首次闪光」应与森林中已发生的 Iron Pulse 演出核对后，再定石廊的叙事作用。[实施计划](../DEMO_IMPLEMENTATION_PLAN.md)与[故事设定](../STORY_BIBLE.md)供核对。

## 几次提示词调整留下的可复用做法

先用构图参考指定树群的位置与间距，另用风格参考指定笔触。远景要的是淡绿、低反差、略带倾斜的整块树形；写入单叶、细枝或照片细节会把生成方向带回写实。垂直的收笔与疏密变化能保留辨识度。路边矮植和前景长草分别出图，分别描述高度、朝向、完整轮廓与抠图所需的空隙。以下保留本轮六份实际 MJ 提示词，链接省略短期签名参数。

### S2_crest_flat_extension_r01

~~~text
Side-on orthographic background plate for the crest of a low Irish grassy hill at dusk. At the left edge a pale ochre footpath finishes a gentle climb, then runs level for the remaining four fifths of the image. The level tread sits three quarters down the frame and exits cleanly at the right edge. An open shoulder of warm olive turf behind it catches the last golden light. A thin dusty mauve ridge is visible beyond, under a straw-green sky. Broad flat gouache strokes follow the curve onto the crest; a few dry ink marks pick out the lip of the earth. Keep the right half open for joining the next painted panel. --ar 12:5 --sref https://cdn.discordapp.com/attachments/1556337295244926996/1579016150703153182/x0NbwXa0KK8BAAAAABJRU5ErkJggg.png --sw 160 --no people, footprints, monuments, doors, masonry, cliffs, stairs, lettering, vanishing point
~~~

### S2_entry_flat_extension_r01

~~~text
Side-on orthographic background plate for a hand-painted Irish hillside adventure at dusk. A long level stretch of pale ochre packed earth crosses the frame from edge to edge, three quarters down the image. At the far left a few thin oak shadows fall across the trail. Toward the right the shadows open onto sunlit earth; the trail stays level all the way to the right edge. Short moss-green turf behind the path, low dusty mauve ridges, a broad straw-green sky. Wide quiet framing. Matte gouache, long tapered strokes on the earth, sparse broken ink on the nearest grass. --ar 12:5 --sref https://cdn.discordapp.com/attachments/1556337295244926996/1579016150703153182/x0NbwXa0KK8BAAAAABJRU5ErkJggg.png --sw 160 --no people, footprints, buildings, tombs, standing stones, fences, lettering, vanishing point
~~~

### S2_L2_treeline_r01

~~~text
Side elevation of a distant Irish hedgerow at dusk, a wide row of small wind-shaped trees forming three loose islands with low gaps between them. Uneven rounded crowns, short trunks disappearing into the hedge, soft silhouettes painted in dusty grey olive and muted mauve. Two broad matte gouache tones, low contrast, edges defined by colour. Keep the entire treeline visible with clear space above and below on a plain neutral grey backdrop for extraction. --ar 4:1 --sref https://cdn.discordapp.com/attachments/1556337295244926996/1579016150703153182/x0NbwXa0KK8BAAAAABJRU5ErkJggg.png --sw 160 --no black outlines, individual leaves, foreground grass, hills, buildings, lettering
~~~

### S2_L2_treeline_r03

~~~text
Side elevation of three loose groups of small Irish hillside trees for a layered 2D game background. Frame the trees as the subject, with wide gaps between groups, all crowns and bases visible against a plain light grey backdrop. Paint each group with a broad sweep of dusty mauve gouache. Lay two or three overlapping strokes of warm grey and muted olive across the crowns, close in value. Let the flat brush turn and lift at the ends, leaving a few slender tapered marks in the local paint colour. The outer edge follows the paint itself. Low clustered crowns, short trunks partly lost in the hedge. Quiet dusk light, matte opaque paint. --ar 4:1 --sref https://media.discordapp.net/attachments/1556337295244926996/1579202715538690049/9eP33xndc45revyfwELX0SxsD3NTQAAAABJRU5ErkJggg.png --sw 160 --no black outlines, pen hatching, vector graphics, detailed leaves, mountains, landscape panorama, lettering
~~~

### S2_L3_verge_r01

~~~text
Side view of three separate patches of low Irish roadside vegetation for a hand-painted game: a short mossy grass tuft, a squat rounded heather bush, and a loose mix of both. Ankle-high shapes, spreading sideways, muted olive and ochre gouache, small warm touches on the upper planes, a few broken ink strokes near the base. Each patch sits on the same baseline, fully visible with generous empty space between patches. Plain neutral grey backdrop for sprite cutouts. --ar 3:1 --sref https://cdn.discordapp.com/attachments/1556337295244926996/1579016150703153182/x0NbwXa0KK8BAAAAABJRU5ErkJggg.png --sw 160 --no flowers, tall stems, rocks, cast shadows, scenery, lettering
~~~

### S2_L4_foregrass_r01

~~~text
Three separate clumps of tall windswept meadow grass for the extreme foreground of a hand-painted Irish hillside platform game. Side elevation, seen at boot height. Each clump grows from one solid dark olive base. A few broad blades lean in one direction, with tapered dry-brush tips and one muted straw rim catching dusk light. Vary their heights and give each clump a distinct silhouette. Wide gaps between clumps, all tips in frame, plain neutral grey backdrop for cutting out sprites. --ar 3:1 --sref https://cdn.discordapp.com/attachments/1556337295244926996/1579016150703153182/x0NbwXa0KK8BAAAAABJRU5ErkJggg.png --sw 160 --no soil strip, horizon, scenery, flowers, fine hatching, lettering
~~~
