// Design Soul Lamps — Table shade v0.1
// Open in OpenSCAD, use the Customizer panel (Window > Customizer),
// then F6 render and export STL/3MF.

include <../lib/shell.scad>
include <../lib/interface.scad>

/* [Mount] */
interface = "bambu_led_kit"; // [bambu_led_kit, e27, e14]
clearance = 0.3;             // [0:0.05:1]

/* [Shape] */
height    = 160; // [60:5:300]
r_bottom  = 55;  // [30:1:150]
r_top     = 75;  // [20:1:150]
belly     = 10;  // [-30:1:40]
wall      = 1.6; // [0.8:0.2:4]

/* [Style] */
style     = "ribbed"; // [smooth, ribbed, faceted, wabi]
// Rib depth (ribbed) or wobble amplitude (wabi), mm
depth     = 3;        // [0:0.5:10]
// Number of ribs (ribbed) or facets (faceted)
count     = 24;       // [3:1:72]
// Twist from bottom to top, degrees
twist     = 30;       // [0:5:360]

/* [Quality] */
segments  = 180; // [60:10:360]
layers    = 80;  // [20:10:200]

union() {
    shade_shell(height, r_bottom, r_top, belly, wall, style,
                [depth, count, twist], na = segments, nz = layers);
    // inner radius at the bottom (smallest point for safety)
    mount_collar(interface, r_bottom - wall - depth, clearance);
}
