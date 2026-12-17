# Andon · Print and assembly guide

**English** · [香港粵語](README.yue-HK.md) · [繁體中文](README.zh-HK.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[Open designer](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#JcJVRUsKUeAhaM1lA) · [Assembly](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#build) · [README](../README.md) · [▶ 3D assembly · Default design](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=en)

[▶ LED · 120 × 120 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=en&step=seat#JcJVRUsKUeAhaM1lA) · [▶ LED · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=en&step=seat#JcJFfaNkI2uhaM1Ct) · [LED 120 · STL](../docs/samples/andon-led-under-120.zip)

[▶ E27 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=en#JcKFfsf2hq-v2T7alld) · [▶ E14 · 160 × 130 mm](https://ondondon.github.io/design-soul-lamps/assembly/?v=22&lang=en#JcLFf6fgP60Xp7m3l5a)

[♫ Lattice showcase with music · 40 s](https://ondondon.github.io/design-soul-lamps/showcase/?v=22&lang=en) · [Frame samples · STL](https://ondondon.github.io/design-soul-lamps/samples/wood-v19.zip?lang=en) · [錦鯉躍龍門 V8 · STL + SVG](https://ondondon.github.io/design-soul-lamps/samples/dragon-gate-v8.zip?lang=en)

**V17 · The 11 × 11 mm posts, feet and caps align. Replace the V16 rails, slotted posts and optional lid together. The shade and grilles still fit. Linen is a preview effect.**

> [!WARNING]
> Unpowered fit checks only. No prototypes have been printed or tested for stability, load, heat or electrical safety. There is no wiring channel, electrical retention or latch. Support the base whenever you move the lantern.

Reset gives an open top, four plain panels, widely spaced ink-black corner grilles and a Bambu LED tray. The 120 × 120 × 256 mm input gives a 116.4 mm outside post span with 13.8 mm rail overhangs and **144 × 144 × 280 mm** overall.

The frame defaults to wood grooves up to 0.4 mm deep in STL and 3MF. Select Smooth for flat faces. STEP keeps the smooth mechanical surfaces. The joint dimensions stay the same. Grooves follow the length of each rail and post. Grain follows the tops of the rails. Caps show growth rings. Print as supplied, X notch up, grooved Y notch down. Support downward notches from the bed and check cap and crown socket bridges.

[Wood grooves](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#JcJVRUsKUeAhaM1lA) · [Smooth](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#FJcJVRUsKUeAhaM1_c)

**Frame samples · ↑** Frame only. One textured face per part, facing up. Print as supplied. Support the underside of slotted posts from the bed. Check the sockets for bridging. Turn the textured faces outward during assembly.

<p align="center">
<img src="../images/andon-ink-build.jpg" alt="Parts" width="45%">
<img src="../images/andon-ink-inside.jpg" alt="Light tray" width="45%">
</p>

## 1 · Check the fit

Choose the dimensions and the gap from the top of the bottom frame to the shade. Leave at least 24 mm for the shade. Download the fit kit first. Use the same clearance throughout, **0.1 mm per side** by default, adjustable from −0.1 to 0.5 mm. A 9 mm post fits a 9.2 mm socket at the default setting.

> ⚠ Keep 0.1 mm per side unless a test fit shows otherwise. Negative values overlap parts, zero leaves no play and excess clearance can loosen joints. Print a coupon first.

### Projecting rails

V19 · `cross-rail-x.stl` × 1 · `cross-rail-y.stl` × 1 · `foot.stl` × 1 · `top-cap.stl` × 1 · `square-key.stl` × 1

Print two sample rails, two end blocks and one square pin. Insert the pin in a foot, cross X notch up with Y notch down and cap it with the second block. The parts should slide apart without twisting.

### Flush

`socket.stl` · `short-post.stl`

Print the socket facing up and the short post flat. Check the 4 mm deep socket. Grooved crown sockets down, smooth crown sockets up.

### Panels

`dual-track-post.stl` · `shade-strip.stl` · `grille-strip.stl`

Test the short dual-track post with the shade strip in the inner slot and the grille strip in the outer slot.

## 2 · Parts · 49

Open Estimated print time to see group totals. Each Build row includes all copies. [PrusaSlicer ↗](print-time.md)

The table covers the default build. Each count is the total for that file. Follow the new ZIP inventory if you change the design. Test pieces are extra.

| Parts | File | Qty |
|---|---|---:|
| Front/back rail | `beam-x-print-6.stl` | 6 |
| Side rail | `beam-y-print-6.stl` | 6 |
| Foot | `foot-print-4.stl` | 4 |
| Cap | `top-cap-print-4.stl` | 4 |
| Lower post | `short-post-print-4.stl` | 4 |
| Slotted post | `guide-post-print-4.stl` | 4 |
| Square pin | `square-key-print-8.stl` | 8 |
| Square pin | `middle-pin-21.4-print-4.stl` | 4 |
| Front shade | `shade-front.stl` | 1 |
| Right shade | `shade-right.stl` | 1 |
| Back shade | `shade-back.stl` | 1 |
| Left shade | `shade-left.stl` | 1 |
| Front/back grille | `grille-front-print-2.stl` | 2 |
| Side grille | `grille-side-print-2.stl` | 2 |
| Under-rail tray | `adapter-bambu.stl` | 1 |

Grain follows the tops of the rails. Caps show growth rings. Print as supplied, X notch up, grooved Y notch down. Support downward notches from the bed and check cap and crown socket bridges.

## 3 · Shade and lid

### Panels

Print the four shade panels separately, smooth side down. Use the matching dual-track posts.

Bamboo blind · Shoji grid · Diamond · Flutes · Ribs · Plain · [Woven](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#JcJVRYRiWwp7MC-dz6nOof)

Alternating raised threads add 0.4 mm. Print face up with the flat back on the bed. Use the matching wider slots when switching from Plain. [▶ 3D](https://ondondon.github.io/design-soul-lamps/assembly/?v=24&lang=en#JcJVRYRiWwp7MC-dz6nOof) · [40 × 40 mm · STL](../docs/samples/andon-weave-40.zip)

Print a short panel first. The inside stays flat. Three spacing choices fit whole repeats. A 1 mm wall reaches 1.4 mm at the highest relief. Reprint the matching posts when the total thickness changes.

### [Spiral vase](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#vase)

Bambu Studio · `shade-vase-test-10mm-spiral-only.stl` → `shade-vase-spiral-only.stl`

Test the 10 mm ring on its own plate with the same spiral settings as the shade. Slice only the solid shade-vase STL upright on its own plate. Enable Spiral vase, 1 wall, 0 top and bottom layers, 0% infill and no supports. Match outer line width to 0.45 mm. Preview one continuous open tube. Print everything else normally.

Use the matching single-track posts. Lower the sleeve between the posts and reserve the tracks for grilles. With unchanged dimensions the frame and tray can be reused. Print the optional lid normally, smooth face down. Fit it last, rim down. It adds 1.2 mm.

## 4 · Light tray

[Bambu LED](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#bambu) · [E27](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#e27) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#e14)

The bottom stays open. The tray moves with the lower edge of the shade. In the inside view the dashed line marks that edge. Test the separate ring first, then use the full tray.

### [Bambu LED Lamp Kit 001](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#claws) · [MH001 CAD](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_3d_model.zip?v=1936767539)

`bambu-4claw-test-only.stl` → `adapter-bambu.stl`

**LED · Under-rail tray**　Lower post 9.4 mm × 4 → Square pin 21.4 mm × 4 → Under-rail tray 2.4 mm · Clips up. Fit the four square holes over the middle pins before the four rails. Test the LED unpowered. The default 8 mm LED sits 3 mm below the rail tops. Use the matching lower posts and pins from the same ZIP.

Four-claw ring · LED Ø59.6 × 8 mm · Inside span Ø59.80 mm · Opening Ø51.6 mm · Print flat, clips up. Measure the outer diameter and rim height from the underside. Try the ring without power. Position the cable between claws. Stop if it binds or pinches.

### Creative Cables · [E27](https://www.creative-cables.com/products/kit-socket-e27-in-thermoplastic-with-double-ring-for-lampshade-white) · [E14](https://www.creative-cables.co.uk/products/socket-kit-e14-in-thermoplastic-with-double-ring-for-lampshade-white)

For keyed panel frames, the A arms and shoes follow width, depth, post size and lower gap. The opening and 60 mm rise stay fixed. Download matching STLs with the A button in the designer. The kits below fit the default 120 × 120 mm frame only.

**A · 160 × 130 mm**　[E27](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=en#JcKFfsf2hq-v2T7alld) · [E14](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=en#JcLFf6fgP60Xp7m3l5a)

**A · 120 × 120 mm · +60 mm · 2.4 mm**　[E27 Ø40.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=en#JcKVRaXrtC4w2T7alFI) · [E14 Ø28.2](https://ondondon.github.io/design-soul-lamps/?v=24&view=fixture&lang=en#JcLVRQWF_i6Xp7m3lDP)

Print the seat with all four arms upside down in one piece. The four separate shoes sit on the 21.4 mm middle pins under the rails. Insert the arms 7.6 mm. No lift lock. Unpowered fit test only.

[E27 STL + 3MF](../docs/samples/andon-a60-e27.zip) · [E14 STL + 3MF](../docs/samples/andon-a60-e14.zip)

#### Flush frames, vase shades and legacy openings

The round seat has four diagonal arms. Rest all four tips on the post ledges. Unpowered fit test only.

Print the raised four-arm supports upside down. The 3 mm plate has a provisional opening of 40.5 mm for E27 or 29.5 mm for E14. Measure from the socket lip to the bulb tip. The preview assumes 60 mm or 44 mm respectively. The 2 mm allowance checks geometry only. Verify your hardware, which is excluded from the files.

## 5 · Lattice

[Dragon Gate](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#P14JclBQAy-M9F1.j0.k0.l0.m06N) · [Fuji by moonlight](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#P24JclBQAy-M9F1.10.10Zc)

Pick a face to change just that panel. The detail check estimates thin strokes, small openings and loose pieces. Tap the map for a full-size sample with a 2 mm border. Moon mode uses four flat shades with 0.4 mm of relief. Test light transmission with your filament.

[Seigaiha](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#S5JclBQUsKUeAhaM16M) · [Sakura waves](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#SaJclBQUsKUeAhaM1Ad) · [Sakura boughs](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#SfJclBQUsKUeAhaM1iP) · [Corners](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#lattice) · [Asanoha](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#K8759mz)

[01 Koi](https://ondondon.github.io/design-soul-lamps/?v=9&lang=en#W9JclBQUsKUeAhaM1US) · [02 Dragon](https://ondondon.github.io/design-soul-lamps/?v=9&lang=en#WiJclBQUsKUeAhaM1Aq) · [03 Tiger](https://ondondon.github.io/design-soul-lamps/?v=9&lang=en#WrJclBQUsKUeAhaM192) · [04 Hannya](https://ondondon.github.io/design-soul-lamps/?v=9&lang=en#WAJclBQUsKUeAhaM1Gc) · [05 Phoenix](https://ondondon.github.io/design-soul-lamps/?v=9&lang=en#WJJclBQUsKUeAhaM1-e) · [06 White snake](https://ondondon.github.io/design-soul-lamps/?v=9&lang=en#WSJclBQUsKUeAhaM1Yp) · [07 Nine-tailed fox](https://ondondon.github.io/design-soul-lamps/?v=9&lang=en#W_JclBQUsKUeAhaM1uB)

**Wabori · Panel ratio locked. Height sets the matching width or depth. 97.4 ∶ 215.9** · Spacing and bar width do not change these drawings. Check thin strokes in the slicer when scaling down.

Choose all four faces or separate the front/back and left/right pairs. Match the frame colour, pick another or remove the grille. Each panel is 2 mm deep. Bar width is shared, 1.2–4.8 mm, limited on short panels. For Asanoha tap triangles to edit and save the link before changing the cell count.

Print each grille file twice per level, flat. Leaves use 60% of the bar width.

Check petals, branches and waves in the slicer. Curves use a minimum nominal stroke near 1 mm. Fibres and light are preview effects. The relief and grille openings are in the model.

## 6 · Assembly

### Projecting rails

Each rail course takes two X rails, two Y rails and four pins. Adjacent levels share a course. The grille design repeats.

**LED · 120 × 120 mm**

1. Insert pins into four feet. Fit X rails notch up, then Y rails notch down over the pins.
2. Lower post 9.4 mm × 4 → Square pin 21.4 mm × 4 → Under-rail tray 2.4 mm · Clips up. Fit the four square holes over the middle pins before the four rails. Test the LED unpowered.
3. X × 2 ↑ → Y × 2 ↓ → Four-claw ring · LED Ø59.6 × 8 mm · Inside span Ø59.80 mm · Opening Ø51.6 mm · Print flat, clips up. Measure the outer diameter and rim height from the underside. Try the ring without power. Position the cable between claws. Stop if it binds or pinches.
4. Slotted post × 4
5. Slide all four shade panels down the inner tracks with the texture facing out. Use the outer tracks for grilles.
6. Line each grille up with the post guides, then slide it down to the bottom.
7. Repeat the cross joints on top and press on four caps. Disassemble from the top.
8. **Optional lid** · `shade-lid.stl` · Lay the diffuser rim down between the caps.

### Tall build

[Examples · 201 × 201 × 616 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#M37VK87nTVvHoBK2tU) · [136 × 136 × 256 mm](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#K8759mz)

Allow for clips and a brim. Height up to 960 mm is divided into equal sections. Rails stay whole and must fit in both directions including the 7.8–17.8 mm extensions at each end.

Shade levels · Repeat rails, pins, slotted posts and panels from bottom to top. Tray on first level only. Check stability before adding the next level.

With 250 mm of usable print space, the 616 mm example has four rail courses starting at 8, 104.8, 350.4 and 596 mm above the table. Each slotted post is 233.6 mm long.

### [Flush](https://ondondon.github.io/design-soul-lamps/?v=24&lang=en#AA1uN)

1. Stand the base frame with its sockets facing up. The centre stays open and holds no light.
2. Push the short end of each post into the base, ledges facing inward and long guide slots facing up.
3. Slide all four shade panels down the inner tracks with the texture facing out. Use the outer tracks for grilles.
4. The round seat has four diagonal arms. Rest all four tips on the post ledges. Unpowered fit test only.
5. Line each grille up with the post guides, then slide it down to the bottom.
6. Fit the crown over the four posts with its sockets facing down. Reverse the steps to take it apart.

## 7 · Files and checks

Slice the oriented STL files individually. The 3MF shows the assembly and reference colours without printer settings. Check filament assignments. The hosted Sculta STEP + SVG package covers the frame, posts and selected tray. The local HTML uses built-in geometry.

[HTML](../docs/index.html) · [Sculta](../docs/sculta/README.md) · [MIT](../LICENSE) · [CC BY 4.0](../LICENSE-DESIGNS.md)

## Development

The preview, STL and 3MF share the geometry in [docs/index.html](../docs/index.html). The 3MF contains one build item. Its component count follows the design. Run the checks with Node 20 or newer.

```sh
node web/test.mjs
# Optional sample archives for inspection
node web/test.mjs exports/andon
```

The [combined application and Sculta](../docs/sculta/README.md) use GPL-3.0-or-later. The original Andon code uses the [MIT licence](../LICENSE). Designs and presets use [CC BY 4.0](../LICENSE-DESIGNS.md).
