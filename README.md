# JavaScript University

**A free, browser-based JavaScript learning campus — from absolute beginner to full-stack application development.**

Learn the concepts, practise in an in-browser coding lab, track your progress, and build practical projects. Lessons use clear explanations, deliberately ridiculous examples, mathematics, and real-world scenarios such as patient records and hospital workflows.

[![Repository validation](https://github.com/shreebalaji767/Brightside/actions/workflows/validate.yml/badge.svg)](https://github.com/shreebalaji767/Brightside/actions/workflows/validate.yml)

- **Live site / default landing page:** https://shreebalaji767.github.io/Brightside/
- **Full course homepage:** https://shreebalaji767.github.io/Brightside/campus.html — curriculum, progress dashboard, lesson search and learning resources.
- **Practice Lab:** https://shreebalaji767.github.io/Brightside/practice.html
- **Repository:** https://github.com/shreebalaji767/Brightside

## What is included

- **100 lesson pages**, numbered 001–100, organized into 10 modules from programming foundations through full-stack engineering, data, AI and a final capstone.
- **Practical JavaScript:** browser interfaces, APIs, Node.js, Express, SQL, PostgreSQL, authentication, and React.
- **Mathematics alongside coding:** arithmetic, percentages, precision, calculations, and applied problem-solving.
- **Interactive Practice Lab:** edit JavaScript, run it in a restricted browser frame, inspect output, complete challenges, and save exercises in the current browser.
- **Learning progress:** mark lessons complete, track challenge progress, and revisit lesson links from the dashboard.
- **Installable PWA:** the site includes a web app manifest and service worker for supported browsers.
- **Responsive glass-style interface:** compact lesson cards and consistent lesson-section styling.

## Curriculum

The course contains **exactly 100 numbered lessons in 10 modules**, with 10 lessons per module. The machine-readable source of truth is [`curriculum.json`](curriculum.json); it records each lesson's number, title, page path and module assignment. The campus catalogue and progress tracker are checked against the complete 001–100 sequence by the repository validator.

| Lessons | Module | Focus |
| --- | --- | --- |
| 001–010 | Programming & Web Foundations | Programming concepts, JavaScript basics, data structures, and the browser |
| 011–020 | JavaScript Core & Problem Solving | Language fundamentals, debugging, functions, and problem-solving patterns |
| 021–030 | Modern JavaScript & Browser Engineering | Async JavaScript, modules, browser APIs, storage, and web requests |
| 031–040 | APIs, Backend & Database Foundations | Node.js, Express, APIs, SQL, PostgreSQL, authentication, and application foundations |
| 041–050 | React, TypeScript & Full-Stack Development | React, routing, forms, state, TypeScript, testing, and full-stack integration |
| 051–060 | Professional Backend & Database Engineering | Advanced SQL, transactions, security, API engineering, system design, and backend operations |
| 061–070 | Cloud, DevOps, Security & Reliability | Cloud infrastructure, delivery pipelines, production security, testing, and reliability |
| 071–080 | Advanced Frontend & User Experience | Frontend architecture, state, performance, accessibility, and responsive experience |
| 081–090 | Computer Science, Data & AI Engineering | Forms, analytics, data engineering, machine learning, LLMs, and agent workflows |
| 091–100 | Integrated Engineering & Final Capstone | Search and RAG, system architecture, cloud, hospital projects, computer science, and the final capstone |

Start at [Lesson 001](https://shreebalaji767.github.io/Brightside/lessons/lesson-001.html), browse the [complete curriculum](https://shreebalaji767.github.io/Brightside/campus.html#curriculum), or inspect the [curriculum registry](curriculum.json).

## Run locally

This is a static website. There is no npm install or build step required to browse the lessons.

1. Clone the repository:
   ```bash
   git clone https://github.com/shreebalaji767/Brightside.git
   cd Brightside
   ```
2. Start a local static server. For example, with Python:
   ```bash
   python -m http.server 8000
   ```
3. Open http://localhost:8000 in your browser.

You can also use a code editor's static-server extension. Serving the files over HTTP is recommended over opening `index.html` directly, especially when testing service-worker and PWA behavior.

## Project structure

```text
Brightside/
├── index.html              # Default minimal landing page
├── campus.html             # Full homepage and lesson catalogue
├── welcome.html            # Alternate minimal landing page
├── welcome.css             # Minimal landing page styles
├── homepage.css            # Homepage layout
├── platform.css            # Shared site navigation and platform styles
├── platform.js             # Shared homepage navigation behavior
├── design-system.css       # Design tokens and shared foundations
├── glass-system.css        # Shared glass UI and compact lesson-card styling
├── academy.css             # Progress dashboard styling
├── academy.js              # Lesson completion and progress tracking
├── practice.html           # Browser-based coding lab
├── practice.css
├── practice.js
├── lesson.css              # Shared lesson styles
├── lesson-platform.css     # Shared lesson navigation/layout
├── lesson.js               # Shared lesson behavior
├── lessons/                # All numbered lesson pages and their assets
│   ├── lesson-NNN.html     # Individual lesson content
│   ├── lesson-NNN.css      # Lesson-specific styling
│   └── lesson-NNN.js       # Lesson-specific interactions
├── javascript-logo.png     # Site logo and app icon
├── manifest.webmanifest    # PWA manifest
├── pwa.js                  # Install prompt and service-worker registration
└── service-worker.js       # Offline asset cache
```

Not every early lesson has a separate CSS or JavaScript file; files are added where a lesson needs its own styling or interaction.

## How progress and saved exercises work

The learning dashboard and Practice Lab store progress and saved snippets in the browser's `localStorage`. This means:

- Progress is local to the browser and device being used.
- Clearing site data or browser storage can remove that progress.
- Progress does not currently sync between devices or accounts.
- Do not save passwords, patient-identifiable information, or other sensitive data in practice snippets.

The Practice Lab runs submitted code in a restricted iframe. It is intended for learning, not for executing untrusted production code or handling confidential information.

## Publishing

The live site is published with **GitHub Pages** from the repository's `main` branch. Changes pushed to the publishing source are deployed by GitHub Pages.

All numbered lesson pages and their lesson-specific CSS/JavaScript files live in `lessons/`. Keep the lesson catalogue, progress tracking, navigation, and service-worker asset list in sync. Follow the existing numbered lesson template and shared styles so new lessons retain the same compact-card and glass UI.

### Automated GitHub Actions checks

The `Repository validation` workflow runs automatically on every push to `main` and every pull request. It checks that lesson numbers are continuous from 001, homepage links and progress tracking include every lesson, local HTML/CSS references resolve, all lesson assets are included in the service-worker cache, and every JavaScript file passes Node.js syntax checking. You can also run it manually from the **Actions** tab.

## Contributing

For a lesson addition or site change:

1. Keep existing navigation and visual design consistent.
2. Use the next available lesson number; do not reuse an existing number.
3. Add lesson files only when needed and link them from the curriculum.
4. Update `academy.js` so progress tracking includes the new lesson.
5. Update `service-worker.js` and its cache version when cached assets change.
6. Check links, lesson numbering, responsive layout, and browser-console errors before publishing.
7. Do not add images or external image links to lessons unless they are specifically requested.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the project checklist.

## License

No license has been declared for this repository yet. Unless a license is added, the default copyright rules apply; do not assume the code or lesson content is licensed for reuse.


## Reliability checks

The GitHub Actions validator checks lesson numbering, local links and fragments, duplicate live HTML IDs, label targets, lesson JavaScript DOM references, JavaScript syntax (including inline scripts), the PWA manifest and the complete service-worker precache list. The service worker only removes older caches belonging to this application and keeps failed navigations on their requested URL without redirecting them to the homepage.


### Lesson 051 — Advanced SQL

Lesson 051 covers PostgreSQL JOINs, aggregate and conditional queries, subqueries, CTEs, window functions, hospital reporting, avoiding join fan-out, views, stored routines, transactions, query plans, Prisma raw queries and report security.

### Lesson 052 — Database Transactions and Concurrency

Lesson 052 covers ACID, race conditions, atomic conditional updates, database constraints, row-level locks, isolation levels, deadlocks, optimistic and pessimistic locking, safe appointment booking, idempotent payment events, retry strategies, connection pools, concurrency testing, monitoring and Little's Law.


### Lesson 053 — Database Security and Disaster Recovery

Lesson 053 covers authentication and authorization, RBAC and resource-level access, secure Express middleware, Argon2id password hashing, SQL injection prevention, PostgreSQL row-level security, database grants, encryption, secrets management, audit logging, PostgreSQL backups, RPO/RTO, PITR, web security controls and security testing.


### Lesson 054 — REST APIs and Hospital Backend Design

Lesson 054 covers HTTP requests and responses, GET/POST/PUT/PATCH/DELETE, status codes, REST resource design, Express + TypeScript architecture, Zod validation, controllers/services/repositories, offset and cursor pagination, filtering, allowlisted sorting, consistent errors, API versioning, authorization, rate limiting, safe appointment booking, payment idempotency, API testing, OpenAPI and throughput mathematics.

### Lesson 055 — Advanced API Engineering and Real-Time Hospital Systems

Lesson 055 covers synchronous and asynchronous execution, Promises, async/await, background jobs, BullMQ and Redis queues, retries and exponential backoff, idempotent workers, caching and invalidation, webhook signature verification and deduplication, Socket.IO/WebSockets, polling versus SSE, event-driven architecture, the transactional outbox pattern, monitoring, latency percentiles and worker-throughput calculations.
