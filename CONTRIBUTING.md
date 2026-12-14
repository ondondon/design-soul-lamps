# Contributing

Thanks for helping! Useful contributions:

1. **Test prints.** Print a preset and open an issue with photos, printer, filament and settings. Tell us if the mount fit.
2. **Verified dimensions.** Measured your Bambu LED kit or E27/E14 holder? Send a PR to `scad/lib/interface.scad` with your caliper readings and a photo.
3. **New styles.** Add a branch to `style_r()` in `scad/lib/shell.scad`, add a preset to `presets/styles.json`, and add a preview image.
4. **New interfaces.** Add an entry to `interface_dims()` and document it in `docs/interfaces.md`.

Rules:
- Keep shells manifold. Run `openscad -o test.stl ...` and check it reports `Simple: yes`.
- Keep parameters Customizer-friendly (`// [min:step:max]` comments).
- One feature per pull request.
