# Neon Afterlife browser enemy atlases — v0.4.3

Original generated art based on Andrew's approved Neon Afterlife enemy lineup.
Seven transparent movement/hover atlases, with fixed pivots and eight facing directions.
Source sheets, prompts, and complete per-frame metadata are retained in the project asset pack.
No third-party game sprites were intentionally used. Commercial licensing/provenance review
remains a release requirement.

The browser keeps one decoded image and one precomputed flash mask per enemy type
and draws a source cell with nearest-neighbor sampling. It retains the old procedural
fallback if an atlas is unavailable. Animation timing and sizing are visual-only.

Deferred: Warden ground stomp/shockwave with wind-up, area telegraph, impact and recovery;
do not change its current attack behavior until the mechanic is explicitly designed.
