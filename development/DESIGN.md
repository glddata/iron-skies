# IRON SKIES | Operation Dustfall
A single-player, three-sector score attack. The aircraft advances automatically. The pilot steers within the canyon, aims independently within an ellipse and moves the aircraft to reach targets outside it.

## Inputs
WASD or arrows / left stick to fly. Mouse / right stick to aim. Left click, Space or RT fires the cannon. Right click, F or LT launches a missile. Shift or A boosts. Q/E or bumpers roll. Escape or Start pauses. Touch uses joystick alignment and four action buttons.

## Economy and progression
Normal cannon hits award 4 boost each. Boost consumes 24 per second and adds 50% cannon damage. One cumulative second arms reload. Roll to convert charge into up to two missiles. A full magazine preserves charge. Missile kills restore 35 boost. Chain kills within five seconds to reach ×16. Damage resets the multiplier.

Level 0 requires lock, cannon kill, missile kill, charge, roll and physical route choice. Training is excluded from run statistics. Three forks each offer two upgrades. Fly through one opening to commit. Missing both repeats the approach. Survive the first two sectors for at least 30 seconds each. Destroy the 75 HP Warden in sector three. At zero integrity the run ends, with a simultaneous Warden kill awarded to the player. Only best score and training completion persist.

## Presentation
Keep hostile red separate from friendly cyan and gold route gates. Use ice-white missile cores, a restrained lock indicator and compact low-mounted touch gauges. Four mechanical cannon variants, launch and impact transients, charge and reload cues, low-health warning and distinct result sounds use Web Audio. The bundled original soundtrack ducks behind weapons.

## Review limits
The first two sectors allow evasive survival. Test boss kill time with stacked missile upgrades before adjusting HP. Profile frame pacing in combat and check portrait framing, gamepad-only audio unlock and touch usability on physical devices.

## V13 | Kinetic shielding
The first gate starts the run at 100 hull, 50 shield, 75 boost, 3/6 missiles, a cold cannon and a ready roll before upgrade effects. Training does not contribute. Any order works.

- Normal cannon hits restore 4 boost. Each volley adds 3.25 heat. At 100 the firing interval becomes 2.6 times longer until heat drops to 35. Cooling is 43/s off trigger or 26/s while overheated, 45% faster near the floor. Cannon kills cut roll cooldown by 0.12s.
- Boost drains 24/s, normally recovers 5/s, and charges reload in one cumulative second. Low flight adds 7/s when coasting. Rolling converts charge to two missiles, preserving it if full. Empty magazines get one missile after 12 combat seconds.
- Perfect rolls halve remaining cooldown, add one missile and 15 shield, or 20 for a deflection, once per perfect window. Near misses add 12 boost and 5 shield (8 boosting). Missile hits add 8 shield, kills another 15 plus 35 boost. Formation clears add 10 shield. After 6 quiet seconds shield decays 3/s towards 20, never restoring a lower amount.
- Contact a turquoise target to ram automatically. Roll to evade instead. Light needs 25 shield and spends 15. Heavy needs 50 and spends 40. A Warden relay spends 50, deals 18 boss damage and delays boss fire 1.4s. Every ram restores 20 boost, cools and powers piercing guns for 3s, provides 0.38s protection and has a 1.2s cooldown. Starting at 75 shield adds a damaging shockwave.
- Overdrive points: cannon kill 2, missile kill 5, near miss 4, perfect roll 10, ram 15, formation 8, forged shot 10. The last six seconds of distinct actions including boost charge and reload scale rewards by 1/1.25/1.5/2/2.5/3. Repeats lose 25 percentage points per consecutive repeat, minimum 25%. Once each of cannon kill, boost arm, reload, missile kill and ram in any order gives a 20-point bonus and resets the checklist.
- 33 charge improves cooling and boost recovery. 66 improves shield gains and roll recovery. 100 triggers 8s of Overdrive, extendable to 15s by skill. Unlimited boost and missile salvos, 0.5s rolls, cold piercing cannon, regenerating shields, half-price rams, shockwaves and double scoring. Hull damage removes 15 charge or 1.5s of active drive. Gate selection suspends reactor timers.
- Run node scripts/balance.mjs for 1,000 deterministic synthetic 90-second scenarios. These sample action events, not flight physics, level completion or actual player behaviour.

## V14 | Shield envelope and flight
The collision ellipse follows bank. The green outer rim arms light rams. A second cyan rim arms heavy and relay rams. Grey means unavailable, blue means shield only, and gold signifies Overdrive. Boost is independent of ramming. A roll always takes priority over automatic ramming. Normal cruise is 30 units/s, C or gamepad Y or BRAKE slows to 16, and boost accelerates to 55. Wall collision checks the current cliff cross-section during combat. Training and route choice keep the original protected flight envelope.

The sky reflection is generated as half-float linear radiance. The rock uses a warm backlight approximation for shallow scattering. PCF sunlight drives a quarter-resolution shadow-sampled fog pass and HDR bloom. Devices without float render target support use direct rendering with exponential fog.
