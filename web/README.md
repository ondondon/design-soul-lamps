# 行燈 Andon

[開啟即時設計器 · Launch designer](https://ondondon.github.io/design-soul-lamps/)

## 試印指南

1. 揀直身、方形或橫長，用滑桿或數字欄改外闊、外深、總高、下方留空、框柱粗度同罩壁厚度。尺寸單位係 mm。下方留空由底框頂面量到燈罩底，改總高時會保留最少 24 mm 罩高。
2. 「無接口」只保留四邊底框。其他選項會產生同框柱一樣厚、有中央圓孔嘅底板。Bambu LED Kit、E27、E14 只係孔徑起點，分別係 60、40.5、29.5 mm。請實量配件，連所需公差輸入最終孔徑。呢個版本無螺紋、卡扣、走線槽或固定件，亦未試裝。孔太大時無法下載，畫面暫時顯示通底。
3. 拖動模型或用方向鍵旋轉，按「正面」睇尺寸、「拆件」睇組裝關係、「底座俯視」睇開孔。木紋、亞麻布紋同亮度只係示意，輸出係平滑幾何件。
4. 下載 STL 分件包，解壓後匯入 Bambu Studio。底框、頂框、燈罩各印一件，平放嘅柱件印四支。檢查每件嘅尺寸、切片路徑同打印範圍。燈罩係上下通透嘅薄壁套筒，試印前先檢查每層有完整四邊。3MF 係組裝參考，無打印機設定，唔好直接當成排版檔打印。
5. 先試拼。將燈罩置中黏喺頂框下方，四支柱對齊四角，最後黏合底框。未經試印、負重、耐熱或電氣測試。請先當作無電源外殼原型。

## English

Open [the single HTML file](../docs/index.html) locally or visit the designer above. There are no build steps or runtime dependencies. Drag to orbit, choose a front, exploded or base view, then adjust width, depth, height, lower gap, frame section and wall thickness in millimetres. A height change limits the gap to keep at least 24 mm of diffuser. Colours, grain and lighting are illustrative.

The default is an open bottom frame. Other settings produce a flat plate with a circular through-hole. Nominal diameters are **unverified starting values** from the original project. Enter the final measured diameter including clearance. There is no thread, retainer, cable routing or snap fit. The design is an untested, unpowered enclosure prototype.

Print one base, crown and shade plus four copies of the horizontal post from the STL bundle. Check bed limits and wall paths in your slicer. Dry fit, centre and bond the shade under the crown, then align and bond the corner posts and base. The generic 3MF represents the assembled seven parts without a printer profile or plate layout.

## Development

The view, STL and 3MF use the part definitions in the geometry script in [docs/index.html](../docs/index.html). The 3MF contains a single build item with seven components. For geometry and export tests use Node 20 or newer.

```sh
node web/test.mjs
# Optional sample archives for inspection
node web/test.mjs exports/andon
```

Code under [MIT](../LICENSE). Designs and presets under [CC BY 4.0](../LICENSE-DESIGNS.md).
