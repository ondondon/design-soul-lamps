<div align="center">

# Design Soul Lamps · Andon 行燈

**Design a Japanese andon lantern in your browser, then download the parts for 3D printing.**

[![Open the designer](https://img.shields.io/badge/Open-live%203D%20designer-994a31?style=for-the-badge)](https://ondondon.github.io/design-soul-lamps/)

[![Tests](https://github.com/ondondon/design-soul-lamps/actions/workflows/andon.yml/badge.svg)](https://github.com/ondondon/design-soul-lamps/actions/workflows/andon.yml)
[![Andon MIT](https://img.shields.io/badge/Andon-MIT-blue.svg)](LICENSE) [![Sculta GPL](https://img.shields.io/badge/Sculta-GPL--3.0%2B-775744.svg)](docs/sculta/README.md)
[![Designs: CC BY 4.0](https://img.shields.io/badge/designs-CC%20BY%204.0-lightgrey.svg)](LICENSE-DESIGNS.md)

[繁體中文](README.zh-HK.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Print and assembly guide](web/README.md) · [Roadmap](docs/roadmap.md) · [Contributing](CONTRIBUTING.md)

![Three cutaway views, complete lantern, exploded view and print orientations](images/andon-mounts.jpg)

</div>

> [!WARNING]
> **Prototype, not yet test printed.** The geometry passes automated checks, but no physical print, load, heat or electrical test has been done. There is no cable channel or electrical retention. Use the files for unpowered fit checks only.

## Contents

- [What you can do](#what-you-can-do)
- [Quick start](#quick-start)
- [Sizes and limits](#sizes-and-limits)
- [Shade textures](#shade-textures)
- [Wood lattice panels](#wood-lattice-panels)
- [Light trays](#light-trays)
- [Parts and printing](#parts-and-printing)
- [Assembly](#assembly)
- [Downloads](#downloads)
- [FAQ](#faq)
- [Development](#development)
- [Licence](#licence)

## What you can do

| | |
|---|---|
| 🏮 **Live 3D preview** | Drag to orbit with a warm lit-shade effect, and switch between front, base and exploded views. |
| 📐 **Fully parametric** | Set width, depth, height, lower gap, post size and wall thickness in millimetres. |
| 🎋 **6 shade textures** | Bamboo blind, shoji grid, diamond folds, vertical flutes, horizontal ribs and plain. |
| 🪵 **7 lattice layouts** | Separate wood-tone panels for the front/back and left/right pairs. |
| 💡 **3 light trays** | Bambu LED, E27 and E14 trays that swap without changing the frame. |
| 🧩 **Glue-free assembly** | Drop-in posts, a lift-off crown and slide-in grilles. |
| 🖨️ **Print-ready files** | Oriented STL parts, an assembled 3MF with colours and a fit coupon. |
| 🈯 **Five languages** | English, 繁體中文, 简体中文, 日本語 and 한국어, switchable in the header. |
| 🌐 **No install** | Sculta runs in the browser. No sign-in or model upload. |

## Quick start

1. Open the **[designer](https://ondondon.github.io/design-soul-lamps/)** and pick the tall, square or wide preset.
2. Adjust the dimensions, then choose a shade texture and wood tone.
3. Optional: add lattice panels under **Lattice** and choose a light tray under **Light tray**.
4. Open **Build** and print the fit coupon first to check the joint tolerance.
5. Download the **STL bundle** for slicing, or the **3MF assembly** to see how everything fits.

Direct links: [Bambu LED](https://ondondon.github.io/design-soul-lamps/#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/#e27) · [E14](https://ondondon.github.io/design-soul-lamps/#e14) · [Lattice sample](https://ondondon.github.io/design-soul-lamps/#lattice) · [Assembly and printing](https://ondondon.github.io/design-soul-lamps/#build)

The designer opens in English. Use the **EN / 繁 / 简 / 日 / 한** switch in the header for Traditional Chinese, Simplified Chinese, Japanese or Korean. Your choice is remembered, and `?lang=zh-HK`, `?lang=zh-CN`, `?lang=ja` or `?lang=ko` links straight to a language.

## Sizes and limits

| Preset | Width × depth × height | Lower gap | Post | Wall |
|---|---|---|---|---|
| Tall 直身 (default) | 120 × 120 × 240 mm | 66 mm | 9 mm | 1.0 mm |
| Square 方形 | 150 × 150 × 166 mm | 32 mm | 10 mm | 1.0 mm |
| Wide 橫長 | 210 × 108 × 145 mm | 25 mm | 9 mm | 1.0 mm |

| Setting | Range |
|---|---|
| Width, depth | 90 to 300 mm |
| Height | 95 to 450 mm |
| Lower gap | From 4 mm. The designer keeps at least 24 mm of shade. |
| Post size | 7 to 16 mm |
| Shade wall | 0.8 to 2.0 mm |
| Lattice bar width | 1.2 to 4.8 mm, limited on short shades |
| Custom round opening | 8 to 200 mm |
| Bulb height (E27, E14) | 25 to 140 mm |

The lower gap is the distance from the top of the base frame to the bottom edge of the shade. Check every part against your printer's bed size in the slicer.

## Shade printing and top

[Open the vase example](https://ondondon.github.io/design-soul-lamps/?lang=en&mode=vase&lid=1#bambu)

- **Four panels** — Four panels is the default. Print flat, texture up, and slide into the inner post tracks. For a one-piece sleeve, use the matching single-track posts and grilles. Lower the sleeve between the posts. The slots take only grilles. The base, crown and tray are shared at the same dimensions.
- **Spiral vase** — Print only the solid shade-vase STL upright on a separate plate. In Bambu Studio enable Spiral vase, one wall, no infill, no supports, and zero top and bottom layers. Match the outer line width to the designer (0.45 mm by default). Check the preview for a continuous tube open at both ends. Test the 10 mm ring first. Print all other parts normally. The 3MF shows a hollow reference only.
- **Top diffuser** — The default is open. Print the optional lid smooth side down in normal mode. Fit its rim into the crown after assembly. It adds 1.2 mm above the frame. The three standard mounts use round seats and diagonal arms to reduce shading. No heat or lighting tests have been performed.

## Shade textures

![Six Andon shade patterns in the live preview](images/andon-shades.jpg)

| Texture | Look |
|---|---|
| **Bamboo blind 竹簾** (default) | Fine vertical reeds tied with evenly spaced horizontal lines |
| **Shoji grid 障子格** | Rectangular paper-screen grid |
| **Diamond folds 菱紋** | Diagonal folded facets |
| **Vertical flutes 直坑** | Upright grooves |
| **Horizontal ribs 橫坑** | Stacked horizontal bands |
| **Plain 素面** | Smooth shade |

- Every raised texture comes in open, medium and fine spacing. Whole repeats are fitted to each panel.
- The relief is real geometry in both the STL and the 3MF.
- The wall setting is the minimum thickness. Ridges add up to 0.4 mm, so a 1.0 mm wall peaks at 1.4 mm.
- The inner face stays flat and the outer dimensions do not change.

## Wood lattice panels

**[Try the stepped corner sample](https://ondondon.github.io/design-soul-lamps/#lattice)**

![Seven lattice layouts and a bare shade](images/andon-grilles.jpg)

Top row, left to right: stepped corners 回角, offset panels 錯落, shoji 障子, vertical slats 直櫺. Bottom row: horizontal rails 橫格, paired lines 雙線, four-bar grid 井字, no lattice.

- **Five wood tones:** walnut, white oak, ink black, cherry and light maple. A panel can also follow the frame colour.
- **Per-pair control:** style all four faces together, or set the front/back and left/right pairs separately.
- **Adjustable:** spacing changes the bar count on regular layouts and the line positions on decorative ones. Bar width is shared across all faces.
- **Separate parts:** each panel is 2 mm deep with a continuous border, prints flat in one piece and combines with any shade texture.

Wood grain, fabric fibres and lighting are preview effects. The printed colour comes from your filament.

## Light trays

The tray sits inside the bottom of the shade, so the shade covers the light source and the space below stays open. Use **Inside** to look inside and **Full shade** to see the finished lantern.

| Tray | Design | Default opening | Reference hardware |
|---|---|---|---|
| **Bambu LED** | Flat tray with a blind pocket, 1.4 mm deep over a 1.6 mm floor | Ø60 mm | [Bambu Lab LED Lamp Kit 001](https://bambu-lab-global.myshopify.com/products/led-lamp-kit-001), listed as Ø59 × 18 mm |
| **E27** | Raised four-arm seat, 3 mm plate | Ø40.5 mm | [Creative Cables E27 double-ring kit](https://www.creative-cables.com/products/kit-socket-e27-in-thermoplastic-with-double-ring-for-lampshade-white) |
| **E14** | Raised four-arm seat, 3 mm plate | Ø29.5 mm | [Creative Cables E14 double-ring kit](https://www.creative-cables.co.uk/products/socket-kit-e14-in-thermoplastic-with-double-ring-for-lampshade-white) |
| **Custom** | Round opening of your own size | 8 to 200 mm | Your own measurement |
| **None** | Open base, no tray | n/a | n/a |

- Opening sizes are provisional. Measure your own hardware before printing.
- For E27 and E14, enter the bulb height. The designer warns and pauses the export when the bulb would pass the top of the shade. That check allows a 2 mm geometric margin. It is not a heat or safety clearance.
- The LED disc, sockets and bulbs in the preview are for scale only and are never exported.
- Swapping the light source only needs a new tray. The frame, posts, shade and grilles stay the same.

## Parts and printing

| Part | Copies | Print orientation |
|---|---|---|
| Base frame | 1 | Sockets facing up |
| Crown (top frame) | 1 | Upside down, sockets facing up |
| Post | 4 | Lying flat |
| Shade panels (front, right, back, left) | 4 | Print each file once, flat, texture up |
| Spiral vase | 1 | Upright, separate plate |
| Top diffuser | 1 | Smooth side down, normal mode |
| Lattice panel, front/back | 2 | Flat |
| Lattice panel, left/right | 2 | Flat |
| Bambu LED tray | 1 | Pocket facing up |
| E27 or E14 tray | 1 | Upside down |

Lattice panels and the tray are only included when selected. STL files carry no colour, so follow the filament list inside the ZIP.

**For four panels only** — Print the four shade panels separately, smooth side down. Use the matching dual-track posts.

**Print the fit coupon first.** It is a short post with a matching corner socket. Each socket is 4 mm deep with 0.1 mm of clearance per side. Confirm the fit before printing a whole lantern. The kit includes a short dual-track post and two strips. Try the shade strip in the inner groove and the grille strip in the outer groove. Changing the total panel thickness changes the post grooves.

In **Build**, set clearance per side from 0.05 to 0.4 mm. The default 9 mm post fits a 9.2 mm square socket. The same setting adjusts the shade, grille guides and tray perimeter. It leaves the hardware bore unchanged. Print matching parts with the same setting.

## Assembly

1. Stand the base frame with its sockets facing up.
2. Push the short end of each post into the base. The support ledges face inward and the long guide slots face up.
3. **For four panels only** — Slide all four shade panels down the inner tracks with the texture facing out. Use the outer tracks for grilles.
4. Place the tray inside the shade from above.
5. Slide the lattice panels down the post guides.
6. Cap the lantern with the crown, sockets facing down.

Reverse the steps to take it apart. The lantern is held by its own weight and has no clips, so support the base when moving it. Parts from the earlier glued version are not compatible. Full details are in the [print and assembly guide](web/README.md).

## Downloads

| File | Use |
|---|---|
| **STL bundle** (`…-stl.zip`) | Separate, pre-oriented parts for slicing, plus a filament list |
| **3MF assembly** (`.3mf`) | Assembled reference with base colours. No printer profile or plate layout. |
| **Sculta · STEP + SVG** | Frame, posts and optional tray, editable Pipe file and a socket gap check. Shade and grilles are included only in STL and 3MF. |
| **Single STL parts** | Download part by part from Build |
| **Fit coupon** | Short post and corner socket for a tolerance test |

File names record the texture, spacing, size and tray, for example `andon-4panel-1.4mm-open-bamboo-normal-120x120x240-bambu-60-fit-0.1mm-stl.zip`. Slicers differ in how they read 3MF colours, so check the filament assignments.

## FAQ

**Do I need to install anything or sign in?**
No. Everything runs in the browser and the models are generated on your device.

**Can I use it offline?**
Save [docs/index.html](docs/index.html) for offline preview, fit coupons, STL and 3MF using the built-in geometry code. Use the hosted designer for Sculta and STEP + SVG.

**Can I sell prints?**
Yes, with credit. See the [design licence](LICENSE-DESIGNS.md).

**Which filament should I use?**
The shade works best in a translucent white or warm white filament and the frame in a wood-tone filament. Because nothing has been test printed yet, please treat this as a starting point and share your results.

**Is it safe to wire up?**
Not yet. See the warning at the top.

## Development

Serve [docs/](docs/) over HTTP. [Sculta](docs/sculta/README.md) generates the frames, posts, fit coupon and tray in a Web Worker for online exports. The preview, shade and lattice meshes use the original parametric code.

```sh
node web/test.mjs                # geometry and export checks, Node 20 or newer
node web/test.mjs exports/andon  # also write sample archives for inspection
```

The suite covers 25 dimension and mount cases, 128 shade cases and 336 lattice parts, and runs on every push and pull request. (Sculta × 26, Shade printing and top × 64)

```
docs/index.html   designer, geometry, exporters and the five interface languages
docs/roadmap.md   roadmap
web/README.md     print and assembly guide
web/test.mjs      geometry and export tests
images/           README previews
```

Test prints and hardware measurements are the most useful contributions right now. See the [contribution guide](CONTRIBUTING.md) and the test print issue template.

## Licence

Code under [MIT](LICENSE). Designs and presets under [CC BY 4.0](LICENSE-DESIGNS.md). Please credit "Design Soul Lamps by Design Soul Company Limited — https://designsoul.studio/".

The combined application with [Sculta](docs/sculta/README.md) is distributed under GPL-3.0-or-later.

## Credits

Design and project direction by Design Soul Company Limited. [OpenAI Codex](https://openai.com/codex/) assisted with coding, documentation and tests. The mechanical models use [Sculta](https://github.com/wrong-nebula/sculta) by wrong-nebula and contributors.

Bambu Lab and Creative Cables are named for hardware reference only. This project is not affiliated with or endorsed by them.

---

<div align="center">

Made in Hong Kong by [Design Soul Company Limited 設計魂有限公司](https://designsoul.studio/)

</div>
