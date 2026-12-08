# Lessons

This folder contains the complete set of **100 numbered JavaScript University lesson pages**, plus lesson-specific assets.

- `lesson-NNN.html` — lesson content
- `lesson-NNN.css` — optional lesson-specific styles
- `lesson-NNN.js` — optional lesson-specific interactions

Shared site assets remain in the repository root. Lesson pages reference those shared assets with `../` paths.

## Curriculum registry

The canonical course catalogue is maintained in the repository-root [`curriculum.json`](../curriculum.json). It defines exactly 100 lessons, grouped into 10 modules of 10 lessons each, and records each lesson's title, page path, module assignment, and availability status.

When changing the curriculum:

1. Update `curriculum.json` first so lesson IDs, titles, paths, and module assignments remain authoritative.
2. Keep the campus catalogue in `campus.html` and progress tracking in `academy.js` aligned with the registry.
3. Preserve existing lesson URLs and three-digit numbering.
4. Update `service-worker.js` when a new asset must be available offline.
5. Run `node scripts/validate-lessons.mjs` before publishing.

The repository validator checks that the lesson pages form a continuous 001–100 sequence, the registry contains exactly 10 modules with 10 lessons each, and the homepage catalogue agrees with the registry.

## Existing topic notes

- Lesson 053 focuses on hospital database security, access control, RLS, encryption, audit logging, backup and disaster recovery.
- Lesson 056 covers system design, scaling, load balancing, reverse proxies, PostgreSQL replication, sharding, CDNs, microservices, reliability and capacity planning.
