# XF-09 visual regression fixtures

Run from the project root with the normal project dependencies installed. Put the optional Node renderer outside the game bundle.

```sh
npm install --prefix /tmp/flight-tools @napi-rs/canvas@1.2.1 node-gles-webgl2@0.5.2
export NODE_PATH=/tmp/flight-tools/node_modules
for view in studio shots motion; do node scripts/aircraft-review/render.cjs "$view"; done
```

Use a disposable checkout. The commands write review.cjs and PNGs in the current directory. Studio uses the menu aircraft. Shots runs a seeded stage-one simulation at fixed time steps and includes canvas feedback. Motion drives the rig from braking to full power, sampling every sixth frame. Capture identical fixtures across revisions. The harness adapts numeric GL handles to Three.js using a temporary Map in the test bundle. It skips intermediate GPU draws. It does not measure real-time performance, browser DOM overlays, input latency or audio.

## V23 pursuit and Crossfire

Use the same renderer with the argument `crossfire` to capture five gameplay frames. The first sector is entered directly so that route selection and tutorial progress do not affect the shot timing. An opening flight precedes the first barrage. The pilot rolls once at frame 469. Compare the log columns for frame, sector time, stored rounds, impacts, releases and projectiles in flight.

Use `sortie` for a full input simulation. It cycles boost, roll, missiles and cannon, verifies that the sector reaches the next upgrade gate within 55 simulation seconds and checks restart state. It does not measure human reaction time or graphics throughput.
