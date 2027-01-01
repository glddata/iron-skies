# IRON SKIES · Dustfall, Black Tide and Breakneck

**[▶ Play IRON SKIES in your browser](https://glddata.github.io/iron-skies/)**

**01 / Dustfall**. Intercept the weapons train, duel Rook and take on the Iron Warden. New pilots get a short training flight.

**02 / Black Tide**. Skim the waves until you hear two clicks. Lock a waterline target and fire a missile when the cyan skip arc appears for double damage. Climb above low broadsides and dive under high flak.

Take the pump route to extend Leviathan’s opening by two seconds per cycle, or destroy the radar to remove the first reinforcement flight. Break either bow gun, then fire into the exposed intake.

| Action | Keyboard and mouse |
| --- | --- |
| Fly and aim | WASD to fly, mouse to aim |
| Cannon | Left click or Space |
| Missile | Right click or F |
| Boost / brake | Shift / C |
| Barrel roll | Q or E |
| Pause | Esc |

On a phone, turn to landscape and use the on-screen controls. Gamepads are supported.

**Pilot tip**. Fly close to incoming rounds to capture them. Roll with an enemy in your sights to return fire.

**V26 Combat Flow**. Pick Arcade, Veteran or Ace in the hangar. New sorties include swarms, charging Lancers, artillery, Hunters, armoured Bulwarks and Suppressors. Break shield relays and dodge phased boss attacks. Overdrive lasts eight seconds. All three missions are available immediately.

**02.5 / Breakneck (V28).** Keep a fleeing carrier on radar, using combat, overdrive and thrust gates. Thread moving bulkheads or ram them with a charged shield. Interception opens at 75% course progress; dodge defensive fire and enter the tracking ring before it escapes.

Version 28. This repository contains the playable build and audio asset. Requires a WebGL 2 browser.


## Complete development source

The unminified TypeScript project, all automated tests, build configuration, design notes and review tools are in [`development/`](development/). Start with [`development/src/main.ts`](development/src/main.ts), [`development/src/breakneck.ts`](development/src/breakneck.ts) and [`development/README.md`](development/README.md).

To run or review locally:

```sh
cd development
npm ci
npm run check
npm test
npm run build
npx vite
```

The files in the repository root are the production build used by GitHub Pages. The root build is generated from the V28 development source. Three.js is emitted as a separate, content-hashed vendor chunk so gameplay updates can reuse a cached engine. Both JavaScript chunks are required on the first visit. The private hosting configuration is intentionally excluded.
