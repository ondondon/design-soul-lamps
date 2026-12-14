# Design Soul Lamps 設計魂燈具系統

**由室內設計師設計、開源嘅參數化 3D 打印燈具系統，為 Bambu Lab 打印機而設。**

[English](README.md)

## 日式行燈

**[開啟網頁即時 3D 設計器](https://ondondon.github.io/design-soul-lamps/)** · [試印指南同原始碼](web/README.md)

用滑桿或者輸入數字調整闊、深、高同框柱比例。可選無接口通底或自訂圓孔，下載分件 STL 或組裝 3MF。孔徑未核實，模型未經試印。

## OpenSCAD 燈罩系列

![風格預設](images/preview.png)

*侘寂 · 日式直紋 · 奶油扭紋 · 多面切角 · 包浩斯錐形*

坊間好多打印燈都係一款一個檔。Design Soul Lamps 係一個**系統**：

- **一個燈座接口，配無限燈罩**：所有燈罩用同一個標準接口（Bambu Lab LED Lamp Kit、E27、E14），換燈罩唔使重印燈座。
- **室內設計風格庫**：預設跟真實室內風格（侘寂、日式、包浩斯、奶油風、水晶切面）。
- **全參數化**：高度、半徑、肚位、壁厚、坑紋、切面、扭轉角度，全部喺 OpenSCAD Customizer 拉 slider 就改到。
- **以光為先（規劃中）**：揀房間同想要嘅光感，工具會建議形狀、壁厚同物料。

> **狀態：v0.1 初版。** 燈座尺寸**係暫定數字，未經實物驗證**。正式打印前請用游標卡尺量度你嘅硬件（見 [docs/interfaces.md](docs/interfaces.md)）。

## 快速開始

1. 安裝 [OpenSCAD](https://openscad.org/)（2021.01 或以上）。
2. 打開 `scad/shades/table_shade.scad`。
3. 開 **Window → Customizer**，喺下拉選單揀預設（例如「Wabi 侘寂」），或者自己拉 slider。
4. 按 **F6** 渲染，再 **File → Export → STL / 3MF**。
5. 用 Bambu Studio 切片：建議用半透明或原色 PLA、0.4 mm 噴嘴，2 層牆起步。

## 安全

只可以用 LED 光源。PLA 大約 55–60 °C 會變軟，切勿用鎢絲燈或者鹵素燈。接駁電源要符合本地電力規例，唔肯定就用有認證嘅燈具套件。

## 授權

- 程式碼：[MIT](LICENSE)
- 設計、預設同圖片：[CC BY 4.0](LICENSE-DESIGNS.md)

由香港 [設計魂有限公司 Design Soul Company Limited](https://designsoul.studio/) 製作。
