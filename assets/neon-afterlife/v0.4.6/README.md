# Neon Afterlife v0.4.6 — projectile and combat effects

Browser playtest release implementing the approved original projectile and combat-effects concept boards. No external game artwork, dependencies, or audio are introduced. All new VFX are procedural; the existing character, enemy, city, equipment, and deployed weapon atlases are reused.

## Player feedback and changes

- The evolved Pulse Pistol (Helix Repeater) now has a **0.060 s** base inter-shot interval (previously 0.044 s). With its required effective rank-four Flux Capacitor and no other bonuses this is approximately **22.67 rounds/s** instead of 30.91, a 26.7% reduction. Base ranks, per-shot damage, speed, penetration, synergies and firing-rate bonus formulas are unchanged. The evolved stream still fires continuously whenever it has a visible target; no idle backlog. Compact warm projectiles with a small cyan accent and a short trail distinguish individual rounds.
- Friendly projectiles have distinct art by weapon and evolution: pulse slugs, piercing rail streaks, homing micro-missiles, small plasma pellets, segmented amber ricochet rings (cyan-accented evolved form), and cyan drone darts. A single 960 × 600 procedural atlas contains 15 rows and 24 directions/phases. Projectile art identity is captured on firing, so an upgrade does not visually change existing projectiles.
- Gunner shots are compact red lozenges; Warden shots are slightly larger red diamonds; Overseer shots are compact magenta-red rings. Only partially damaged projectiles display a compact integrity indicator. All hostile projectile integrity, collision radius, speed, damage and firing logic are unchanged.
- Katana uses a bright tapered arc and Zero Edge a cyan radial slash; EMP uses a faint segmented reach outline and quick unfilled pulse; Faraday Core adds a second ring. Arc weapons use slender branching-looking electric traces along the existing sequential hit chain (no new targets). Gravity wells use mostly transparent, rotating violet spiral arms around a small dark core. Thermal Lance and Solar Guillotine retain wall-clipped beams with a warm-white center and subtle swept afterimages. Viral attacks have dotted green transfer signals and small local infection marks. Hits and interceptions have short localized sparks. Dash retains its existing sprite afterimages with a subtle directional trail.
- Base Orbit Blades receive a 180-degree art-only rotation correction relative to their v0.4.5 orientation. Razor Halo's art orientation is unchanged; orbit positions, gain and collision shapes are unchanged.
- The equipped build HUD has two fixed rows of six equally sized square slots, weapons above implants. Empty positions have subdued placeholders. Evolved weapons and overclocked implants display a single star; exact names and effective ranks remain in title/accessible labels and the pause build screen.
- Browser progress uses its unchanged v0.3 save key. No general difficulty tuning or Godot project edits.

## Verification

Run from the repository root using Node and `@napi-rs/canvas`:
- `node tests/neon-afterlife-city.cjs`
- `node tests/neon-afterlife-weapons.cjs`
- `node tests/neon-afterlife-effects.cjs`

Checks include all six ranged weapon types and their evolution art, replay rates across 30/60/120 simulated FPS, all 360 cached projectile frames, compact hostile art, HUD slot ordering and star badges, read-only rendering, both orientations and a crowded stress replay. Real browser CSS layout and actual mobile performance remain manual playtest items (the workspace browser binary was unavailable). The concept art is visual direction, not a literal attack count or effect scale specification.
