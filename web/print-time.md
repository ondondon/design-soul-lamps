# Andon print time

Open the clock above the designer controls to see the estimated machine time for each group. The Build list shows the subtotal for all copies on each line. The estimate uses the same inventory as the STL export, including shared rails, repeated panels and the selected mount. Fit coupons, spare parts, optional alternative print sets and preview hardware are excluded.

The designer runs this calculation locally. It sums estimates before rounding to minutes. Individual rows are rounded independently. Changing colours alone does not add time.

## Reference settings

The [PrusaSlicer profile](print-time.ini) used for calibration assumes PLA, a 0.4 mm nozzle, 0.2 mm layers, two perimeters, 15% grid infill and a 15 mm³/s flow limit. The spiral shade uses one wall, zero infill and no top or bottom layers. The reference wood plates allow automatic supports from the build plate. No preheat, plate changes, colour changes, calibration or manual assembly time is included.

## Reference build

On 16 December 2026 we sliced [the default 49-piece LED lantern](https://ondondon.github.io/design-soul-lamps/?v=23&lang=en#JcJVRUsKUeAhaM1lA) on a 256 mm bed. We used PrusaSlicer 2.4.0 with the grooved frame, four plain panels, four corner grilles and the 2.4 mm under-rail tray.

| Plate contents | Plates | Slicer time per plate |
| --- | ---: | ---: |
| Rails, feet, caps, short posts and pins | 1 | 7 h 20 min 03 s |
| Four guide posts and LED tray | 1 | 4 h 07 min 35 s |
| Two shade panels | 2 | 1 h 20 min 40 s |
| Two grilles | 2 | 59 min 45 s |

The six plates total 16 h 08 min 28 s. This is a calibration example, not a measured printer run or an error bound for other designs.

Individual slices inform the coefficients for length, section size, surface finish, shell thickness and fixture type. Grilles use the union of overlapping bars or the material left after subtracting openings, plus the length of curved outlines. The spiral shade uses perimeter and height. Dense patterns such as Seigaiha and Hanami rely on the curve model because those full reference slices timed out. Unusual dimensions, acceleration limits, cooling, support placement and plate layout can change the result substantially. Slice the actual STL files with your own profile for scheduling.
