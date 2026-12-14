# Sculta for Andon

The online designer uses [Sculta 0.4.6 by wrong-nebula and contributors](https://github.com/wrong-nebula/sculta/tree/c2d1aa94b5be42c4445678d0114efd30eaaed51a) to construct the mechanical parts in a browser worker. No model data leaves the browser. The three round seats are generated as meshes in Andon, imported into Sculta for strict checks, and included as tray.stl alongside the CAD script. The separate lid and decorative meshes and colour-aware 3MF packaging stay in [index.html](../index.html).

## Licence and source

Sculta is free software under the [GNU GPL v3 or later](LICENSE.txt), without warranty. The combined application with Sculta is distributed under GPL-3.0-or-later. Original Andon code remains separately available under [MIT](../../LICENSE). Design files and presets retain [CC BY 4.0](../../LICENSE-DESIGNS.md).

- [Corresponding source archive](https://github.com/wrong-nebula/sculta/archive/c2d1aa94b5be42c4445678d0114efd30eaaed51a.tar.gz) at the npm release's gitHead, including Cargo.lock, the Rust crates and the build script.
- [Andon source and tests](https://github.com/ondondon/design-soul-lamps) including the [worker](../andon-cad.mjs). No bundler or network service is needed. Serve the docs directory over HTTP to enable module workers.
- [Original npm package](https://registry.npmjs.org/sculta-3d/-/sculta-3d-0.4.6.tgz). The following files are unmodified copies of the same paths in the package.

| File | SHA-256 |
|---|---|
| lib/edge.mjs | 4c73b5e9549e013d5504ea6e3fe70de6c7cf0b5a159bd4196a613e59f2d7ee1f |
| wasm/sculta.wasm | ecc2059dc9b40a2a5a0be4de0147a12227dbd45405714ecfccac6bb23f4513d3 |

To rebuild Sculta, unpack the source archive, install Rust with the wasm32-unknown-unknown target and Node.js, then run the package's build:wasm script at the archive root. The upstream script uses wasm-opt if available. Build tool versions can affect the binary hash.

## What the check covers

The STEP and three-view SVG describe the assembled base, crown, four posts and optional tray only. The ZIP includes the editable Sculta-Pipe program and checks.json. The gauge measures the lateral gap for one representative base socket with the post end lifted off the floor. It does not test real manufacturing tolerances, heat, wiring or structural safety.
