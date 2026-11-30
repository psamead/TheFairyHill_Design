# 首次破障命中点的两层十字星

2026-12-01，第 4 轮。供 Unity 工作站执行、负责人看片。范围为森林首次按 Q 破障时的命中闪光，包括前面较小的形态和后面较大的形态。上一轮的[报告和原速录像](../ForDesignScreenShot/2026-12-01_for-impact-white-cross-r03/README.md)保留作对照。

## 1. 先看蓝线圈的是哪一层

先看[图 04 的轮廓](../ForDesignScreenShot/2026-12-01_for-impact-cross-r04/04_secondary_cross_outline.png)。中央金色四芒星有四个尖。在这帧里，蓝线沿左上、右上、右下、左下四串白点勾出另一枚十字。两枚十字交在同一个亮心，白臂从金色星尖之间伸出去。蓝色手绘线指示形状，游戏内仍用现有的金白光色。[图 03 的位置](../ForDesignScreenShot/2026-12-01_for-impact-cross-r04/03_secondary_cross_location.png)

## 2. 小的和后面大的都要转

在 `Ch1_S1b_ForestPath` 的首次破障命中特效里，核对 `FirstIronPulse.shader` 与当前场景实际使用的命中材质。保留金星尖端的根部宽度、渐尖轮廓和周围柔光。沿图 04 标出的另一组轴向，把白点补成从亮心伸出、向外收尖的四条细白光芒。让白十字绕亮心连续旋转，在转动中仍能分辨白臂和金色星尖。

把同一形状与转动应用到后面那个较大的十字闪光。核对它在当前演出中对应放大阶段还是单独绘制的一层，从现有实现着手。较大的十字也应能看见自己的四条白臂随亮心转动。截图只示意形状，试调先沿用原星芒的转速，让两组臂在参考帧里错开约半个星尖间距。[五帧参考](../ForDesignScreenShot/2026-12-01_for-impact-cross-r04/01_white_rays_five_frames.png) · [四帧参考](../ForDesignScreenShot/2026-12-01_for-impact-cross-r04/02_gold_star_four_frames.png)

## 3. 在原速画面里验收

从正常拾取十字架、到墙前按 Q 的入口录制。全幅保留手中十字架、来光和命中点。另从同一段录像固定裁取落点，把前面较小和后面较大的闪光都放进原速循环 GIF。检查每个形态在多个角度是否都能分清金色四个尖和其间的白十字，特别看靠来光一侧的白臂。以正常游戏画幅确认转动清楚，再用局部检查两层是否同心。

将原速 MP4 与 GIF 放入 Unity 工程 `Docs/References/Impact_Cross_Layers_R04/`，报告写入 `Docs/Impact_Cross_Layers_R04_Review.md`。注明小、大闪光各自的时间码或同帧图层位置、实际改动和编译结果。设计端收到后归档，负责人看片确认。
