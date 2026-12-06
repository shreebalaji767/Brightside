# Contributing to JavaScript University

Thank you for helping improve JavaScript University.

## Project principles

- Preserve the existing site structure and visual identity.
- Keep the compact lesson-card grid and shared glass UI consistent.
- Prefer clear, detailed explanations with accurate examples and practical exercises.
- Do not add decorative images or image links unless they are explicitly needed.
- Keep the site usable on desktop and mobile, including keyboard-accessible controls.

## Adding a lesson

1. Check the latest published lesson number and use the next number.
2. Create the lesson page and any lesson-specific CSS/JavaScript inside `lessons/`. Reference shared root assets with `../` paths.
3. Add a compact curriculum card to `index.html` using the `lessons/lesson-NNN.html` URL.
4. Add the lesson title and `lessons/lesson-NNN.html` path to the arrays in `academy.js`.
5. Add `./lessons/lesson-NNN.*` assets to `service-worker.js` and increment its cache version.
6. Update previous/next lesson navigation.
7. Verify that the curriculum count, progress count, links, and lesson numbering agree.
8. Wait for the **Repository validation** GitHub Actions check to pass on the push or pull request. Fix any reported broken links, missing cache entries, numbering gaps, or JavaScript syntax errors.

## Automated validation

GitHub Actions runs `scripts/validate-lessons.mjs` on pushes to `main` and pull requests. It checks continuous lesson numbering, homepage and progress-tracker coverage, local HTML/CSS references, service-worker lesson assets, and JavaScript syntax with Node.js 22. The workflow can also be started manually from the repository's **Actions** tab.

## Before submitting changes

- Check all modified links and asset paths.
- Check the browser console for JavaScript errors.
- Test responsive layouts at desktop and mobile widths.
- Test the Practice Lab if its code or styles changed.
- Test the service worker/PWA over localhost or HTTPS.
- Never include credentials, API keys, patient-identifiable information, or other secrets.

This repository is currently a static site and does not require a build step.


## Reliability checks

Before merging, require the **Repository validation** workflow to pass. It checks page metadata, duplicate IDs, in-page anchors, labels, lesson script-to-DOM references, inline and external JavaScript syntax, manifest icons, local asset links and service-worker cache coverage. Do not silence a failed check without fixing its underlying cause.
