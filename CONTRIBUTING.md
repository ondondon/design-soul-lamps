# Contributing to Andon

- **Test prints.** Use the test print issue template. Include your dimensions, printer, filament, slicer settings and photos of the assembled fit.
- **Mount measurements.** Share the hardware model, measured diameter, final hole size and clearance. Include a photo of the measurement where possible.
- **Design changes.** Edit [docs/index.html](docs/index.html). Keep the preview, STL parts and 3MF assembly consistent. Add cases to [web/test.mjs](web/test.mjs) for new geometry or limits.

Before submitting a pull request, run `node web/test.mjs` with Node 20 or newer. Open the designer locally and try the base and exploded views. Check both download options. See the [print guide](web/README.md) for assembly details.
