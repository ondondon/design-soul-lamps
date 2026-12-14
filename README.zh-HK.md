# 設計魂燈具 · Andon 日式行燈

[English](README.md) · **[開啟即時 3D 設計器](https://ondondon.github.io/design-soul-lamps/)** · [試印指南](web/README.md)

喺瀏覽器設計日式行燈，再下載模型試印。可以由直身、方形或橫長款開始，所有尺寸以毫米計。

## 罩底可拆燈座托板

[Bambu LED](https://ondondon.github.io/design-soul-lamps/#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/#e27) · [E14](https://ondondon.github.io/design-soul-lamps/#e14) · [拆裝打印](https://ondondon.github.io/design-soul-lamps/#build)

![三款罩底透視、完整燈罩、拆件圖同打印方向](images/andon-mounts.jpg)

托板放喺罩底內側，燈源藏喺罩壁入面，下面保持通空。燈座同燈膽只供示意。先印試插小樣，再按 STL 方向分件打印。角柱插入上下框，格柵滑入柱槽。詳見[組裝指南](web/README.md)。未經實物測試，只供無電試拼。

## 木色間格

**[試用回角配素面](https://ondondon.github.io/design-soul-lamps/#lattice)** · 可以四面同款，亦可以前後、左右分開揀款同木色。格柵可以配搭下方任何一款罩壁紋。

![七款木格柵及無間格預覽](images/andon-grilles.jpg)

上排由左至右係回角、錯落、障子、直櫺，下排係橫格、雙線、井字同無間格。可以調疏密同共用條闊，每件格柵厚 2 mm。

## 罩壁紋

![六款行燈罩壁紋預覽](images/andon-shades.jpg)

由左至右，上排係**竹簾、障子格、菱紋**，下排係**直坑、橫坑、素面**。除咗素面，其餘五款都可以揀疏、中、密。STL 同 3MF 都會保留浮雕，設定嘅罩壁厚度係最薄處嘅厚度，紋理最高位會厚多 0.4 mm。

1. 調整外闊、外深、總高、下方留空、框柱粗度同燈罩壁厚。
2. 揀無接口通底或自訂圓孔。用「托板俯視」檢查開孔，揀「拆件」睇配件嘅組裝位置。
3. 下載 **STL 分件包**去切片，或者用 **3MF 組裝檔**睇裝配效果。柱件印四支，每個格柵檔印兩件，其他各印一件。3MF 附分件配色，請喺切片軟件核對線材。

燈座孔徑係暫定值，請量度實物再試配。模型未經實物試印，木紋、布紋同光效只供預覽。

## 開發

下載 [docs/index.html](docs/index.html) 後，可以直接用瀏覽器離線開啟。用 Node 20 或以上版本執行 `node web/test.mjs`，就可以檢查模型幾何同匯出功能。詳見[貢獻指南](CONTRIBUTING.md)。

程式碼採用 [MIT](LICENSE)，設計同預設採用 [CC BY 4.0](LICENSE-DESIGNS.md)。

由香港 [設計魂有限公司 Design Soul Company Limited](https://designsoul.studio/) 製作。
