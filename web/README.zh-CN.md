# Andon · 试印及组装指南

[English](README.md) · [香港粵語](README.yue-HK.md) · [繁體中文](README.zh-HK.md) · **简体中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[打开设计器](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#JcJVRUsKUeAhaM1lA) · [组装](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#build) · [README](../README.zh-CN.md) · [▶ 3D 组装演示 · 默认款](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=zh-CN)

[▶ LED · 120 × 120 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=zh-CN&step=seat#JcJVRUsKUeAhaM1lA) · [▶ LED · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=zh-CN&step=seat#JcJFfaNkI2uhaM1Ct) · [LED 120 · STL](../docs/samples/andon-led-under-120.zip)

[▶ E27 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=zh-CN#JcKFfsf2hq-v2T7alld) · [▶ E14 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=zh-CN#JcLFf6fgP60Xp7m3l5a)

[♫ 木格栅配乐动画 · 40 s](https://ondondon.github.io/design-soul-lamps/showcase/?v=22&lang=zh-CN) · [木框试片 · STL](https://ondondon.github.io/design-soul-lamps/samples/wood-v19.zip?lang=zh-CN) · [錦鯉躍龍門 V8 · STL + SVG](https://ondondon.github.io/design-soul-lamps/samples/dragon-gate-v8.zip?lang=zh-CN)

**第 17 版 · 11 × 11 mm 侧柱、脚柱和柱头对齐。请更换第 16 版的横木、滑槽柱及选配顶盖。罩片和格栅可沿用。布纹仅供预览。**

> [!WARNING]
> 仅供断电试装。尚未实物试印，也未测试稳定性、承重、耐热或电气安全。没有走线槽、电气固定件或锁扣。移动时请托住底部。

重置后为敞口顶、四块素面罩板、四面稀疏的墨黑回角格栅和 Bambu LED 托板。框体为 120 × 120 × 256 mm，横木每端伸出 13.8 mm，总尺寸为 **144 × 144 × 280 mm**。

木框默认打印木纹凹槽，STL 和 3MF 的凹槽最深 0.4 mm。在「木框表面」选「平面」可取消凹槽。STEP 保留平面，两款榫位尺寸相同。 木纹沿每根木条的长度延伸，横梁呈横纹，立柱呈竖纹。 横梁顶面有顺纹，柱头有年轮。按文件方向打印，X 槽朝上，木纹版 Y 槽朝下。向下的槽口从底板加支撑，检查柱头和顶框榫孔桥接。

[木纹凹槽](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#JcJVRUsKUeAhaM1lA) · [平面](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#FJcJVRUsKUeAhaM1_c)

**木框试片 · ↑** 仅含木框，每件只有朝上的一面有纹。按文件方向打印，槽柱下方需从底板添加支撑。检查榫孔桥接，组装时将纹面朝外。

<p align="center">
<img src="../images/andon-ink-build.jpg" alt="零件" width="45%">
<img src="../images/andon-ink-inside.jpg" alt="灯座托板" width="45%">
</p>

## 1 · 试装与间隙

先设置宽、深、高和底框顶面到灯罩下沿的间距。罩板至少保留 24 mm 高度。先下载试装件。整套使用相同间隙，默认**每侧 0.1 mm**，可调范围 −0.1–0.5 mm。例如 9 mm 方柱搭配 9.2 mm 方槽。

> ⚠ 默认每边 0.1 mm，请勿随意更改。负数会使零件重叠，零值无余量，过大可能松脱。请先试印。

### 出头榫架

V19 · `cross-rail-x.stl` × 1 · `cross-rail-y.stl` × 1 · `foot.stl` × 1 · `top-cap.stl` × 1 · `square-key.stl` × 1

打印两根试装横梁、两个端块和一根方榫。方榫插入底脚，X 槽朝上、Y 槽朝下，十字搭接后盖上另一端块。应能直接拔出，无需扭转。

### 平框

`socket.stl` · `short-post.stl`

角槽朝上、短柱平放打印，试插 4 mm 深的角槽。木纹顶框槽朝下，平面顶框槽朝上。

### 四片平印

`dual-track-post.stl` · `shade-strip.stl` · `grille-strip.stl`

试印双槽短柱，将罩片小样插入内槽，格栅小样插入外槽。

## 2 · 零件 · 49

展开“预计打印时间”可查看各类零件的小计。组装清单每行已包括所有副本。 [PrusaSlicer ↗](print-time.md)

下表是默认款每个文件的打印总数。更改设计后，请按新 ZIP 内的清单打印。试装件另计。

| 零件 | 文件 | 打印数量 |
|---|---|---:|
| 前后横木 | `beam-x-print-6.stl` | 6 |
| 侧横木 | `beam-y-print-6.stl` | 6 |
| 脚座 | `foot-print-4.stl` | 4 |
| 柱头 | `top-cap-print-4.stl` | 4 |
| 下短柱 | `short-post-print-4.stl` | 4 |
| 导槽柱 | `guide-post-print-4.stl` | 4 |
| 方榫 | `square-key-print-8.stl` | 8 |
| 方榫 | `middle-pin-21.4-print-4.stl` | 4 |
| 前罩片 | `shade-front.stl` | 1 |
| 右罩片 | `shade-right.stl` | 1 |
| 后罩片 | `shade-back.stl` | 1 |
| 左罩片 | `shade-left.stl` | 1 |
| 前后格栅 | `grille-front-print-2.stl` | 2 |
| 左右格栅 | `grille-side-print-2.stl` | 2 |
| 横木下托板 | `adapter-bambu.stl` | 1 |

横梁顶面有顺纹，柱头有年轮。按文件方向打印，X 槽朝上，木纹版 Y 槽朝下。向下的槽口从底板加支撑，检查柱头和顶框榫孔桥接。

## 3 · 灯罩与顶片

### 四片平印

前后左右四块罩片分开打印，平滑面贴打印板。请配套使用新版双槽角柱。

竹帘 · 障子格 · 菱纹 · 直坑 · 横坑 · 素面 · [凹凸布纹](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#JcJVRYRiWwp7MC-dz6nOof)

经纬纹交错，凸起 0.4 mm。平滑背面贴打印板，布纹向上。从素面切换时请改用配套宽槽柱。 [▶ 3D](https://ondondon.github.io/design-soul-lamps/assembly/?v=24&lang=zh-CN#JcJVRYRiWwp7MC-dz6nOof) · [40 × 40 mm · STL](../docs/samples/andon-weave-40.zip)

建议先试印一块短罩板。内壁平滑，三档疏密均按完整图案排列。壁厚设为 1 mm 时，浮雕最高处可达 1.4 mm。总厚度变化后应重新打印配套角柱。

### [螺旋花瓶](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#vase)

Bambu Studio · `shade-vase-test-10mm-spiral-only.stl` → `shade-vase-spiral-only.stl`

10 mm 高试圈需单独一盘，用与罩筒相同的花瓶设置试印。 实心外形的 shade-vase STL 需单独一盘竖直打印。启用「螺旋花瓶」，单墙，顶底层数设为 0、填充 0%、关闭支撑，外墙线宽 0.45 mm。切片预览应为上下通空的连续单壁。其余零件用普通模式。

使用配套单槽柱。罩筒从立柱之间放入，槽位只安装格栅。尺寸不变可沿用框架和托板。选配顶片用普通模式打印，光滑面朝下，最后将定位边朝下放入顶框。总高增加 1.2 mm。

## 4 · 灯座托板

[Bambu LED](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#e27) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#e14)

底部保持通空，托板随灯罩下沿升降。透视图中的虚线表示罩边。先试印独立托环，组装时改用完整托板。

### [Bambu LED Lamp Kit 001](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#claws) · [MH001 CAD](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_3d_model.zip?v=1936767539)

`bambu-4claw-test-only.stl` → `adapter-bambu.stl`

**LED · 横木下托板**　下短柱 9.4 mm × 4 → 方榫 21.4 mm × 4 → 横木下托板 2.4 mm · 卡爪朝上，四角方孔套在中层方榫上，再装四根横木。LED 仅供断电试装。 默认 8 mm 灯盘比横木顶低 3 mm。请使用同一打印包内的短柱和方榫。

四爪托环 · LED Ø59.6 × 8 mm · 爪内距 Ø59.80 mm · 中心孔 Ø51.6 mm · 平放打印，四爪朝上。测量外径和底面至外缘顶部的高度。断电试装，电线放在两爪之间。过紧或夹线时请停止。

### Creative Cables · [E27](https://www.creative-cables.com/products/kit-socket-e27-in-thermoplastic-with-double-ring-for-lampshade-white) · [E14](https://www.creative-cables.co.uk/products/socket-kit-e14-in-thermoplastic-with-double-ring-for-lampshade-white)

榫接四片罩的宽度、深度、柱宽及底部留空会联动 A 款四臂和脚座，孔径及升高 60 mm 保持不变。请在设计器点击 A 款下载配套 STL。下方固定包仅适用于默认 120 × 120 mm 木框。

**A · 160 × 130 mm**　[E27](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=zh-CN#JcKFfsf2hq-v2T7alld) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=zh-CN#JcLFf6fgP60Xp7m3l5a)

**A · 120 × 120 mm · +60 mm · 2.4 mm**　[E27 Ø40.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=zh-CN#JcKVRaXrtC4w2T7alFI) · [E14 Ø28.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=zh-CN#JcLVRQWF_i6Xp7m3lDP)

圆托连四臂倒置一体打印，另印四个脚座。脚座套在横木下的 21.4 mm 中层方榫，长方孔朝内。装好横木再插入四臂，插深 7.6 mm。无防拔锁，仅供断电试拼。

[E27 STL + 3MF](../docs/samples/andon-a60-e27.zip) · [E14 STL + 3MF](../docs/samples/andon-a60-e14.zip)

#### 齐平框、花瓶罩及旧孔径

圆座有四根斜臂，四个末端需放稳在角柱托位。仅供断电试装。

四臂架高圆座倒置打印。面板厚 3 mm，E27 和 E14 暂定开孔分别为 40.5 和 29.5 mm。从座口量到灯泡顶端，预览分别假设露出 60 和 44 mm。预留的 2 mm 仅用于几何检查。请测量实物，打印文件不包含灯具五金。

## 5 · 木色格栅

[鲤鱼跃龙门](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#P14JclBQAy-M9F1.j0.k0.l0.m06N) · [月夜富士](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#P24JclBQAy-M9F1.10.10Zc)

点图单独编辑每面。局部检查会估算细线、窄孔及浮件。点选位置可下载带 2 mm 边框的原大试片。月夜款用四片平印罩片做出 0.4 mm 厚度差，请先试印確認透光效果。

[青海波](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#S5JclBQUsKUeAhaM16M) · [樱花青海波](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#SaJclBQUsKUeAhaM1Ad) · [樱花枝](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#SfJclBQUsKUeAhaM1iP) · [回角](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#lattice) · [麻叶纹](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#K8759mz)

[01 锦鲤](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-CN#W9JclBQUsKUeAhaM1US) · [02 云雷龙](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-CN#WiJclBQUsKUeAhaM1Aq) · [03 猛虎](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-CN#WrJclBQUsKUeAhaM192) · [04 般若](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-CN#WAJclBQUsKUeAhaM1Gc) · [05 凤凰](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-CN#WJJclBQUsKUeAhaM1-e) · [06 白蛇](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-CN#WSJclBQUsKUeAhaM1Yp) · [07 九尾狐](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-CN#W_JclBQUsKUeAhaM1uB)

**和彫 · 格栅比例锁定，宽度或深度随高度调整。 97.4 ∶ 215.9** · 疏密及条宽设置不会改动和彫图案。缩小后请在切片预览检查细线。

可选四面同款或分开设置前后、左右两组。可跟随框架颜色、另选木色或移除格栅。格栅厚 2 mm，四面共用条宽，范围 1.2–4.8 mm，短罩另有限制。麻叶纹可点选三角格编辑，改变格数前请先复制链接。

每层每款格栅平印两件。麻叶线宽为条宽的 60%。

切片时放大检查花瓣、枝条和波纹接点。曲线最小设计线宽约 1 mm。纤维和灯光仅供预览，浮雕和格栅镂空会保留在模型中。

## 6 · 组装

### 出头榫架

每圈横梁需要两根 X、两根 Y 和四根方榫。相邻两层共用一圈横梁，各层重复同款格栅。

**LED · 120 × 120 mm**

1. 四个脚座插入方榫，先套上 X 横木（槽向上），再套上 Y 横木（槽向下）。
2. 下短柱 9.4 mm × 4 → 方榫 21.4 mm × 4 → 横木下托板 2.4 mm · 卡爪朝上，四角方孔套在中层方榫上，再装四根横木。LED 仅供断电试装。
3. X × 2 ↑ → Y × 2 ↓ → 四爪托环 · LED Ø59.6 × 8 mm · 爪内距 Ø59.80 mm · 中心孔 Ø51.6 mm · 平放打印，四爪朝上。测量外径和底面至外缘顶部的高度。断电试装，电线放在两爪之间。过紧或夹线时请停止。
4. 导槽柱 × 4
5. 四块罩片从上方插入内槽，纹理朝外。外槽留给格栅。
6. 先对准格栅两边的柱槽，再由上滑到底。
7. 顶部重复十字搭接，装上四个柱头。从顶部拆卸。
8. **可选顶片** · `shade-lid.stl` · 顶片定位边朝下放在柱头之间。

### 大型分段

[示例 · 201 × 201 × 616 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#M37VK87nTVvHoBK2tU) · [136 × 136 × 256 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#K8759mz)

预留裙边和夹具空间后再选可用打印尺寸。框高最高 960 mm，分成等高段。横梁不分段，宽度与深度均要容纳每端 7.8–17.8 mm 的伸出部分。

罩身层数・自下而上重复横木、方榫、导槽柱和罩片。托板只放首层。确认稳定后再叠下一层。

616 mm 示例采用 250 mm 可用打印尺寸，四圈横梁底面距桌面 8、104.8、350.4、596 mm。每根滑槽柱长 233.6 mm。

### [平框](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-CN#AA1uN)

1. 底框槽口向上。底框中央留空，不放灯座。
2. 四支柱短端插入底框，承托角朝内，长滑槽朝上。
3. 四块罩片从上方插入内槽，纹理朝外。外槽留给格栅。
4. 圆座有四根斜臂，四个末端需放稳在角柱托位。仅供断电试装。
5. 先对准格栅两边的柱槽，再由上滑到底。
6. 顶框槽口向下，对准四支柱合上。拆卸时反向操作。

## 7 · 文件与切片

按 STL 预设方向逐件切片。3MF 展示组装位置与参考配色，未附打印设置，请核对耗材。网页版 Sculta 的 STEP + SVG 包含框架、立柱及所选托板。本地 HTML 使用内置几何计算。

[HTML](../docs/index.html) · [Sculta](../docs/sculta/README.md) · [MIT](../LICENSE) · [CC BY 4.0](../LICENSE-DESIGNS.md)
