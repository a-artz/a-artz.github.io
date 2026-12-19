# Neon Afterlife v0.4.5 — equipment art and firing experiment

Original generated artwork from the project-approved weapon, cybernetic module and implant concept boards. The only redesigned art is the Helix Repeater and Solar Guillotine: their supplemental weapon assemblies now sit underneath the barrels. The other designs are cropped, matted and scaled for game use.

- `equipment.png`: 896 × 400 RGBA atlas, 8 columns × 5 rows, 112 × 80 cells. The first 26 cells are base/evolved pairs in the order defined by `EQUIPMENT_KEYS`; the next 13 are implants in the order defined by `IMPLANT_KEYS`. Used for the upgrade cards and equipped-item HUD.
- `deployed.png`: four 64 × 64 RGBA cells (Orbit Blades, Razor Halo, Combat Drone, Swarm Intelligence). The art is cosmetic; existing orbit paths and collision logic are unchanged.
- No external game artwork or other third-party assets were used. This is a browser prototype only; the Godot implementation is not changed here.

## Approved changes / Godot handoff

- Rename Null Lance to **Gauss Cannon**, and Mono Blades to **Orbit Blades**. Keep Mono Katana and all other names unchanged.
- Swap the compatible implants: Pulse Pistol + Flux Capacitor (fire rate), Railspike + Signal Amplifier (damage). Keep implant effects global and unchanged; each evolution still gives its associated implant effective rank 4.
- Pulse Pistol ranks 1–2 fire one shot; ranks 3–4 fire two sequential shots; rank 5 fires three sequential shots. Lock the initial aim angle for the burst; later shots originate at the current player position. Base inter-shot interval is 0.085 s, scaled by fire-rate bonuses. Retain the historical trigger cycle (0.57 s at ranks 1–3; 0.40 s at ranks 4–5), per-shot damage, velocity and penetration.
- Helix Repeater fires individual rounds continuously while a target is in range and visible, with a base shot interval of 0.044 s (previous five projectiles per 0.22 s). Existing fire-rate bonuses and the newly linked overclock scale that interval; retarget each shot. No idle catch-up volleys. The continuous rate is a starting point for playtesting, not final difficulty tuning.
- Ricochet rounds use an original luminous amber ring/disc rather than a straight projectile streak. Bounce mechanics and damage are unchanged; more comprehensive projectile effects remain for the next visual pass.
- Parking T markings have the stem pointing toward the nearest sidewalk; bay lengths, road dimensions, collision, navigation, and other world art remain unchanged.
- Shared browser save key remains unchanged; no general difficulty tuning.

## Verification

From the repository root, use Node with `@napi-rs/canvas` installed:
`node tests/neon-afterlife-weapons.cjs` and `node tests/neon-afterlife-city.cjs`.
The tests include replay checks at 30/60/120 simulated FPS, evolution links/overclock, atlas loading, parking paint, and landscape/portrait rendering. Actual mobile rendering, controls and gameplay feel still require a device playtest.
