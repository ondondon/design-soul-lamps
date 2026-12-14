# 行燈 Andon

[開啟即時設計器 · Launch designer](https://ondondon.github.io/design-soul-lamps/?v=7#JcJVRUsKUeAhaM1lA)

## 出頭榫架與大燈分段

新設計同重設都用墨黑出頭榫架，四面疏排回角、素面四片罩、無頂，配 Bambu LED 托板。框身 120 × 120 × 256 mm，每頭伸出 12 mm，連埋兩頭係 **144 × 144 × 280 mm**。

[枱燈 136 × 136 × 256 mm](https://ondondon.github.io/design-soul-lamps/?v=7&lang=yue-HK#K87B1EQ) · [兩層燈 201 × 201 × 616 mm](https://ondondon.github.io/design-soul-lamps/?v=7&lang=yue-HK#M37VK87LNVvHoBK2wp)

開「大燈分段」揀實際可用嘅打印尺寸，預留裙邊同夾位。框高可較到 960 mm。出頭位每頭另加 6–16 mm。程式會分短滑槽柱、格柵同燈罩，層與層之間共用橫木。橫木本身唔分段，連兩頭超闊就要收窄框架。以下講出頭榫架，平框做法見下文。

1. **試一隻角**。印兩條試插橫木、兩粒腳座及一支方榫。腳座窿向上，插方榫，X 槽向上、Y 槽向下，十字搭好，再冚另一粒腳座。預設每邊 0.1 mm。試到可以直插直拔先大量印。
2. **砌底**。四角照做，第二粒腳座改做短柱。短柱上面插新方榫，再加一圈 X、Y 橫木。每圈兩條 X、兩條 Y、四支方榫。唔使扭。
3. **裝一層**。滑槽柱嘅托角喺底向內。罩片插內槽，紋向外。花瓶款由中間放入。首層先放托板，之後插外槽格柵。揀「麻之葉」可以逐格改圖案，每面成片平印。轉格數會重設手繪位置，先複製連結留底。
4. **向上接**。每層頂插四支新方榫，套一圈橫木再裝下一層。每層重複同款格柵。最後合上四粒柱頭，有頂款再放頂片。拆就由頂開始。零件無鎖扣，移動時托底。

616 mm 試例用 250 mm 可用打印尺寸，四圈橫木底面離枱面 8、104.8、350.4、596 mm。每層滑槽柱長 233.6 mm。照 STL 檔名及清單件數印，試插件另外計。未經實物、穩定性或電氣測試，只供無電試拼。

## 罩壁打印同頂片

預設四片平印，紋向上，插內槽。揀一體罩筒要配套用單槽柱同格柵。罩筒由柱之間放入，柱槽只插格柵。尺寸相同嘅底框、頂框同托板可以共用。

只將實心外形嘅 shade-vase STL 獨立一盤直印。喺 Bambu Studio 開螺旋花瓶，單牆、無填充、無支撐，頂底層數都設 0。外牆線寬同設計器一致（預設 0.45 mm）。預覽應見上下通空嘅連續單壁。先印 10 mm 試圈。其他零件全部用普通模式。3MF 只示範中空組裝效果。

預設無頂。揀有頂就用普通模式將頂片平滑面朝下印，組裝最後一步將定位邊放入頂框，總高增加 1.2 mm。三款標準燈座改用圓座同四支斜臂減少擋光。未經實物照明或散熱測試。

## 試印指南

小樣另附雙槽短柱、罩片同格柵試片，分別試內槽同外槽。罩片總厚度有變，就要重新印配套角柱。

「拆裝打印」內預設每邊間隙 0.1 mm（9 mm 方柱配 9.2 mm 方槽），可調至 0.05–0.4 mm。框、柱、罩、格柵同托板請用同一組設定，舊版零件請先驗配合。網頁版用 Sculta 匯出框架、柱、托板同試插小樣。STEP + SVG 包只包含框、柱同所選托板。

[燈盤透視](https://ondondon.github.io/design-soul-lamps/?v=7#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/?v=7#e27) · [E14](https://ondondon.github.io/design-soul-lamps/?v=7#e14) · [拆裝打印](https://ondondon.github.io/design-soul-lamps/?v=7#build)

1. 先調整外闊、外深、總高同下方留空。底框中央保持通空。由底框頂面至罩壁下沿嘅距離就係「下方留空」。燈座托板喺罩底內側，跟罩壁升降。選擇「透視罩底」查看內部，虛線表示罩邊。「完整燈罩」顯示外觀。
2. Bambu LED Lamp Kit 001 參考 [Bambu MH001 CAD](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_3d_model.zip?v=1736767539)，本體 Ø59.6 × 8 mm。四爪內距 59.8 mm，中孔 Ø51.6 mm。四爪朝上，用普通模式試印 bambu-4claw-test-only.stl，確認後換成 adapter-bambu.stl。E27 及 E14 採用四臂架高圓座，面板厚 3 mm，預設孔徑 40.5 及 29.5 mm。外形比例參考 Creative Cables [E27](https://www.creative-cables.com/products/kit-socket-e27-in-thermoplastic-with-double-ring-for-lampshade-white) 同 [E14](https://www.creative-cables.co.uk/products/socket-kit-e14-in-thermoplastic-with-double-ring-for-lampshade-white) 雙環款。其他型號可能唔同。
3. 燈膽露高由座口量至燈膽頂。示意預設 E27 為 60 mm、E14 為 44 mm，供試比例用。高度檢查預留 2 mm 幾何餘位，唔代表散熱或安全距離。燈盤、燈座同燈膽只供預覽。未有走線槽、電氣固定件或鎖扣，未經試印、負重、耐熱或電氣測試。只供無電試拼。
4. 撳「拆裝打印」下載試插小樣，先印短柱同角槽。柱槽深 4 mm，每邊預留 0.1 mm。確認鬆緊先印整套。分件 STL 已擺好方向，底框同倒轉嘅頂框都係槽口朝上，角柱同格柵平放，四塊罩片逐片平印，平滑面貼打印板。燈盤凹位朝上，E27／E14 架高托座倒轉印。逐件核對打印範圍同切片。3MF 只供睇組裝，無打印設定。
5. 底框槽口朝上，四支柱較短一端插入底框，承托角朝內，長滑槽向上。四片罩壁由上滑入新版雙槽柱內槽，紋理向外，再由罩內放入托板。格柵由上滑入外槽，最後將頂框槽口向下合上。靠自重定位，搬動要托底。反向拆卸。保持外框、柱粗、壁厚同罩壁紋不變，換燈座款式只需換托板。請勿混用舊版平接零件。

### 木色間格

[青海波](https://ondondon.github.io/design-soul-lamps/?v=7&lang=yue-HK#S5JclBQUsKUeAhaM16M) · [櫻花青海波](https://ondondon.github.io/design-soul-lamps/?v=7&lang=yue-HK#SaJclBQUsKUeAhaM1Ad) · [櫻花枝](https://ondondon.github.io/design-soul-lamps/?v=7&lang=yue-HK#SfJclBQUsKUeAhaM1iP)

三款曲線格柵都係獨立平印，襯素面燈罩就睇得最清楚。條闊掣會按比例調整曲線，幼線最少約 1 mm，切片前請放大檢查花瓣、枝條同波紋嘅接位。木紋只供預覽。

[回角示範](https://ondondon.github.io/design-soul-lamps/?v=7#lattice)用素面配上下錯開嘅橫條。預設用素面罩壁配墨黑出頭榫架，四面都係疏排回角格柵。撳「木色間格」，先揀「四面」、「前後」或「左右」，再揀款式、疏密同木色。揀「跟木框」會跟住外框轉色，揀「無」會移除所選面向嘅格柵。改厚度同尺寸時會重算格柵，唔會改外框尺寸。

- 格柵厚 2 mm，條闊四面共用，可調 1.2 至 4.8 mm。短罩會按罩高限制條闊。疏密會改變規則間格嘅條數，回角、錯落、雙線同井字就改變線條位置。
- 每一組係獨立嘅平放 STL。前後印兩件 `grille-front-print-2.stl`，左右印兩件 `grille-side-print-2.stl`。只會匯出有揀款式嘅組別。格柵本身連外圍幼框，一件印好。STL 無顏色，請按壓縮包說明揀線材。
- 先裝燈罩，再將格柵由頂部滑入柱槽。格柵無卡扣。3MF 包括組裝位置同顏色資料，切片軟件對配色嘅支援有差異，請核對線材。未經實物試印。

### 罩壁紋點樣打印

STL 同 3MF 都有實際浮雕。外框尺寸同安裝位置不變，內壁平滑，外壁由設定厚度到最多厚 0.4 mm。例如揀 1 mm，最厚位置係 1.4 mm。疏密會按每塊罩壁嘅尺寸調整，兩端預留平邊。木色、纖維同光效只供預覽。建議先切片檢查橫線同細坑，試印短身版再決定密度。

## English

Open [the single HTML file](../docs/index.html) locally or visit the designer above. The single file uses built-in offline geometry. The hosted edition uses Sculta for mechanical parts. Drag to orbit, choose a front, exploded or base view, then adjust width, depth, height, lower gap, frame section and wall thickness in millimetres. A height change limits the gap to keep at least 24 mm of diffuser. Colours, grain and lighting are illustrative.

The default shade is plain. The bamboo blind combines vertical reeds and horizontal ties. Shoji grid, diamond folds, vertical flutes and horizontal ribs are also available. Each relief has three spacing options. Choose plain to return to a smooth shade. Whole repeats fit each panel. Both exports preserve the geometry. The wall setting is the minimum thickness, with up to 0.4 mm extra at the ridges. The inner surface is flat and the outer dimensions are unchanged. Check fine features in your slicer and test a short shade first.

### Projecting rails and tall builds

New designs and Reset use a plain four-panel shade, open top, ink-black corner lattice with wide spacing, and a Bambu LED tray. The 120 × 120 × 256 mm frame projects 12 mm at each end for an overall size of **144 × 144 × 280 mm**.

Select **Tall build** and choose a usable print size after allowing room for the brim, clips and any excluded area. The setting is a conservative limit on each axis. It divides the height into equal shade sections. Rails span the full width or depth, so each axis must fit including both ends. Frame heights reach 960 mm, plus 6–16 mm at each end. The following steps apply to projecting rails. The original flush frame is covered separately.

1. Test one corner with two sample rails, two matching end blocks and one square pin. Stand the pin in one foot. Fit X notch up and Y notch down. Cover with the other block. Slide apart without twisting. Start at 0.1 mm clearance per side.
2. Use four feet and substitute short posts for the top blocks. Repeat the rail joint above the posts. Each level of rails needs two X rails, two Y rails and four pins.
3. Seat slotted posts with their ledges down and inward. Slide flat panels into the inner tracks, or lower a vase sleeve through the middle. Fit the tray inside the first shade only. Slide grilles down the outside tracks. Asanoha leaf lines target 60% of the bar setting. Changing the cell count resets custom edits, so save the link first.
4. Insert new pins and add the next rails. Each boundary supports both adjoining sections. Repeat from the bottom up, checking stability at each level. Finish with four caps and the optional top diffuser. Lift from the base. No latches are provided.

In the 616 mm example the four rail sets start at 8, 104.8, 350.4 and 596 mm above the table. Each slotted post is 233.6 mm long. Use the STL inventory for quantities. Coupon parts are extra. The STEP package contains the mechanical frame and tray. Use the 3MF for assembled positions and individual STLs for slicing. No physical, stability or electrical tests have been performed. Unpowered fit checks only.

## Shade printing and top

Four panels is the default. Print flat, texture up, and slide into the inner post tracks. For a one-piece sleeve, use the matching single-track posts and grilles. Lower the sleeve between the posts. The slots take only grilles. The base, crown and tray are shared at the same dimensions.

Print only the solid shade-vase STL upright on a separate plate. In Bambu Studio enable Spiral vase, one wall, no infill, no supports, and zero top and bottom layers. Match the outer line width to the designer (0.45 mm by default). Check the preview for a continuous tube open at both ends. Test the 10 mm ring first. Print all other parts normally. The 3MF shows a hollow reference only.

The default is open. Print the optional lid smooth side down in normal mode. Fit its rim into the crown after assembly. It adds 1.2 mm above the frame. The three standard mounts use round seats and diagonal arms to reduce shading. No heat or lighting tests have been performed.

### Removable shade-bottom tray

The bottom frame stays open. Four post ledges carry the shade and insert at the same height. [Inspect the interior](https://ondondon.github.io/design-soul-lamps/?v=7#bambu) or switch to the opaque cover. The [four-claw ring](https://ondondon.github.io/design-soul-lamps/?v=7&lang=en#claws) uses the Ø59.6 × 8 mm disc in [Bambu’s MH001 CAD](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_3d_model.zip?v=1736767539). Default inside span 59.8 mm, centre opening Ø51.6 mm. Test the standalone ring first, claws up in normal mode. Replace it with the tray for assembly. Leave the cable between claws. Check fit without power. The E27 and E14 trays are open four-arm stands with 40.5 and 29.5 mm provisional openings. See the linked product examples above. The preview uses illustrative bulb heights. Check actual hardware dimensions. The 2 mm top margin is a geometric check only. Hardware is excluded from both exports.

The kit includes a short dual-track post and two strips. Try the shade strip in the inner groove and the grille strip in the outer groove. Changing the total panel thickness changes the post grooves. Print the socket and post coupon first. Each 4 mm deep socket has 0.1 mm clearance per side. Print the frame pockets up, posts horizontally, four shade panels flat with the texture up, LED pocket up and raised holders upside down. Seat the posts short end down with ledges facing inward. Slide each shade panel down the inner tracks of the new dual-track posts, texture out and place the tray inside the shade. Slide the grilles into the outer guides and cap with the crown. Lift the crown to reverse the process. Support the base when moving this gravity-fit prototype. No locks, wiring path or electrical retention are provided. This untested design is for unpowered fit checks only. Earlier glued parts are incompatible.

### Wood lattice panels

[Seigaiha](https://ondondon.github.io/design-soul-lamps/?v=7#S5JclBQUsKUeAhaM16M) · [Sakura waves](https://ondondon.github.io/design-soul-lamps/?v=7#SaJclBQUsKUeAhaM1Ad) · [Sakura boughs](https://ondondon.github.io/design-soul-lamps/?v=7#SfJclBQUsKUeAhaM1iP)

Print each curved lattice flat and pair it with a plain shade for contrast. The bar slider scales the curves proportionally, with a nominal minimum stroke near 1 mm. Check the petal, stem and wave junctions in the slicer preview. Wood grain is a visual effect only.

[Open the stepped corner sample](https://ondondon.github.io/design-soul-lamps/?v=7#lattice). The designer opens with widely spaced ink-black corner grilles on all four faces. In Lattice select all four faces, front/back or left/right. Select a design, spacing and a wood tone independently for each pair. Follow the frame colour or set a separate finish. Spacing changes the count of regular bars or the positions of decorative lines. Bar width is shared and ranges from 1.2 to 4.8 mm, limited on short shades.

Each panel is 2 mm deep with a continuous border. Print **two** copies of each included grille STL flat, using the filament colour listed in the ZIP. Slide the panels down the post guides. No clips are included. The 3MF stores base colours. Verify filament assignments in the slicer.

Print one base, one crown and four separate shade panels plus four copies of the horizontal post from the STL bundle. Check bed limits and wall paths in your slicer. Include the selected tray if present. The generic 3MF represents the assembled parts without a printer profile or plate layout.

In Build, clearance defaults to 0.1 mm per side (9 mm post, 9.2 mm socket). Choose 0.05–0.4 mm and use the same setting throughout the set. Check older parts before mixing versions. The Sculta STEP + SVG download includes frames, posts and the selected tray.

## Development

The view, STL and 3MF use the part definitions in the geometry script in [docs/index.html](../docs/index.html). The 3MF contains a single build item with seven to sixteen components. For geometry and export tests use Node 20 or newer.

```sh
node web/test.mjs
# Optional sample archives for inspection
node web/test.mjs exports/andon
```

[Sculta and combined application](../docs/sculta/README.md) under GPL-3.0-or-later. Original Andon code under [MIT](../LICENSE). Designs and presets under [CC BY 4.0](../LICENSE-DESIGNS.md).
