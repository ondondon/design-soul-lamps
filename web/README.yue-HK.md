# Andon · 試印及組裝指南

[English](README.md) · **香港粵語** · [繁體中文](README.zh-HK.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[開設計器](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#JcJVRUsKUeAhaM1lA) · [點樣砌](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#build) · [README](../README.yue-HK.md) · [▶ 睇 3D 組裝 · 預設款](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=yue-HK)

[▶ LED · 120 × 120 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=yue-HK&step=seat#JcJVRUsKUeAhaM1lA) · [▶ LED · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=yue-HK&step=seat#JcJFfaNkI2uhaM1Ct) · [LED 120 · STL](../docs/samples/andon-led-under-120.zip)

[▶ E27 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=yue-HK#JcKFfsf2hq-v2T7alld) · [▶ E14 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=yue-HK#JcLFf6fgP60Xp7m3l5a)

[♫ 木格柵配樂動畫 · 40 s](https://ondondon.github.io/design-soul-lamps/showcase/?v=22&lang=yue-HK) · [木框試片 · STL](https://ondondon.github.io/design-soul-lamps/samples/wood-v19.zip?lang=yue-HK) · [錦鯉躍龍門 V8 · STL + SVG](https://ondondon.github.io/design-soul-lamps/samples/dragon-gate-v8.zip?lang=yue-HK)

**第 17 版 · 11 × 11 mm 側柱、腳柱同柱頭已對齊。由第 16 版升級，請換橫木、滑槽柱同選用嘅頂蓋。罩片同格柵可以沿用。素面布紋只供預覽。**

> [!WARNING]
> 只供無電試拼。未實物試印，亦未試過穩唔穩、受幾重、耐唔耐熱同電氣安全。未有走線槽、電氣固定件或者鎖扣。搬盞燈要托住個底。

撳重設會返到無頂、四塊素面罩片、四面墨黑疏回角同 Bambu LED 托板。框身輸入 120 × 120 × 256 mm，柱外沿相距 116.4 mm，橫木每頭伸出 13.8 mm，連埋兩頭係 **144 × 144 × 280 mm**。

木框預設印木坑紋，STL 同 3MF 嘅凹槽最深 0.4 mm。喺「木框表面」揀「平面」就可以取消坑紋。STEP 保留平面，兩款嘅榫位尺寸一樣。 木紋順住每條木嘅長度走，橫木橫紋，直柱直紋。 橫木頂面有順紋，柱頭有年輪。照檔案方向印，X 槽向上，木紋版 Y 槽向下。向下嘅槽口由打印板加支撐，檢查柱頭同頂框榫孔橋接。

[木坑紋](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#JcJVRUsKUeAhaM1lA) · [平面](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#FJcJVRUsKUeAhaM1_c)

**木框試片 · ↑** 淨係木框，每件只喺向上嗰面印紋。照原方向印，槽柱底要由打印板加支撐。檢查榫孔橋接，組裝時將紋面向外。

<p align="center">
<img src="../images/andon-ink-build.jpg" alt="零件" width="45%">
<img src="../images/andon-ink-inside.jpg" alt="燈座托板" width="45%">
</p>

## 1 · 先試鬆緊

較好闊、深、高同下面留空。留空由底框頂面度到燈罩下沿，燈罩起碼留 24 mm 高。先下載試插小樣。成套用同一個鬆位，預設**每邊 0.1 mm**，可較 −0.1–0.5 mm。即係 9 mm 方柱配 9.2 mm 方槽。

> ⚠ 預設每邊 0.1 mm，唔好亂咁改。負數會令零件重疊，零間隙冇鬆位，太大可能會鬆脫。先印試插小樣再決定。

### 出頭榫架

V19 · `cross-rail-x.stl` × 1 · `cross-rail-y.stl` × 1 · `foot.stl` × 1 · `top-cap.stl` × 1 · `square-key.stl` × 1

試印兩條橫木、兩粒腳座同一支方榫。方榫插落腳座，X 槽向上、Y 槽向下，十字搭好再冚另一粒腳座。試到可以直插直拔，唔使扭，先印成套。

### 平框

`socket.stl` · `short-post.stl`

角槽向上、短柱平放，試插個 4 mm 深嘅槽。木紋頂框槽向下，平面頂框槽向上。

### 四塊平印

`dual-track-post.stl` · `shade-strip.stl` · `grille-strip.stl`

試印雙槽短柱，將罩片小樣插入內槽，格柵小樣插入外槽。

## 2 · 零件 · 49

撳開「預計打印時間」睇木框、燈罩、格柵同燈托各自要幾耐。「拆裝打印」每行已計齊同款件數。時間按 PLA、0.4 mm 噴嘴、0.2 mm 層高估算，未計預熱同換盤，以切片為準。 [PrusaSlicer ↗](print-time.md)

下面係預設款，每行寫明嗰個檔總共要印幾件。改過設計就跟返新 ZIP 入面張清單。試插件另外計。

| 零件 | 檔名 | 印幾件 |
|---|---|---:|
| 前後橫木 | `beam-x-print-6.stl` | 6 |
| 左右橫木 | `beam-y-print-6.stl` | 6 |
| 腳座 | `foot-print-4.stl` | 4 |
| 柱頭 | `top-cap-print-4.stl` | 4 |
| 下短柱 | `short-post-print-4.stl` | 4 |
| 滑槽柱 | `guide-post-print-4.stl` | 4 |
| 方榫 | `square-key-print-8.stl` | 8 |
| 方榫 | `middle-pin-21.4-print-4.stl` | 4 |
| 前罩片 | `shade-front.stl` | 1 |
| 右罩片 | `shade-right.stl` | 1 |
| 後罩片 | `shade-back.stl` | 1 |
| 左罩片 | `shade-left.stl` | 1 |
| 前後格柵 | `grille-front-print-2.stl` | 2 |
| 左右格柵 | `grille-side-print-2.stl` | 2 |
| 橫木下裝托板 | `adapter-bambu.stl` | 1 |

橫木頂面有順紋，柱頭有年輪。照檔案方向印，X 槽向上，木紋版 Y 槽向下。向下嘅槽口由打印板加支撐，檢查柱頭同頂框榫孔橋接。

## 3 · 點印燈罩同頂片

### 四塊平印

前後左右四塊罩片分開印，滑嗰面貼住打印板。記得配返雙槽角柱。

竹簾 · 障子格 · 菱紋 · 直坑 · 橫坑 · 素面 · [凹凸布紋](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#JcJVRYRiWwp7MC-dz6nOof)

經緯紋一橫一直交錯，凸起 0.4 mm。背面平放，布紋向上。由素面轉過嚟，要用返配套嘅闊槽柱。 [▶ 3D](https://ondondon.github.io/design-soul-lamps/assembly/?v=24&lang=yue-HK#JcJVRYRiWwp7MC-dz6nOof) · [40 × 40 mm · STL](../docs/samples/andon-weave-40.zip)

先印塊短罩片睇吓。內壁係平嘅，三種疏密都會排齊成組花紋。揀 1 mm 厚，浮雕最高位會去到 1.4 mm。罩片總厚度改咗，配套角柱都要印過。

### [花瓶模式](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#vase)

Bambu Studio · `shade-vase-test-10mm-spiral-only.stl` → `shade-vase-spiral-only.stl`

10 mm 高試圈要獨立一盤，用同罩筒一樣嘅花瓶設定試印。 實心外形嘅 shade-vase STL 要獨立一盤直印。開「螺旋花瓶」，單牆，頂底層數設 0、填充 0%、關支撐，外牆線寬 0.45 mm。切片預覽應見上下通空嘅連續單壁。其餘零件用普通模式。

換返單槽柱，罩筒由幾支柱中間放入，柱槽淨係插格柵。尺寸冇變就可以用返原本嘅框同托板。加頂嘅話，頂片用普通模式，滑面向下印，最後先將定位邊向下放入頂框。成盞燈會高多 1.2 mm。

## 4 · 燈座托板

[Bambu LED](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#e27) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#e14)

個底留空，托板跟住罩底升降。撳「睇罩底」，虛線就係罩邊。先試印獨立四爪環，正式砌嗰陣換返完整托板。

### [Bambu LED Lamp Kit 001](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#claws) · [MH001 CAD](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_3d_model.zip?v=1936767539)

**選配雙插銷款**　[放大睇裝拆步驟](https://ondondon.github.io/design-soul-lamps/lock/?v=1&lang=yue-HK) · [試印同換件檔](../docs/samples/andon-lock-120.zip)。只適用第 19 版預設四片素面罩。照包內次序，先裝兩條加固 X 橫木，兩個凸榫分別喺左前同右後。套好托板，再由左右向內插入兩支銷，最後先放左右罩片擋住銷頭。拆時先移除左右罩片，抽銷再抬起托板。呢套配件唔適用於第 22 版下裝托板。

`bambu-4claw-test-only.stl` → `adapter-bambu.stl`

**LED · 橫木下裝托板**　下短柱 9.4 mm × 4 → 方榫 21.4 mm × 4 → 橫木下裝托板 2.4 mm · 卡爪向上，四角方孔套落中層方榫，先至裝四支橫木。LED 只供斷電試拼。 預設 8 mm 燈盤頂低過橫木頂 3 mm。短柱同方榫要用返同一個打印包入面嗰套。

四爪托環 · LED Ø59.6 × 8 mm · 爪內距 Ø59.80 mm · 中間個窿 Ø51.6 mm · 四隻爪向上平印。度燈盤外徑，同埋由底面到外邊頂嘅高度。唔好接電，條線放喺兩隻爪中間。太緊或者夾線就停，唔好硬撳。

### Creative Cables · [E27](https://www.creative-cables.com/products/kit-socket-e27-in-thermoplastic-with-double-ring-for-lampshade-white) · [E14](https://www.creative-cables.co.uk/products/socket-kit-e14-in-thermoplastic-with-double-ring-for-lampshade-white)

榫接四片罩改闊、深、柱粗或者底部留空，A 款四臂同腳座會跟住改位，孔徑同升高 60 mm 維持不變。用設計器入面嘅 A 款掣下載相配嘅分件 STL。下面固定包只適用於預設 120 × 120 mm 木框。

**A · 160 × 130 mm**　[E27](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=yue-HK#JcKFfsf2hq-v2T7alld) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=yue-HK#JcLFf6fgP60Xp7m3l5a)

**A · 120 × 120 mm · +60 mm · 2.4 mm**　[E27 Ø40.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=yue-HK#JcKVRaXrtC4w2T7alFI) · [E14 Ø28.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=yue-HK#JcLVRQWF_i6Xp7m3lDP)

圓托連四支斜臂反轉一體印，另外印四個腳座。用 9.4 mm 短柱，腳座套落橫木下面嘅 21.4 mm 中層方榫，長方孔向內。裝好橫木再插入四臂，插深 7.6 mm。冇防拔鎖，只供斷電試拼。

[E27 STL + 3MF](../docs/samples/andon-a60-e27.zip) · [E14 STL + 3MF](../docs/samples/andon-a60-e14.zip)

#### 齊平框、花瓶罩同舊孔徑

圓座有四支斜臂，四個末端要坐穩喺角柱托位。只供無電試拼。

四臂架高圓座倒轉印。面板厚 3 mm，E27 同 E14 預設開孔分別係 40.5 同 29.5 mm。由座口度到燈膽頂，預覽當露出 60 同 44 mm。留嗰 2 mm 淨係用嚟驗尺寸。記住度實物，打印檔唔包燈具五金。

## 5 · 木色間格

[錦鯉躍龍門](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#P14JclBQAy-M9F1.j0.k0.l0.m06N) · [月夜富士](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#P24JclBQAy-M9F1.10.10Zc)

撳四面展開圖逐面改紋。打開「檢查幼線 · 局部試印」，紅色係浮件、橙色係幼線、藍色係窄孔。揀位置下載原大試片，四邊另加 2 mm 框。標記係估算，試片按約 0.05 mm 取樣，記得再睇切片。月夜富士用四塊平印罩片，厚薄差 0.4 mm，先印透光試片睇效果。換罩片厚度要重新配對柱槽。

[青海波](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#S5JclBQUsKUeAhaM16M) · [櫻花青海波](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#SaJclBQUsKUeAhaM1Ad) · [櫻花枝](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#SfJclBQUsKUeAhaM1iP) · [回角](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#lattice) · [麻之葉](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#K8759mz)

[01 錦鯉](https://ondondon.github.io/design-soul-lamps/?v=9&lang=yue-HK#W9JclBQUsKUeAhaM1US) · [02 雲雷龍](https://ondondon.github.io/design-soul-lamps/?v=9&lang=yue-HK#WiJclBQUsKUeAhaM1Aq) · [03 猛虎](https://ondondon.github.io/design-soul-lamps/?v=9&lang=yue-HK#WrJclBQUsKUeAhaM192) · [04 般若](https://ondondon.github.io/design-soul-lamps/?v=9&lang=yue-HK#WAJclBQUsKUeAhaM1Gc) · [05 鳳凰](https://ondondon.github.io/design-soul-lamps/?v=9&lang=yue-HK#WJJclBQUsKUeAhaM1-e) · [06 白蛇](https://ondondon.github.io/design-soul-lamps/?v=9&lang=yue-HK#WSJclBQUsKUeAhaM1Yp) · [07 九尾狐](https://ondondon.github.io/design-soul-lamps/?v=9&lang=yue-HK#W_JclBQUsKUeAhaM1uB)

**和彫 · 格柵比例鎖定。改高度，對應嘅闊度或深度會自動跟住調整。 97.4 ∶ 215.9** · 疏密同條闊設定唔會改動和彫圖案。縮細後記得喺切片預覽檢查幼線。

可以四面同款，亦可以前後、左右分開揀。跟木框、自己揀色或者唔裝格柵都得。格柵厚 2 mm，條闊四面共用，可較 1.2–4.8 mm，短罩會限制上限。麻之葉可以逐格撳，改格數會洗走手繪位置，記住先複製連結。

每層每款間格平印兩塊。麻葉線闊係條闊嘅 60%。

切片嗰陣放大睇吓花瓣、枝條同波紋嘅接位。曲線預留嘅幼線約 1 mm。纖維同光效淨係預覽先見到，浮雕同鏤空格柵就真係跟模型印到。

## 6 · 點樣砌

### 出頭榫架

每圈用兩條 X、兩條 Y 同四支方榫。上下兩層共用中間嗰圈橫木，每層都係同款格柵。

**LED · 120 × 120 mm**

1. 四隻腳插方榫，先套 X 橫木，槽向上，再套 Y 橫木，槽向下。
2. 下短柱 9.4 mm × 4 → 方榫 21.4 mm × 4 → 橫木下裝托板 2.4 mm · 卡爪向上，四角方孔套落中層方榫，先至裝四支橫木。LED 只供斷電試拼。
3. X × 2 ↑ → Y × 2 ↓ → 四爪托環 · LED Ø59.6 × 8 mm · 爪內距 Ø59.80 mm · 中間個窿 Ø51.6 mm · 四隻爪向上平印。度燈盤外徑，同埋由底面到外邊頂嘅高度。唔好接電，條線放喺兩隻爪中間。太緊或者夾線就停，唔好硬撳。
4. 滑槽柱 × 4
5. 四塊罩片由上面插入內槽，有紋嗰面向出。外槽留畀格柵。
6. 先對準格柵兩邊嘅柱槽，再由上滑到底。
7. 頂層照樣十字搭接，冚上四粒柱頭。拆就由頂開始。
8. **有揀頂片先做** · `shade-lid.stl` · 頂片凸邊向下，放喺柱頭中間。

### 大燈分段

[試吓呢幾款 · 201 × 201 × 616 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#M37VK87nTVvHoBK2tU) · [136 × 136 × 256 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#K8759mz)

預留裙邊同夾位，再揀實際印到嘅尺寸。框高最多 960 mm，程式會平均分層。橫木唔會斬開，闊同深都要計埋每頭伸出嘅 7.8–17.8 mm。

層燈罩・由下向上逐層裝橫木、方榫、滑槽柱同罩片。淨係第一層放托板。每層企穩先好再疊。

616 mm 呢款用 250 mm 可用打印尺寸，四圈橫木底面離枱面 8、104.8、350.4、596 mm。每支滑槽柱長 233.6 mm。

### [平框](https://ondondon.github.io/design-soul-lamps/?v=24&lang=yue-HK#AA1uN)

1. 底框槽口向上。底框中央留空，唔放燈座。
2. 將四支柱短嗰頭插落底框，托角向入，長槽向上。
3. 四塊罩片由上面插入內槽，有紋嗰面向出。外槽留畀格柵。
4. 圓座有四支斜臂，四個末端要坐穩喺角柱托位。只供無電試拼。
5. 先對準格柵兩邊嘅柱槽，再由上滑到底。
6. 頂框槽口向下，對準四支柱冚落去。想拆就倒返轉做。

## 7 · 下載同切片

跟 STL 擺好嘅方向逐件切片。3MF 俾你睇點砌同參考配色，冇打印設定，記得對返線材。網頁版用 Sculta 匯出嘅 STEP + SVG 包有框、柱同揀咗嘅托板。離線 HTML 用內置程式計形狀。

[HTML](../docs/index.html) · [Sculta](../docs/sculta/README.md) · [MIT](../LICENSE) · [CC BY 4.0](../LICENSE-DESIGNS.md)
