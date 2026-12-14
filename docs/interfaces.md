# Mount interfaces

Every shade has a collar at the bottom that fits one interface.

| id | Collar inner Ø (mm) | Collar height (mm) | Status |
|---|---|---|---|
| `bambu_led_kit` | 60.0 | 8 | **Unverified placeholder** |
| `e27` | 40.5 | 10 | **Unverified placeholder** (common E27 shade ring) |
| `e14` | 29.5 | 10 | **Unverified placeholder** |

## How to verify

1. Measure the outer diameter of the part the collar must slide over, using calipers.
2. Update `interface_dims()` in `scad/lib/interface.scad`.
3. Print a **fit test**: set `height = 15`, `style = "smooth"` and print only the bottom. This takes about 15 minutes.
4. Adjust `clearance` (0.2–0.5 mm typical) until it slides on snugly.
5. Open a PR with your readings and a photo.
