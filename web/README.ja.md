# Andon · 印刷・組立ガイド

[English](README.md) · [香港粵語](README.yue-HK.md) · [繁體中文](README.zh-HK.md) · [简体中文](README.zh-CN.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[デザイナーを開く](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#JcJVRUsKUeAhaM1lA) · [組み立て](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#build) · [README](../README.ja.md) · [▶ 3D 組み立て · 標準モデル](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=ja)

[▶ LED · 120 × 120 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=ja&step=seat#JcJVRUsKUeAhaM1lA) · [▶ LED · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=ja&step=seat#JcJFfaNkI2uhaM1Ct) · [LED 120 · STL](../docs/samples/andon-led-under-120.zip)

[▶ E27 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=ja#JcKFfsf2hq-v2T7alld) · [▶ E14 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=ja#JcLFf6fgP60Xp7m3l5a)

[♫ 格子の紹介・音楽付き · 40 s](https://ondondon.github.io/design-soul-lamps/showcase/?v=22&lang=ja) · [木枠の試し刷り · STL](https://ondondon.github.io/design-soul-lamps/samples/wood-v19.zip?lang=ja) · [錦鯉躍龍門 V8 · STL + SVG](https://ondondon.github.io/design-soul-lamps/samples/dragon-gate-v8.zip?lang=ja)

**V17 · 11 × 11 mm の柱、脚、柱頭を一直線に揃えました。V16 の横桟、溝付き柱とオプションのふたは交換してください。シェードと格子は再利用できます。布目はプレビューのみです。**

> [!WARNING]
> 通電せずに仮組みするための試作モデルです。実機での印刷、安定性、耐荷重、耐熱性、電気安全の試験は行っていません。配線溝、電装品の固定具、ロックはありません。移動時は底を支えてください。

リセットすると、天板なし、無地のパネル4枚、四面とも間隔の広い墨黒の角飾り、Bambu LED 用トレイに戻ります。枠は 120 × 120 × 256 mm。両端が各 13.8 mm 突き出すため、外形は **144 × 144 × 280 mm** です。

標準では枠に深さ最大 0.4 mm の木目の溝が入ります（STL、3MF）。「枠の表面」で「平滑」を選ぶと溝を省けます。STEP は平滑で、どちらも継ぎ手の寸法は同じです。 木目は横桟と柱それぞれの長手方向に沿います。 横桟上面に木目、柱頭に年輪が入ります。データの向きのまま、X の切り欠きは上、木目付き Y は下にして印刷。下向きの切り欠きはプレートから支え、柱頭と上枠の穴のブリッジを確認してください。

[木目の溝](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#JcJVRUsKUeAhaM1lA) · [平滑](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#FJcJVRUsKUeAhaM1_c)

**木枠の試し刷り · ↑** 枠のみ。上面だけに木目が入ります。そのままの向きで印刷し、溝付きの柱の下にビルドプレートからサポートを付けてください。ほぞ穴のブリッジを確認し、木目を外に向けて組み立てます。

<p align="center">
<img src="../images/andon-ink-build.jpg" alt="部品一覧" width="45%">
<img src="../images/andon-ink-inside.jpg" alt="光源用トレイ" width="45%">
</p>

## 1 · はめ合いの確認

幅、奥行き、高さ、下枠上面からシェード下端までの隙間を決めます。シェードの高さは 24 mm 以上確保します。まず試験片をダウンロードします。クリアランスは全体で統一し、初期値は**片側 0.1 mm**、調整範囲は −0.1–0.5 mm です。例として 9 mm 角の柱には 9.2 mm 角の穴を使います。

> ⚠ 片側 0.1 mm が標準です。むやみに変更しないでください。負値は干渉、ゼロは隙間なし、広すぎると緩みます。まず試験片で確認してください。

### 出組み枠

V19 · `cross-rail-x.stl` × 1 · `cross-rail-y.stl` × 1 · `foot.stl` × 1 · `top-cap.stl` × 1 · `square-key.stl` × 1

試験用の桟2本、端部ブロック2個、角ピン1本を印刷します。脚にピンを差し、X の切り欠きを上、Y を下にして交差させ、もう一方のブロックをかぶせます。ねじらずに抜き差しできるか確認します。

### 通常

`socket.stl` · `short-post.stl`

受け穴を上向きに、短い柱を横向きに印刷し、深さ 4 mm の穴で試します。上枠の穴は木目付きなら下、平滑なら上。

### パネル4枚

`dual-track-post.stl` · `shade-strip.stl` · `grille-strip.stl`

短い柱の内溝にシェードの試験片、外溝に格子の試験片を差し込みます。

## 2 · 部品一覧 · 49

「印刷時間の目安」を開くと種類別の時間が表示されます。組み立て一覧の時間は各行の全個数分です。 [PrusaSlicer ↗](print-time.md)

表は初期設定で各ファイルを印刷する合計数です。設計を変えた場合は新しい ZIP の部品表を優先してください。試験片は別です。

| 部品一覧 | ファイル | 個数 |
|---|---|---:|
| 前後の桟 | `beam-x-print-6.stl` | 6 |
| 側面の桟 | `beam-y-print-6.stl` | 6 |
| 脚 | `foot-print-4.stl` | 4 |
| 柱頭 | `top-cap-print-4.stl` | 4 |
| 下の短柱 | `short-post-print-4.stl` | 4 |
| 溝付き柱 | `guide-post-print-4.stl` | 4 |
| 角ダボ | `square-key-print-8.stl` | 8 |
| 角ダボ | `middle-pin-21.4-print-4.stl` | 4 |
| 前面パネル | `shade-front.stl` | 1 |
| 右パネル | `shade-right.stl` | 1 |
| 背面パネル | `shade-back.stl` | 1 |
| 左パネル | `shade-left.stl` | 1 |
| 前後の格子 | `grille-front-print-2.stl` | 2 |
| 左右の格子 | `grille-side-print-2.stl` | 2 |
| 横木下の受け板 | `adapter-bambu.stl` | 1 |

横桟上面に木目、柱頭に年輪が入ります。データの向きのまま、X の切り欠きは上、木目付き Y は下にして印刷。下向きの切り欠きはプレートから支え、柱頭と上枠の穴のブリッジを確認してください。

## 3 · シェードと天板

### パネル4枚

前後左右の4枚は平滑面を下にして別々に印刷し、新しい二重溝の柱と組み合わせます。

竹すだれ · 障子格子 · 菱紋 · 縦溝 · 横リブ · 無地 · [織り目](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#JcJVRYRiWwp7MC-dz6nOof)

縦糸と横糸が交互に 0.4 mm 浮き上がります。平らな裏面を下にし、無地から切り替える場合は溝の広い専用の柱を使います。 [▶ 3D](https://ondondon.github.io/design-soul-lamps/assembly/?v=24&lang=ja#JcJVRYRiWwp7MC-dz6nOof) · [40 × 40 mm · STL](../docs/samples/andon-weave-40.zip)

短いパネルで模様を試します。内面は平らで、模様は3段階の間隔で端まで収まります。壁厚 1 mm の場合、凸部は最大 1.4 mm です。総厚が変われば対応する柱も再印刷します。

### [花瓶モード](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#vase)

Bambu Studio · `shade-vase-test-10mm-spiral-only.stl` → `shade-vase-spiral-only.stl`

高さ 10 mm の試験リングはシェードと同じ花瓶設定で別プレートに印刷します。 ソリッド形状の shade-vase STL だけを別プレートに立て、スパイラル花瓶モードで印刷します。外周 1、上下層 0、充填 0%、サポートなし、外壁線幅 0.45 mm。両端が開いた一重の連続壁を確認し、他の部品は通常モードで印刷します。

専用の一溝の柱を使い、筒を柱の間に下ろします。溝は格子専用です。寸法が同じなら枠とトレイは共用できます。天板は通常モードで滑らかな面を下にして印刷し、最後に位置決めの縁を下にしてはめます。高さが 1.2 mm 増します。

## 4 · 光源用トレイ

[Bambu LED](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#e27) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#e14)

底は開いたままで、トレイはシェード下端に合わせて上下します。内部透視の破線はシェードの縁です。リング単体で確認してから、本体用トレイに交換します。

### [Bambu LED Lamp Kit 001](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#claws) · [MH001 CAD](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_3d_model.zip?v=1936767539)

`bambu-4claw-test-only.stl` → `adapter-bambu.stl`

**LED · 横木下の受け板**　下の短柱 9.4 mm × 4 → 角ダボ 21.4 mm × 4 → 横木下の受け板 2.4 mm · 爪を上にして四隅の角穴を中段のピンに通し、横木4本を取り付けます。LEDは通電せずに試してください。 標準の厚さ8 mmのLEDは横木上面より3 mm低くなります。同じZIPの短柱とピンを使ってください。

四つ爪リング · LED Ø59.6 × 8 mm · 爪の内寸 Ø59.80 mm · 中央穴 Ø51.6 mm · 爪を上にして平置きで印刷。外径と底から縁までの高さを測り、通電せずに試してください。ケーブルは爪の間へ。きつい場合や挟む場合は中止してください。

### Creative Cables · [E27](https://www.creative-cables.com/products/kit-socket-e27-in-thermoplastic-with-double-ring-for-lampshade-white) · [E14](https://www.creative-cables.co.uk/products/socket-kit-e14-in-thermoplastic-with-double-ring-for-lampshade-white)

ほぞ組みのパネル式では、幅・奥行き・柱幅・下部の間隔に合わせて A の腕と受けが移動します。穴径と高さ 60 mm は一定です。設計画面の A から専用 STL を取得してください。下のキットは標準の 120 × 120 mm 枠用です。

**A · 160 × 130 mm**　[E27](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=ja#JcKFfsf2hq-v2T7alld) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=ja#JcLFf6fgP60Xp7m3l5a)

**A · 120 × 120 mm · +60 mm · 2.4 mm**　[E27 Ø40.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=ja#JcKVRaXrtC4w2T7alFI) · [E14 Ø28.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=ja#JcLVRQWF_i6Xp7m3lDP)

リングと4本の腕を一体で裏返して印刷します。別刷りの受け4個を横木の下の21.4 mm角ピンに取り付け、腕を7.6 mm差し込みます。抜け止めなし。通電せず仮組みのみ。

[E27 STL + 3MF](../docs/samples/andon-a60-e27.zip) · [E14 STL + 3MF](../docs/samples/andon-a60-e14.zip)

#### フラット枠・花瓶モード・従来の穴径

丸い台座の4本のアームを四隅の受けに載せます。通電しない仮組み専用です。

4本の腕がある台座は逆さに印刷します。板厚は 3 mm、仮の穴径は E27 が 40.5 mm、E14 が 29.5 mm です。ソケットの口から電球の先までを測ります。表示例は順に 60 mm と 44 mm。上部の 2 mm は形状確認用の余裕です。器具は出力に含まれないため、実物を測ってください。

## 5 · 木目調の格子

[登竜門](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#P14JclBQAy-M9F1.j0.k0.l0.m06N) · [月夜の富士](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#P24JclBQAy-M9F1.10.10Zc)

各面を押して個別に編集。細線、狭い穴、孤立部は推定です。図を押すと枠幅 2 mm の実寸試験片を保存できます。月夜の富士は厚さの差が 0.4 mm の平面パネル4枚。透光性を先に確認してください。

[青海波](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#S5JclBQUsKUeAhaM16M) · [桜と波](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#SaJclBQUsKUeAhaM1Ad) · [桜の枝](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#SfJclBQUsKUeAhaM1iP) · [角飾り](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#lattice) · [麻の葉](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#K8759mz)

[01 錦鯉](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ja#W9JclBQUsKUeAhaM1US) · [02 雲龍](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ja#WiJclBQUsKUeAhaM1Aq) · [03 猛虎](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ja#WrJclBQUsKUeAhaM192) · [04 般若](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ja#WAJclBQUsKUeAhaM1Gc) · [05 鳳凰](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ja#WJJclBQUsKUeAhaM1-e) · [06 白蛇](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ja#WSJclBQUsKUeAhaM1Yp) · [07 九尾の狐](https://ondondon.github.io/design-soul-lamps/?v=9&lang=ja#W_JclBQUsKUeAhaM1uB)

**和彫 · 格子の比率を固定。高さに合わせて幅や奥行きを調整します。 97.4 ∶ 215.9** · 間隔と桟幅の設定は和彫には適用されません。縮小時はスライサーで細部を確認してください。

四面一括または前後と左右の組ごとに選びます。枠と同色、別の色、格子なしを指定できます。格子は厚さ 2 mm。桟幅は四面共通で 1.2–4.8 mm、背が低い場合は上限が下がります。麻の葉は三角形を押して編集します。マス数を変える前にリンクを保存してください。

格子は各段で各ファイルを2枚ずつ平らに印刷。麻の葉の線幅は桟幅の60%。

花びら、枝、波のつなぎ目をスライサーで拡大します。曲線の設計上の最小幅は約 1 mm。繊維、光はプレビュー効果で、凹凸と格子の抜きは実際の形状です。

## 6 · 組み立て

### 出組み枠

各段の枠には X 桟2本、Y 桟2本と角ピン4本を使います。上下の段で境界の枠を共用し、同じ格子を繰り返します。

**LED · 120 × 120 mm**

1. 脚に角ダボを差し、X 桟の切り欠きを上、Y 桟を下にして重ねます。
2. 下の短柱 9.4 mm × 4 → 角ダボ 21.4 mm × 4 → 横木下の受け板 2.4 mm · 爪を上にして四隅の角穴を中段のピンに通し、横木4本を取り付けます。LEDは通電せずに試してください。
3. X × 2 ↑ → Y × 2 ↓ → 四つ爪リング · LED Ø59.6 × 8 mm · 爪の内寸 Ø59.80 mm · 中央穴 Ø51.6 mm · 爪を上にして平置きで印刷。外径と底から縁までの高さを測り、通電せずに試してください。ケーブルは爪の間へ。きつい場合や挟む場合は中止してください。
4. 溝付き柱 × 4
5. シェード4枚を模様が外側になるように内溝へ差し込みます。外溝は格子用です。
6. 格子を柱の溝に合わせ、上から下まで滑り込ませます。
7. 上段も同様に組み、柱頭を付けます。上から分解します。
8. **天板ありの場合** · `shade-lid.stl` · 天板の段差を下にして載せます。

### 分割印刷

[作例 · 201 × 201 × 616 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#M37VK87nTVvHoBK2tU) · [136 × 136 × 256 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#K8759mz)

ブリムやクリップの分を差し引いた印刷可能寸法を指定します。枠の高さは最大 960 mm で等分されます。桟は分割されないため、幅と奥行きに両端各 7.8–17.8 mm の突き出しを含めてください。

段・下から桟、角ダボ、柱とパネルを繰り返します。トレイは最下段のみ。各段の安定を確認。

高さ 616 mm の作例では印刷可能寸法を 250 mm とし、各枠の下面は机から 8、104.8、350.4、596 mm の位置にあります。溝付き柱は各 233.6 mm です。

### [通常](https://ondondon.github.io/design-soul-lamps/?v=24&lang=ja#AA1uN)

1. 下枠をほぞ穴を上にして置きます。中央は空けたままで、照明は置きません。
2. 4 本の柱の短い端を下枠に差し込みます。受けは内向き、長い溝は上向きです。
3. シェード4枚を模様が外側になるように内溝へ差し込みます。外溝は格子用です。
4. 丸い台座の4本のアームを四隅の受けに載せます。通電しない仮組み専用です。
5. 格子を柱の溝に合わせ、上から下まで滑り込ませます。
6. 上枠をほぞ穴を下にして 4 本の柱にかぶせます。分解は逆の手順です。

## 7 · 出力ファイルの確認

STL は指定の向きで個別にスライスします。3MF は組立位置と参考色を示し、印刷設定は含みません。フィラメントの割り当てを確認します。ウェブ版の Sculta による STEP + SVG は枠、柱と選択したトレイが対象です。ローカル HTML は内蔵の形状計算を使います。

[HTML](../docs/index.html) · [Sculta](../docs/sculta/README.md) · [MIT](../LICENSE) · [CC BY 4.0](../LICENSE-DESIGNS.md)
