# 行燈 Andon

[開啟即時設計器 · Launch designer](https://ondondon.github.io/design-soul-lamps/)

## 試印指南

1. 揀直身、方形或橫長，用滑桿或數字欄改外闊、外深、總高、下方留空、框柱粗度同罩壁厚度。尺寸單位係 mm。下方留空由底框頂面量到燈罩底，改總高時會保留最少 24 mm 罩高。
2. 「無接口」只保留四邊底框。其他選項會產生同框柱一樣厚、有中央圓孔嘅底板。Bambu LED Kit、E27、E14 只係孔徑起點，分別係 60、40.5、29.5 mm。請實量配件，連所需公差輸入最終孔徑。呢個版本無螺紋、卡扣、走線槽或固定件，亦未試裝。孔太大時無法下載，畫面暫時顯示通底。
3. 拖動模型或用方向鍵旋轉，按「正面」睇尺寸、「拆件」睇組裝關係、「底座俯視」睇開孔。「罩壁紋」預設為竹簾，有幼直紋同橫向綁線。障子格、菱紋、直坑、橫坑同竹簾都有疏、中、密可揀。揀素面就會輸出平滑燈罩。
4. 下載 STL 分件包，解壓後匯入 Bambu Studio。底框、頂框、燈罩各印一件，平放嘅柱件印四支，每個格柵檔印兩件。檢查每件嘅尺寸、切片路徑同打印範圍。燈罩係上下通透嘅薄壁套筒，試印前先檢查每層有完整四邊。3MF 係組裝參考，無打印機設定，唔好直接當成排版檔打印。
5. 先試拼。將燈罩置中黏喺頂框下方，四支柱對齊四角，最後黏合底框。未經試印、負重、耐熱或電氣測試。請先當作無電源外殼原型。

### 木色間格

[回角示範](https://ondondon.github.io/design-soul-lamps/#lattice)用素面配上下錯開嘅橫條。一般入口保留竹簾罩壁，預設無格柵。撳「木色間格」，先揀「四面」、「前後」或「左右」，再揀款式、疏密同木色。揀「跟木框」會跟住外框轉色，揀「無」會移除所選面向嘅格柵。改厚度同尺寸時會重算格柵，唔會改外框尺寸。

- 格柵厚 2 mm，條闊四面共用，可調 1.2 至 4.8 mm。短罩會按罩高限制條闊。疏密會改變規則間格嘅條數，回角、錯落、雙線同井字就改變線條位置。
- 每一組係獨立嘅平放 STL。前後印兩件 `grille-front-print-2.stl`，左右印兩件 `grille-side-print-2.stl`。只會匯出有揀款式嘅組別。格柵本身連外圍幼框，一件印好。STL 無顏色，請按壓縮包說明揀線材。
- 將格柵置中試拼喺燈罩外側，同頂框底面對齊，再黏合。格柵無卡扣。3MF 包括組裝位置同顏色資料，切片軟件對配色嘅支援有差異，請核對線材。未經實物試印。

### 罩壁紋點樣打印

STL 同 3MF 都有實際浮雕。外框尺寸同安裝位置不變，內壁平滑，外壁由設定厚度到最多厚 0.4 mm。例如揀 1 mm，最厚位置係 1.4 mm。疏密會按每塊罩壁嘅尺寸調整，兩端預留平邊。木色、纖維同光效只供預覽。建議先切片檢查橫線同細坑，試印短身版再決定密度。

## English

Open [the single HTML file](../docs/index.html) locally or visit the designer above. There are no build steps or runtime dependencies. Drag to orbit, choose a front, exploded or base view, then adjust width, depth, height, lower gap, frame section and wall thickness in millimetres. A height change limits the gap to keep at least 24 mm of diffuser. Colours, grain and lighting are illustrative.

The default bamboo blind combines vertical reeds and horizontal ties. Shoji grid, diamond folds, vertical flutes and horizontal ribs are also available. Each relief has three spacing options. Choose plain to return to a smooth shade. Whole repeats fit each panel. Both exports preserve the geometry. The wall setting is the minimum thickness, with up to 0.4 mm extra at the ridges. The inner surface is flat and the outer dimensions are unchanged. Check fine features in your slicer and test a short shade first.

The default is an open bottom frame. Other settings produce a flat plate with a circular through-hole. Nominal diameters are **unverified starting values** from the original project. Enter the final measured diameter including clearance. There is no thread, retainer, cable routing or snap fit. The design is an untested, unpowered enclosure prototype.

### Wood lattice panels

[Open the stepped corner sample](https://ondondon.github.io/design-soul-lamps/#lattice). The regular entry starts with no lattice. In 木色間格 select all four faces, front/back or left/right. Select a design, spacing and a wood tone independently for each pair. Follow the frame colour or set a separate finish. Spacing changes the count of regular bars or the positions of decorative lines. Bar width is shared and ranges from 1.2 to 4.8 mm, limited on short shades.

Each panel is 2 mm deep with a continuous border. Print **two** copies of each included grille STL flat, using the filament colour listed in the ZIP. Centre the panels on the outside of the shade, align with the underside of the crown, dry fit and bond. No clips are included. The 3MF stores base colours. Verify filament assignments in the slicer.

Print one base, crown and shade plus four copies of the horizontal post from the STL bundle. Check bed limits and wall paths in your slicer. Dry fit, centre and bond the shade under the crown, then align and bond the corner posts and base. The generic 3MF represents the assembled parts without a printer profile or plate layout.

## Development

The view, STL and 3MF use the part definitions in the geometry script in [docs/index.html](../docs/index.html). The 3MF contains a single build item with seven, nine or eleven components. For geometry and export tests use Node 20 or newer.

```sh
node web/test.mjs
# Optional sample archives for inspection
node web/test.mjs exports/andon
```

Code under [MIT](../LICENSE). Designs and presets under [CC BY 4.0](../LICENSE-DESIGNS.md).
