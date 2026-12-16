# Maintaining the lattice showcase

The [40-second page](../docs/showcase/index.html) contains the grille outlines and the soundtrack. It runs offline. The [assembly page](../docs/assembly/index.html) is silent. It decodes the designer link and constructs the printable meshes from the same geometry as the exports. The socket, bulb and LED are separate illustrations. The software renderer omits timber grooves for speed.

After a change to the geometry script in `docs/index.html`, run `node web/assembly-model.mjs` and `node web/assembly-test.mjs`. The first command regenerates the viewer’s static copy of the engine. The second checks synchronisation, placement order, print links and motion at 30 fps.

The animation draws each frame using projected rail faces, post geometry and cutouts derived from the designer. Grooves use the designer’s profile and strokes in local coordinates. The film caches the projected surface textures and omits them on miniature thumbnails. Use the designer exports to inspect groove depth, joinery, dimensions and print orientation.

Run the following from the repository root after a grille, grain profile, groove renderer or audio change.

```sh
node web/showcase-test.mjs --refresh
node web/showcase-test.mjs
```

To regenerate the score, install NumPy, SciPy and FFmpeg with libmp3lame. Run these commands from the repository root. The synthesizer writes a temporary stereo WAV to the working directory. Keep the duration at 40 seconds so that the loop and seek positions match.

```sh
python3 web/woodlight.py
ffmpeg -i song.wav -af volume=-3.4dB -c:a libmp3lame -b:a 128k -map_metadata -1 -id3v2_version 0 -y docs/showcase/woodlight.mp3
node web/showcase-test.mjs --refresh
```

For a visual check, inspect the line and flower close-ups, all 48 combinations, the two opposite views of the panorama and the final trio. Test audio after a user gesture. Check pause, seek, pattern selection, dragging, background resume and the loop boundary. Verify a real phone separately.

The V17 shade uses the same 512 × 512 linen texture as the designer. The circular swatch magnifies the weave. The plain STL remains smooth. All projecting posts and rail crossings share the same axes.
