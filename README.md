# Design Soul Lamps · Andon 行燈

[繁體中文](README.zh-HK.md) · **[Open the live 3D designer](https://ondondon.github.io/design-soul-lamps/)** · [Print guide](web/README.md)

Design a Japanese lantern in your browser and download the parts for 3D printing. Start with a tall, square or wide frame, then adjust the dimensions in millimetres.

## Removable light tray

[Bambu LED](https://ondondon.github.io/design-soul-lamps/#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/#e27) · [E14](https://ondondon.github.io/design-soul-lamps/#e14) · [Assembly and printing](https://ondondon.github.io/design-soul-lamps/#build)

![Three cutaway views, complete lantern, exploded view and print orientations](images/andon-mounts.jpg)

The insert rests inside the bottom of the shade. The space below stays open. Preview hardware is excluded from print files. Print the fit coupon first, then use the separate oriented STLs. The frame uses gravity-fit joints and slide-in grilles. See the [assembly guide](web/README.md) before printing. For unpowered fit checks only.

## Wood lattice panels

**[Try the stepped corner design](https://ondondon.github.io/design-soul-lamps/#lattice)** · Choose a layout and wood tone for all four faces or set the front/back and left/right pairs separately. Combine any lattice with the shade textures below.

![Seven lattice layouts and a bare shade](images/andon-grilles.jpg)

Top row from left to right shows stepped corners, offset panels, shoji and vertical slats. Bottom row shows horizontal rails, paired lines, a four-bar grid and no lattice. Set the spacing and shared bar width. Panels are 2 mm deep.

## Shade textures

![Six Andon shade patterns in the live preview](images/andon-shades.jpg)

From top left, the designs are **bamboo blind, shoji grid, diamond folds, vertical flutes, horizontal ribs and plain**. Choose open, medium or fine spacing on any raised pattern. The STL and 3MF files include the relief. The wall setting is the minimum thickness, with up to 0.4 mm added at the ridges.

1. Set the width, depth, height, lower gap, post size and shade thickness.
2. Choose an open base or a circular opening. Use the base view to check the hole and the exploded view to see how the parts fit together.
3. Download the **STL bundle** for slicing or the **3MF assembly** for reference. Print four posts, two copies of each included grille file and one copy of each remaining part. The 3MF includes base colours. Assign the actual filaments in your slicer.

The mount diameters are provisional. Measure your hardware and check the fit before assembly. The enclosure has not been test printed. Wood grain, fabric and lighting are preview effects.

## Development

Open [docs/index.html](docs/index.html) locally to run the designer offline. Run `node web/test.mjs` with Node 20 or newer to check the geometry and exports. See the [contribution guide](CONTRIBUTING.md).

Code under [MIT](LICENSE). Designs and presets under [CC BY 4.0](LICENSE-DESIGNS.md).

Made by [Design Soul Company Limited 設計魂](https://designsoul.studio/), Hong Kong.
