# IRON SKIES | Cyber-Arcade
Browser-based on-rails combat prototype (Three.js, TypeScript, Vite).

## Architecture
- `src/main.ts`: scene setup, runtime state ownership, typed live bindings, input event wiring and animation-loop orchestration.
- `src/runtime-input.ts`: aiming, gamepad polling and joystick movement.
- `src/runtime-frame.ts`: flight and collision simulation, scenery and visual update.
- `src/runtime-combat.ts`: weapons, hits, shield interactions and combat rewards.
- `src/runtime-encounters.ts`: enemy waves, attack patterns, train and rival encounters.
- `src/runtime-state.ts`: mission setup, reset, pause and finish transitions.
- `src/runtime-route.ts`: upgrade gates and tutorial progression.
- `src/runtime-breakneck.ts`: chase encounters and scenery.
- `src/runtime-naval.ts`: fleet, stations and naval encounters.
- `src/runtime-hud.ts`: HUD, targeting and mission feedback.
- `src/visuals.ts`: procedural twilight sky, flight ribbons, instanced spark/fireball pool and camera impulses.
- `src/feedback.ts`: lightweight canvas instrument gauges, hit markers, energy transfers, shockwaves.
- `src/audio.ts`: Web Audio engine/wind synthesis, arcade SFX, music mixing and ducking/low-pass.
- `src/style.css`, `index.html`: HUD, menu, targeting and training hints.
- `src/combat.ts`, `src/routes.ts`, `src/tutorial.ts`: testable game rules.
- `public/audio/flight-theme.ogg`: original generated instrumental, edited with a short crossfade loop.

The runtime modules receive narrow typed views of the state owned by `main.ts`. Live bindings preserve the original update and initialisation order; callbacks delegate between modules without duplicating simulation state.

## Development
`npm install`, `npm run check`, `node --test tests/*.test.mjs`, `npm run build`.
Use `npx vite` for local development. Music starts only after user interaction.

## Performance approach
No full-screen bloom or dynamic shadow maps; shared additive weapon glow sprites, four dynamic trail ribbons, a 300-element instanced particle budget, capped sprite flares, and adaptive WebGL render resolution. Target 60 FPS; actual performance is hardware-dependent and requires runtime profiling. Core combat logic and keyboard/gamepad controls remain unchanged.

### Technical art modules

- `src/materials.ts`: shared surface palette and procedural reflection environment.
- `src/assets.ts`: reusable fighter, interceptor, gunship and fortress geometries; animated control surfaces and visual turret damage.
- `src/canyon-profile.ts`: continuous periodic terrain profile, chunk size and archetypes.
- `src/canyon.ts`: recycled canyon chunks, instanced cliff infrastructure and physical hazards.
- `src/visuals.ts`: sky, pooled trails, instanced shots and debris, shield shimmer, shockwaves and spring camera.
- `src/audio.ts`: synthesised flight feedback and soundtrack filtering.
- `tests/canyon.test.mjs`: terrain continuity and flight envelope checks.

Run `npm run check`, `node --test tests/*.test.mjs` and `npm run build` to validate.
Frame rate must be measured on actual target hardware during combat; compilation and unit tests cannot prove 60 FPS.
