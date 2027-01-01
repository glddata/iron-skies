# IRON SKIES V20 release review

## Scope and evidence

- The fighter uses articulated control surfaces, variable nozzles and a cockpit interior. Engine load drives plume shape, illumination, distortion and audio. The V19 flight fixtures cover low passes, braking and the roll.
- The terrain uses layered geological profiles, surface detail and a variable roughness shader. The warm transmission effect approximates backlit rock. It does not simulate physical subsurface scattering.
- The sky supplies a startup environment capture. Clouds move independently afterwards. Two overlapping sun shadow grids cover the flight corridor. Coarse pointers use 1024-pixel grids and a 1.15 initial device pixel ratio ceiling. Other devices use 2048 and 1.5. The lighting pass requires floating point colour attachments. Without them the game uses direct rendering.
- Destroyed craft separate into three assemblies derived from each model. Gravity, ground contact and scrolling move the pieces. A central explosion and secondary charges use pooled fire, smoke and sparks. These effects do not inflict extra damage. The pool recycles its oldest slot after ten concurrent wrecks. Wreckage expires after four seconds or when behind the player.
- Cannon, missiles, shield ram and Overdrive use separate projectile colours, impact sounds and effects. The weapon damage, cooldowns, training and rewards retain the prior rules.
- The strike fixture uses the production damage and drawing functions with forced hits. Fixed steps isolate the blast sequence. It does not establish playability or hardware frame rate.
- Mobile Chromium emulation covers sustained fire, simultaneous boost, release after dragging away and pointer cancellation. A touch-specific rule blocks selection and context menus inside the controls. The rest of the document retains normal selection behaviour.

## Remaining hardware validation

Measure frame times on target Android hardware in a late-stage fight with sustained cannon fire, missile volleys and simultaneous breakups. Check touch interruption by the system, sound balance, heat throttling and gamepad input. Software WebGL screenshots and unit tests cannot verify a sustained 60 FPS or absence of garbage collection stalls.
