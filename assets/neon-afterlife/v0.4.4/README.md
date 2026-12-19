# Neon Afterlife v0.4.4 — The Sprawl city kit

Original art generated for this project from its approved cyberpunk street concept, not extracted from another game. The three palette-optimized PNG atlases are the runtime assets.

| Atlas | Dimensions | Layout |
| --- | --- | --- |
| ground.png | 256 × 256 | 2 × 2, 128px tiles; two asphalt and two pavement variants |
| buildings.png | 768 × 384 | 4 × 2, 192px cells: noodle shop, clinic, storefront, repair garage, bar, apartments, power substation, convenience shop |
| props.png | 192 × 144 | 4 × 3, 48px cells; vending machine, bins, bollard, barricade, utility cabinet, crate, HVAC, planter, manhole, grate, litter, damaged paving |

## Browser implementation

- Seeded, continuous 432-unit street grid; 184-unit total road width (two 56-unit travel lanes and two 36-unit parking lanes), 30-unit sidewalks, rounded intersection curbs, 86-unit parking marking spacing. About 22% of blocks have four shops around 72-unit cross-alleys; other blocks have a single building. Footprints, building selection and prop placement are deterministic for each run.
- Building footprints block player movement, dashes, enemy movement, gravity displacement, friendly shots and hostile bolts. Swept collision prevents tunneling; shared local navigation fields guide enemies around obstacles, with far-road waypoints outside the local field.
- Decorations are non-solid for this first playtest. Drone weapon orbit shortens near walls; EMP/gravity/viral area effects can cross obstacles. Ordinary pickup attraction respects walls; global XP magnets intentionally pull XP through buildings so exploration rewards cannot strand XP. Caches and drops are placed on clear ground. Direct targeting and beam damage require line of sight.
- Static textures and baked reflections live in a bounded, recycled chunk cache (24 chunks); dynamic sprites, weapon effects and rain remain separate. Missing image assets have procedural fallbacks.
- Existing save key, enhancement prices, movement values, weapon statistics, boss milestones and spawn scaling unchanged. Terrain will change practical difficulty; test before changing numerical balance.
- This is the first browser city implementation. A fully tuned city, enemy spawn/navigation behavior in long runs, phone rendering rate, varied building orientations, and Godot integration remain future work.

## Verification

Node/V8 with native canvas: deterministic blocks, swept collision and wall sliding, preserved free dash distance, safe spawns and caches, small and boss navigation, projectile impacts, XP magnet collection, both viewport orientations, boss timings, old save loading and a 420-enemy/180-tick stress scenario. 120 additional route cases across ten seeds all reached their destinations. Native canvas rendering is **not** a physical device benchmark.
