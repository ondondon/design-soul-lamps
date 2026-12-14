// Design Soul Lamps — generic shade shell builder
// Builds a closed, manifold tube from a radius function r(angle, t),
// t = 0 at the bottom, t = 1 at the top.

function _lerp(a, b, t) = a + (b - a) * t;

// Base profile: straight taper plus an optional "belly" bulge.
function profile_r(t, r_bottom, r_top, belly) =
    _lerp(r_bottom, r_top, t) + belly * sin(180 * t);

// Style modifiers (return a radius multiplier / offset)
function style_r(style, a, t, r, p) =
    style == "smooth"  ? r
  : style == "ribbed"  ? r - p[0] * (0.5 + 0.5 * cos(p[1] * (a + p[2] * t)))
  : style == "faceted" ? r * cos(180 / p[1]) / cos(((a + p[2] * t) % (360 / p[1])) - 180 / p[1])
  : style == "wabi"    ? r + p[0] * sin(3 * a + 400 * t) * sin(2 * a - 250 * t + 40)
  : r;

// p = style params: [depth_or_amp, count, twist_deg]
module shade_shell(height, r_bottom, r_top, belly, wall, style, p, na = 180, nz = 80) {
    function R(a, t) = style_r(style, a, t, profile_r(t, r_bottom, r_top, belly), p);

    outer = [for (i = [0:nz]) for (j = [0:na-1])
                let(t = i / nz, a = 360 * j / na, r = R(a, t))
                [r * cos(a), r * sin(a), height * t]];
    inner = [for (i = [0:nz]) for (j = [0:na-1])
                let(t = i / nz, a = 360 * j / na, r = R(a, t) - wall)
                [r * cos(a), r * sin(a), height * t]];
    n = (nz + 1) * na;
    function O(i, j) = i * na + (j % na);
    function I(i, j) = n + i * na + (j % na);

    faces = concat(
        [for (i = [0:nz-1]) for (j = [0:na-1]) [O(i,j), O(i+1,j), O(i+1,j+1), O(i,j+1)]],
        [for (i = [0:nz-1]) for (j = [0:na-1]) [I(i,j), I(i,j+1), I(i+1,j+1), I(i+1,j)]],
        [for (j = [0:na-1]) [O(0,j), O(0,j+1), I(0,j+1), I(0,j)]],
        [for (j = [0:na-1]) [O(nz,j), I(nz,j), I(nz,j+1), O(nz,j+1)]]
    );
    polyhedron(points = concat(outer, inner), faces = faces, convexity = 6);
}
