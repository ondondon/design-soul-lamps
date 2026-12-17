# Andon · 試印及組裝指南

[English](README.md) · [香港粵語](README.yue-HK.md) · **繁體中文** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[開啟設計器](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#JcJVRUsKUeAhaM1lA) · [組裝](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#build) · [README](../README.zh-HK.md) · [▶ 3D 組裝示範 · 預設款](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=zh-HK)

[▶ LED · 120 × 120 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=zh-HK&step=seat#JcJVRUsKUeAhaM1lA) · [▶ LED · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=zh-HK&step=seat#JcJFfaNkI2uhaM1Ct) · [LED 120 · STL](../docs/samples/andon-led-under-120.zip)

[▶ E27 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=zh-HK#JcKFfsf2hq-v2T7alld) · [▶ E14 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=zh-HK#JcLFf6fgP60Xp7m3l5a)

[♫ 木格柵配樂動畫 · 40 s](https://ondondon.github.io/design-soul-lamps/showcase/?v=22&lang=zh-HK) · [木框試片 · STL](https://ondondon.github.io/design-soul-lamps/samples/wood-v19.zip?lang=zh-HK) · [錦鯉躍龍門 V8 · STL + SVG](https://ondondon.github.io/design-soul-lamps/samples/dragon-gate-v8.zip?lang=zh-HK)

**第 17 版 · 11 × 11 mm 側柱、腳柱及柱頭對齊。請更換第 16 版的橫木、滑槽柱及選配頂蓋。罩片和格柵可沿用。布紋僅供預覽。**

> [!WARNING]
> 只供無電試拼。尚未實物試印或進行穩定性、負重、耐熱及電氣安全測試。模型未設走線槽、電氣固定件或鎖扣，移動時請托住底部。

重設後為無頂、四片素面罩壁、四面疏排墨黑回角格柵及 Bambu LED 托板。框身 120 × 120 × 256 mm，橫木每端伸出 13.8 mm，整體 **144 × 144 × 280 mm**。

木框預設打印木坑紋，STL 和 3MF 的凹槽最深 0.4 mm。在「木框表面」選「平面」可取消坑紋。STEP 保留平面，兩款榫位尺寸相同。 木紋沿每條木料的長度延伸，橫木呈橫紋，直柱呈直紋。 橫木頂面有順紋，柱頭有年輪。按檔案方向打印，X 槽向上，木紋版 Y 槽向下。向下的槽口從底板加支撐，檢查柱頭及頂框榫孔橋接。

[木坑紋](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#JcJVRUsKUeAhaM1lA) · [平面](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#FJcJVRUsKUeAhaM1_c)

**木框試片 · ↑** 只含木框，每件只有朝上的一面有紋。按檔案方向打印，槽柱下方需從底板加支撐。檢查榫孔橋接，組裝時將紋面朝外。

<p align="center">
<img src="../images/andon-ink-build.jpg" alt="零件" width="45%">
<img src="../images/andon-ink-inside.jpg" alt="燈座托板" width="45%">
</p>

## 1 · 試插配合

先設定外形尺寸與底框頂面至罩壁下沿的留空高度，罩壁至少保留 24 mm。先下載試插小樣。整套使用相同間隙，預設**每邊 0.1 mm**，可調 −0.1–0.5 mm。例如 9 mm 方柱配 9.2 mm 方槽。

> ⚠ 預設每邊 0.1 mm，請勿隨意更改。負數會令零件重疊，零值沒有餘位，過大可能鬆脫。請先試印小樣。

### 出頭榫架

V19 · `cross-rail-x.stl` × 1 · `cross-rail-y.stl` × 1 · `foot.stl` × 1 · `top-cap.stl` × 1 · `square-key.stl` × 1

打印兩條試插橫木、兩個端塊及一支方榫。先插入腳座，X 槽向上、Y 槽向下，十字搭接，再套上第二個端塊。應可直拔，無須扭動。

### 平框

`socket.stl` · `short-post.stl`

角槽朝上、短柱平放打印，試插 4 mm 深的角槽。木紋頂框槽向下，平面頂框槽向上。

### 四片平印

`dual-track-post.stl` · `shade-strip.stl` · `grille-strip.stl`

試印雙槽短柱，將罩片小樣插入內槽，格柵小樣插入外槽。

## 2 · 零件 · 49

展開「預計打印時間」可查看各類零件的小計。拆裝清單每行已包括全部印件。 [PrusaSlicer ↗](print-time.md)

下表列出預設款每個檔案的總打印件數。變更設計後，以新下載包的清單為準。試插件另計。

| 零件 | 檔案 | 件數 |
|---|---|---:|
| 前後橫木 | `beam-x-print-6.stl` | 6 |
| 側橫木 | `beam-y-print-6.stl` | 6 |
| 腳座 | `foot-print-4.stl` | 4 |
| 柱頭 | `top-cap-print-4.stl` | 4 |
| 下短柱 | `short-post-print-4.stl` | 4 |
| 導槽柱 | `guide-post-print-4.stl` | 4 |
| 方榫 | `square-key-print-8.stl` | 8 |
| 方榫 | `middle-pin-21.4-print-4.stl` | 4 |
| 前罩片 | `shade-front.stl` | 1 |
| 右罩片 | `shade-right.stl` | 1 |
| 後罩片 | `shade-back.stl` | 1 |
| 左罩片 | `shade-left.stl` | 1 |
| 前後格柵 | `grille-front-print-2.stl` | 2 |
| 左右格柵 | `grille-side-print-2.stl` | 2 |
| 橫木下托板 | `adapter-bambu.stl` | 1 |

橫木頂面有順紋，柱頭有年輪。按檔案方向打印，X 槽向上，木紋版 Y 槽向下。向下的槽口從底板加支撐，檢查柱頭及頂框榫孔橋接。

## 3 · 燈罩與頂片

### 四片平印

前後左右四塊罩片分開印，平滑面貼打印板。配套使用新版雙槽角柱。

竹簾 · 障子格 · 菱紋 · 直坑 · 橫坑 · 素面 · [凹凸布紋](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#JcJVRYRiWwp7MC-dz6nOof)

經緯紋交錯，凸起 0.4 mm。平滑背面貼打印板，布紋向上。從素面轉用時請改用配套闊槽柱。 [▶ 3D](https://ondondon.github.io/design-soul-lamps/assembly/?v=24&lang=zh-HK#JcJVRYRiWwp7MC-dz6nOof) · [40 × 40 mm · STL](../docs/samples/andon-weave-40.zip)

建議先試印短罩片。內壁平滑，三種疏密均按整組紋樣排列。壁厚設為 1 mm 時，浮雕最高處可達 1.4 mm。總厚度改變後須重印配套角柱。

### [螺旋花瓶](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#vase)

Bambu Studio · `shade-vase-test-10mm-spiral-only.stl` → `shade-vase-spiral-only.stl`

請在獨立打印板上使用與燈罩相同的花瓶模式設定，試印 10 mm 高的測試環。 實心外形的 shade-vase STL 要獨立一盤直印。開「螺旋花瓶」，單牆，頂底層數設 0、填充 0%、關支撐，外牆線寬 0.45 mm。切片預覽應見上下通空的連續單壁。其餘零件用普通模式。

使用配套單槽柱。罩筒從柱間放入，槽位只供格柵使用。尺寸不變可沿用框架與托板。選配頂片以普通模式打印，平滑面向下，最後將定位邊朝下放入頂框。總高增加 1.2 mm。

## 4 · 燈座托板

[Bambu LED](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#e27) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#e14)

底部保持通空，托板隨罩壁下沿升降。透視圖的虛線表示罩邊。先試印獨立托環，正式組裝時改用完整托板。

### [Bambu LED Lamp Kit 001](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#claws) · [MH001 CAD](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_3d_model.zip?v=1936767539)

`bambu-4claw-test-only.stl` → `adapter-bambu.stl`

**LED · 橫木下托板**　下短柱 9.4 mm × 4 → 方榫 21.4 mm × 4 → 橫木下托板 2.4 mm · 卡爪朝上，四角方孔套在中層方榫上，再裝四支橫木。LED 只供斷電試拼。 預設 8 mm 燈盤比橫木頂低 3 mm。請使用同一打印包內的短柱及方榫。

四爪托環 · LED Ø59.6 × 8 mm · 爪內距 Ø59.80 mm · 中心孔 Ø51.6 mm · 平放打印，四爪朝上。量度外徑及底面至外緣頂部的高度。斷電試拼，電線置於兩爪之間。如過緊或夾線，請停止。

### Creative Cables · [E27](https://www.creative-cables.com/products/kit-socket-e27-in-thermoplastic-with-double-ring-for-lampshade-white) · [E14](https://www.creative-cables.co.uk/products/socket-kit-e14-in-thermoplastic-with-double-ring-for-lampshade-white)

榫接四片罩的寬度、深度、柱寬及底部留空會連動 A 款四臂和腳座，孔徑及升高 60 mm 維持不變。請在設計器按 A 款下載配套 STL。下方固定包僅適用於預設 120 × 120 mm 木框。

**A · 160 × 130 mm**　[E27](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=zh-HK#JcKFfsf2hq-v2T7alld) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=zh-HK#JcLFf6fgP60Xp7m3l5a)

**A · 120 × 120 mm · +60 mm · 2.4 mm**　[E27 Ø40.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=zh-HK#JcKVRaXrtC4w2T7alFI) · [E14 Ø28.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=zh-HK#JcLVRQWF_i6Xp7m3lDP)

圓托連四支斜臂反轉一體打印，另印四個腳座。腳座套在橫木下的 21.4 mm 中層方榫，長方孔向內。裝好橫木再插入四臂，插深 7.6 mm。無防拔鎖，只供斷電試拼。

[E27 STL + 3MF](../docs/samples/andon-a60-e27.zip) · [E14 STL + 3MF](../docs/samples/andon-a60-e14.zip)

#### 齊平框、花瓶罩及舊孔徑

圓座的四支斜臂末端須穩放在角柱托位上。只供無電試拼。

四臂架高圓座倒轉打印。面板厚 3 mm，E27、E14 暫定開孔分別為 40.5、29.5 mm。由座口量至燈膽頂，預覽分別假設露高 60、44 mm。預留的 2 mm 僅供幾何檢查。請量度實物，五金不包含在打印檔內。

## 5 · 木色間格

[錦鯉躍龍門](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#P14JclBQAy-M9F1.j0.k0.l0.m06N) · [月夜富士](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#P24JclBQAy-M9F1.10.10Zc)

按圖單獨編輯各面。局部檢查會估算幼線、窄孔及浮件。點選位置可下載附 2 mm 邊框的原大試片。月夜款以四片平印罩片做出 0.4 mm 厚薄差，請先試印確認透光效果。

[青海波](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#S5JclBQUsKUeAhaM16M) · [櫻花青海波](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#SaJclBQUsKUeAhaM1Ad) · [櫻花枝](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#SfJclBQUsKUeAhaM1iP) · [回角](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#lattice) · [麻之葉](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#K8759mz)

[01 錦鯉](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-HK#W9JclBQUsKUeAhaM1US) · [02 雲雷龍](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-HK#WiJclBQUsKUeAhaM1Aq) · [03 猛虎](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-HK#WrJclBQUsKUeAhaM192) · [04 般若](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-HK#WAJclBQUsKUeAhaM1Gc) · [05 鳳凰](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-HK#WJJclBQUsKUeAhaM1-e) · [06 白蛇](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-HK#WSJclBQUsKUeAhaM1Yp) · [07 九尾狐](https://ondondon.github.io/design-soul-lamps/?v=9&lang=zh-HK#W_JclBQUsKUeAhaM1uB)

**和彫 · 格柵比例鎖定，闊度或深度隨高度調整。 97.4 ∶ 215.9** · 疏密及條闊設定不會改動和彫圖案。縮小後請在切片預覽檢查幼線。

可選四面同款或分開設定前後、左右兩組。可跟隨框架木色、另選顏色或移除格柵。格柵厚 2 mm，條寬四面共用，範圍 1.2–4.8 mm，短罩另有限制。麻之葉可點選三角格編輯，改變格數前請先複製連結。

每層各款格柵平印兩件。麻葉線寬為條寬的 60%。

切片時放大檢查花瓣、枝條與波紋接位。曲線最小設計線寬約 1 mm。纖維及燈光只供預覽，浮雕與格柵鏤空會保留在模型內。

## 6 · 組裝

### 出頭榫架

每圈橫木需兩條 X、兩條 Y 及四支方榫。相鄰兩層共用一圈橫木，每層重複同款格柵。

**LED · 120 × 120 mm**

1. 四個腳座插入方榫，先套上 X 橫木（槽向上），再套上 Y 橫木（槽向下）。
2. 下短柱 9.4 mm × 4 → 方榫 21.4 mm × 4 → 橫木下托板 2.4 mm · 卡爪朝上，四角方孔套在中層方榫上，再裝四支橫木。LED 只供斷電試拼。
3. X × 2 ↑ → Y × 2 ↓ → 四爪托環 · LED Ø59.6 × 8 mm · 爪內距 Ø59.80 mm · 中心孔 Ø51.6 mm · 平放打印，四爪朝上。量度外徑及底面至外緣頂部的高度。斷電試拼，電線置於兩爪之間。如過緊或夾線，請停止。
4. 導槽柱 × 4
5. 四塊罩片由上插入內槽，紋理向外。外槽留給格柵。
6. 對準格柵兩側的柱槽，由上滑至底部。
7. 頂部重複十字搭接，裝上四個柱頭。由頂部拆卸。
8. **選配頂片** · `shade-lid.stl` · 頂片定位邊朝下置於柱頭之間。

### 大型分段

[範例 · 201 × 201 × 616 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#M37VK87nTVvHoBK2tU) · [136 × 136 × 256 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#K8759mz)

扣除夾位與裙邊後再選可用打印尺寸。框高最高 960 mm，分成等高段。橫木不分段，闊度與深度均要容納每端 7.8–17.8 mm 的伸出部分。

罩身層數・由下而上重複橫木、方榫、導槽柱及罩片。托板只放首層。確認穩定後才疊下一層。

616 mm 範例採用 250 mm 可用打印尺寸，四圈橫木底面距桌面 8、104.8、350.4、596 mm。每支滑槽柱長 233.6 mm。

### [平框](https://ondondon.github.io/design-soul-lamps/?v=24&lang=zh-HK#AA1uN)

1. 底框槽口向上，中央留空，不安放燈座。
2. 四支柱短端插入底框，承托角朝內，長滑槽朝上。
3. 四塊罩片由上插入內槽，紋理向外。外槽留給格柵。
4. 圓座的四支斜臂末端須穩放在角柱托位上。只供無電試拼。
5. 對準格柵兩側的柱槽，由上滑至底部。
6. 頂框槽口向下，對準四支柱合上。拆卸時反向操作。

## 7 · 檔案與檢查

按 STL 預設方向逐件切片。3MF 只示範組裝與參考配色，未附打印設定，請核對線材。網頁版 Sculta 的 STEP + SVG 包包含框架、角柱及所選托板。本機 HTML 使用內置幾何運算。

[HTML](../docs/index.html) · [Sculta](../docs/sculta/README.md) · [MIT](../LICENSE) · [CC BY 4.0](../LICENSE-DESIGNS.md)
