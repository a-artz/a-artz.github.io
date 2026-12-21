# Neon Afterlife v0.4.7 — field supplies and combat polish

Browser experiment implementing owner-approved feedback from v0.4.6. No Godot changes or new general balance tuning. Existing save key and fixed two-row equipment HUD retained.

## Field supplies
- Original generated art based on approved Field Supplies concept, cropped and resized into a 96×64 RGBA atlas of six 32×32 cells, row-major repair, salvage, XP magnet, damage surge, overclock, barrier. Game-scale packaging fits the existing pickup footprint; collision, proximity, rewards, spawn probabilities and effect duration unchanged. In-world text labels removed; the existing nearby-supply HUD and post-pickup message remain.
- Six distinct colors and symbols: green cross, amber coin stack, violet magnet, red chevrons, silver-white lightning bolt, cyan shield. A cached 60×44 radial glow and broken pavement reflections per kind cost two small bitmap draws per visible pickup (glow and case). Procedural icon fallback if the image fails to load.
- Source art is generated specifically for this project from its approved original concept, not third-party game art.

## Effects
- EMP and Faraday Core: translucent continuous field (center ~30%, brighter at edge), slow gentle modulation, no rapid flashing rings. Faraday Core adds segmented internal rim and ticks. It is **not** a continuously damaging shield: original damage/intercept pulse timing, radius and cooldown unchanged.
- Katana: tapered double-layered pink-magenta slash with a trailing ribbon. Zero Edge uses two opposing crescents for its existing full-circle attack, pink with silver-white edge. Original damage, sector, duration and projectile interaction unchanged.
- Gravity Well and Event Horizon: cached 256×256 procedural vortex textures, multiple tapered violet ribbons, layered highlights, dark core, moving debris and gentle lifetime fade. Original pull/damage ranges unchanged.
- Damage: cyan offset outline derived from the actual player sprite alpha for the active animation pose, cached at most 48 masks. Fades over existing post-hit immunity. Temporary Barrier maintains the same cyan silhouette while active. Ordinary dash does not trigger the damage outline; the original dash trails remain. No lore or HUD health terminology changes.

## Progression
When the only available upgrade is Repair & Salvage, automatically consume the level's XP and grant its existing +35 integrity (capped) and +8 run credits, without pausing or clearing current movement input. Process multiple earned levels individually, retain surplus XP, and always show real choices if any weapon rank, implant rank, new slot or evolution remains eligible. If only the fallback is eligible in a max-rank non-matching build, it also auto-selects. No other upgrade weighting or effects changed.

## Verification
From repository root with Node and `@napi-rs/canvas`:
- `node tests/neon-afterlife-city.cjs`
- `node tests/neon-afterlife-weapons.cjs`
- `node tests/neon-afterlife-effects.cjs`
- `node tests/neon-afterlife-field.cjs`

Includes unchanged simulation and replay checks, pickup reward/appearance/cache checks, EMP transparency and continuity, all 48 directional shield masks, anti-stale selection, multiple automatic levels, remaining real upgrades and portrait/landscape render fixtures. Actual phone performance and play feel remain to be verified by the owner.
