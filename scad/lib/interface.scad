// Design Soul Lamps — mount interfaces
// Every shade in this project attaches through ONE of these interfaces,
// so any shade fits any base of the same interface.
//
// !! Dimensions marked UNVERIFIED are placeholders. Measure your own
// !! hardware with calipers and update before printing a final part.

// interface id -> [inner diameter of collar (mm), collar height (mm)]
function interface_dims(id) =
    id == "bambu_led_kit" ? [60.0, 8]   // UNVERIFIED: Bambu Lab LED Lamp Kit puck
  : id == "e27"           ? [40.5, 10]  // UNVERIFIED: E27 shade-ring holder (common 40mm thread)
  : id == "e14"           ? [29.5, 10]  // UNVERIFIED: E14 shade-ring holder
  : [60.0, 8];

// Collar + flange that joins the mount to the bottom of a shade.
// inner_r_shade: inner radius of the shade at z = 0.
module mount_collar(id, inner_r_shade, clearance = 0.3, wall = 2, flange_t = 2) {
    d  = interface_dims(id);
    ri = d[0] / 2 + clearance;
    h  = d[1];
    // vertical collar
    difference() {
        cylinder(r = ri + wall, h = h, $fn = 128);
        translate([0, 0, -1]) cylinder(r = ri, h = h + 2, $fn = 128);
    }
    // flange bridging collar to shade wall
    difference() {
        cylinder(r = inner_r_shade + 0.5, h = flange_t, $fn = 128);
        translate([0, 0, -1]) cylinder(r = ri, h = flange_t + 2, $fn = 128);
    }
}
