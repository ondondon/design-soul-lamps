# Design Soul Lamps

**An open-source, parametric 3D-printed lamp system for Bambu Lab printers — designed by an interior designer.**

[繁體中文](README.zh-HK.md)

## Andon · Japanese lantern

**[Open the live 3D designer](https://ondondon.github.io/design-soul-lamps/)** · [Print guide and source](web/README.md)

Change width, depth, height and frame proportions. Choose an open base or a customisable circular opening. Download separate STL parts or an assembled 3MF. The mount holes are provisional and the design has not been test printed.

## OpenSCAD collection

![Style presets](images/preview.png)

*Wabi · Japanese Ribbed · Cream Twist · Faceted Crystal · Bauhaus Cone*

Most printable lamps are one-off models. Design Soul Lamps is a **system**:

- **One mount interface, many shades.** Every shade attaches through a standard collar (Bambu Lab LED Lamp Kit, E27, E14), so you can swap a shade without reprinting the base.
- **A style library from interior design.** Presets based on real interior styles (Wabi-sabi, Japanese, Bauhaus, Cream, Crystal), not random shapes.
- **Fully parametric.** Height, radii, belly, wall, ribs, facets and twist are all sliders in the OpenSCAD Customizer.
- **Light-first design (roadmap).** Pick the room and the mood of light you want, and the tool suggests the shape, wall thickness and filament.

> **Status: v0.1, early.** Mount dimensions are **placeholders and not yet verified**. Measure your hardware with calipers before printing a final part (see [docs/interfaces.md](docs/interfaces.md)).

## Quick start

1. Install [OpenSCAD](https://openscad.org/) (2021.01 or newer).
2. Open `scad/shades/table_shade.scad`.
3. Open **Window → Customizer**, then pick a preset from the dropdown (for example *Wabi 侘寂*) or move the sliders.
4. Press **F6** to render, then **File → Export → STL / 3MF**.
5. Slice in Bambu Studio. Use translucent or natural PLA and a 0.4 mm nozzle. 2 walls is a good start.

Command line:

```bash
openscad -o exports/wabi.stl \
  -p scad/shades/table_shade.json -P "Wabi 侘寂" \
  scad/shades/table_shade.scad
```

## Parameters

| Group | Parameter | What it does |
|---|---|---|
| Mount | `interface` | `bambu_led_kit`, `e27` or `e14` |
| Mount | `clearance` | Fit tolerance of the collar, mm |
| Shape | `height`, `r_bottom`, `r_top` | Overall size, mm |
| Shape | `belly` | Bulge in the middle (negative = waist) |
| Shape | `wall` | Wall thickness. Thinner = more light |
| Style | `style` | `smooth`, `ribbed`, `faceted`, `wabi` |
| Style | `depth`, `count`, `twist` | Rib depth / wobble, rib or facet count, twist angle |

## Repository layout

```
scad/
  lib/shell.scad        # generic shade builder: radius function -> manifold shell
  lib/interface.scad    # standard mount interfaces (collar + flange)
  shades/table_shade.scad   # table shade, Customizer-ready
  shades/table_shade.json   # presets (same as presets/styles.json)
presets/styles.json     # interior-style presets
docs/                   # interfaces, print guide, roadmap
web/                    # Andon guide and tests (app in docs/index.html)
exports/                # your local STL/3MF output (git-ignored)
images/                 # README images
```

## Roadmap

- [x] v0.1 Parametric table shade, 4 styles, 5 presets
- [ ] Verify mount dimensions on real hardware (Bambu LED kit, E27, E14)
- [ ] Matching bases (weighted table base, pendant canopy)
- [ ] Pendant and wall-sconce shades
- [ ] Light guide: room + mood → shape, wall and filament
- [x] Andon web designer with sliders, STL parts and 3MF download
- [ ] MakerWorld listings with print profiles

See [docs/roadmap.md](docs/roadmap.md).

## Contributing

New styles, mount interfaces and real-world test prints are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Safety

Use LED light sources only. PLA softens around 55–60 °C, so never use incandescent or halogen bulbs. Mains wiring must follow your local electrical rules. If you are unsure, use a certified lamp kit.

## License

- Code (`.scad`, scripts, web): [MIT](LICENSE)
- Designs, presets and images: [CC BY 4.0](LICENSE-DESIGNS.md)

Made by [Design Soul Company Limited 設計魂](https://designsoul.studio/), Hong Kong.
