# 妮芙的小挎包 · MJ 材质原图
2026-11-28，Discord 第一轮。四张下载单图均为 2048 × 2048 PNG。按画面内容与同批四宫格逐格比对，原网名、图像 UUID 和 SHA-256 见 [生成清单](generation_record.json)。本目录保存下载原件；下方 U3 与 U4 是设计端试装选择，待负责人看 Unity 实机。

| 材质与四宫格 | 试装 | 备选 |
| --- | --- | --- |
| [深褐色皮面](Leather_r01_grid.png) | [U3 左下](Satchel_Leather_MJ_r01_U3_v1.png)，暖褐底与密集细皮纹 | [U2 右上](Satchel_Leather_MJ_r01_U2_v1.png)，较暗、颗粒高光更明显 |
| [深绿色亚麻](Linen_r01_grid.png) | [U4 右下](Satchel_Linen_MJ_r01_U4_v1.png)，织纹细，适合铺在米白正文下 | [U1 左上](Satchel_Linen_MJ_r01_U1_v1.png)，横向纤维更清楚 |

Unity 与网页共用 [Satchel 目录](../../../TechArtAsset/UI/Satchel/) 中两张 1024 × 1024 RGB 导出。由对应整张原图以 Lanczos 缩小，无裁切、染色或二次生成。原型以游戏画面宽度的 32% 平铺皮面、28% 平铺内衬；金框、包沿明暗、十字架和文字独立叠加。

## Discord 提示词记录
以下保留本对话交给负责人的两条英文原词。四宫格和原图证明已生成；缺少完整 Bot 回执，模型版本、种子和实际提交全文待核。准备时采用纯文字生成，未指定版本。

**褐皮**
```text
Seamless material texture, edge-to-edge dark walnut-brown vegetable-tanned leather, viewed straight on. Supple matte hide softened by everyday handling. Fine irregular leather grain with tiny shallow pores and a few softly rubbed areas. Restrained hand-painted storybook treatment, warm umber undertones, gentle local contrast. The grain is legible at a small game UI scale. Uniform diffuse light and consistent brightness across the entire tile. --ar 1:1 --tile --raw --s 50 --no bag, straps, buckles, stitching, borders, embossing, lettering, deep cracks, glossy highlights
```

**绿布**
```text
Seamless material texture, edge-to-edge tightly woven linen dyed a deep muted pine green, viewed straight on. Fine horizontal weft threads cross a finer vertical warp, with a slight natural variation in yarn thickness. Soft matte fibers, a restrained hand-painted storybook finish. Subtle thread definition, low contrast, a calm dark surface suitable behind small ivory lettering. Fabric lies perfectly flat in uniform diffuse light, consistent brightness from edge to edge. --ar 1:1 --tile --raw --s 50 --no folds, seams, hems, embroidery, tartan, stripes, burlap, ornaments, lettering, vignette
```
