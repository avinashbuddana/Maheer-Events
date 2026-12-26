# 3D design studio (approved 2026-12-26)

**Intent:** make the AI design studio feel special with interactive 3D, without AI agents, and make it findable in search.

**Included:** tap or button restyling (backdrop, flowers, tables, lights); camera tour; day/evening with falling petals; photo and share link; a dedicated page in English, German and Dutch with its own metadata, structured data, sitemap entry and internal links.

**Approaches:** extend the existing Three.js engine (chosen: no new packages, keeps the offline concept planner). Rebuilding in another 3D library added weight for little gain; ready-made 3D models would slow phones down.

**Constraints:** respect reduced motion and the homepage motion toggle; keep the written concept when WebGL is missing; do not claim live AI; shared links are untrusted input.
