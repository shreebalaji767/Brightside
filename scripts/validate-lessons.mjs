import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LESSONS_DIR = path.join(ROOT, "lessons");
const errors = [];
let lessonFiles = [];
let lessonNumbers = [];

function report(message) {
  errors.push(message);
  console.error("::error::" + message);
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if ([".git", "node_modules", ".github"].includes(entry.name)) return [];
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function stripExamples(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<pre\b([^>]*)>([\s\S]*?)<\/pre\s*>/gi, (_, attributes, body) =>
      /<code\b/i.test(body) ? "" : "<pre" + attributes + "></pre>")
    .replace(/<(code|style|template)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<textarea\b([^>]*)>[\s\S]*?<\/textarea\s*>/gi, (_, attributes) =>
      "<textarea" + attributes + "></textarea>")
    .replace(/<script\b([^>]*)>[\s\S]*?<\/script\s*>/gi, (_, attributes) =>
      /\bsrc\s*=/.test(attributes) ? "<script" + attributes + "></script>" : "")
    .replace(/&lt;[^&]*?&gt;/gi, "");
}

function localPath(sourceFile, rawReference) {
  const ref = rawReference.trim();
  if (!ref || ref.startsWith("#") || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(ref)) return null;
  const pathname = ref.split(/[?#]/, 1)[0];
  if (!pathname) return null;
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    report(path.relative(ROOT, sourceFile) + ': malformed URL encoding in "' + rawReference + '"');
    return null;
  }
  return path.normalize(decoded.startsWith("/")
    ? path.resolve(ROOT, decoded.replace(/^\/+/, ""))
    : path.resolve(path.dirname(sourceFile), decoded));
}

function extractAttributes(markup, attribute) {
  const doubleQuote = String.fromCharCode(34);
  const singleQuote = String.fromCharCode(39);
  const pattern = "\\s" + attribute + "=(?:" +
    doubleQuote + "([^" + doubleQuote + "]*)" + doubleQuote + "|" +
    singleQuote + "([^" + singleQuote + "]*)" + singleQuote + ")";
  return [...markup.matchAll(new RegExp(pattern, "gi"))]
    .map(match => match[1] ?? match[2]);
}
function extractIds(markup, sourceFile) {
  const ids = extractAttributes(markup, "id");
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) report(path.relative(ROOT, sourceFile) + ': duplicate live HTML id "' + id + '"');
    seen.add(id);
  }
  return seen;
}

function runNodeCheck(file, source, isModule = false) {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "jsu-check-"));
  const tempFile = path.join(tempDir, isModule ? "inline.mjs" : "inline.js");
  try {
    fs.writeFileSync(tempFile, source, "utf8");
    const result = spawnSync(process.execPath, ["--check", tempFile], { encoding: "utf8" });
    if (result.status !== 0) {
      report(path.relative(ROOT, file) + ": JavaScript syntax error:\n" +
        (result.stderr || result.stdout || "node --check failed").trim());
    }
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

lessonFiles = fs.existsSync(LESSONS_DIR)
  ? fs.readdirSync(LESSONS_DIR).filter(name => /^lesson-\d{3}\.html$/.test(name)).sort()
  : [];
if (!lessonFiles.length) report("No numbered lesson pages found in lessons/.");

lessonNumbers = lessonFiles.map(name => Number(name.match(/^lesson-(\d{3})\.html$/)[1]));
const expectedNumbers = Array.from({ length: lessonNumbers.length }, (_, i) => i + 1);
if (lessonNumbers.length !== new Set(lessonNumbers).size ||
    lessonNumbers.some((number, index) => number !== expectedNumbers[index])) {
  report("Lesson numbering must be continuous from 001 with no gaps or duplicates.");
}

const rootLessonFiles = fs.readdirSync(ROOT).filter(name => /^lesson-\d{3}\./.test(name));
if (rootLessonFiles.length) report("Numbered lesson files must live in lessons/: " + rootLessonFiles.join(", "));

for (const number of lessonNumbers) {
  const stem = "lesson-" + String(number).padStart(3, "0");
  const css = path.join(LESSONS_DIR, stem + ".css");
  const js = path.join(LESSONS_DIR, stem + ".js");
  if (number !== 1 && (!fs.existsSync(css) || !fs.existsSync(js))) {
    report(stem + " must include both its lesson-specific CSS and JavaScript files.");
  }
}

for (const required of ["index.html", "campus.html", "academy.js", "curriculum.json", "service-worker.js", "manifest.webmanifest"]) {
  if (!fs.existsSync(path.join(ROOT, required))) report("Required project file missing: " + required);
}


const questHtmlPath = path.join(ROOT, "campus-quest.html");
const questJsPath = path.join(ROOT, "campus-quest.js");
const questCssPath = path.join(ROOT, "campus-quest-page.css");
const glassCssPath = path.join(ROOT, "glass-system.css");
if ([questHtmlPath, questJsPath, questCssPath, glassCssPath].every(file => fs.existsSync(file))) {
  const questHtml = fs.readFileSync(questHtmlPath, "utf8");
  const questJs = fs.readFileSync(questJsPath, "utf8");
  const glassCss = fs.readFileSync(glassCssPath, "utf8");
  const academy = fs.readFileSync(path.join(ROOT, "academy.js"), "utf8");
  const worker = fs.readFileSync(path.join(ROOT, "service-worker.js"), "utf8");
  if (!/<body\b[^>]*class=["'][^"']*\bcq-page-body\b/i.test(questHtml) ||
      !/<div\s+id=["']cqMount["']/.test(questHtml)) {
    report("Campus Quest standalone page must opt into the game layout and provide its mount point.");
  }
  if (!questJs.includes('const launcher = isQuestPage ? ""') ||
      !questJs.includes('if (!isQuestPage) return;')) {
    report("Campus Quest must render only its launcher on ordinary pages.");
  }
  if (!glassCss.includes("HARD GUARD: game panels must never appear on ordinary site pages")) {
    report("Global CSS must prevent Campus Quest game panels from appearing outside the standalone game page.");
  }
  if (!academy.includes("campus-quest.js?v=launcher-2")) {
    report("Campus Quest launcher script must use a cache-busted URL on ordinary pages.");
  }
  if (!worker.includes("Game assets are network-first") ||
      !worker.includes("campus-quest\\.js|campus-quest-page\\.css")) {
    report("Service worker must fetch fresh Campus Quest assets before using cached copies.");
  }
  if (worker.includes('caches.match("./index.html")')) {
    report("Service worker must not replace failed page refreshes with the landing page.");
  }
}

const htmlFiles = walk(ROOT).filter(file => file.endsWith(".html"));
const htmlInfo = new Map();
for (const file of htmlFiles) {
  const raw = fs.readFileSync(file, "utf8");
  const brandLink = raw.match(/<a\b([^>]*\bclass=["'][^"']*\bbrand\b[^"']*["'][^>]*)>/i);
  if (brandLink) {
    const href = brandLink[1].match(/\bhref=["']([^"']+)["']/i)?.[1];
    const target = href ? localPath(file, href) : null;
    if (!target || path.normalize(target) !== path.normalize(path.join(ROOT, "index.html"))) {
      report(path.relative(ROOT, file) + ": site logo must link to the landing page (index.html).");
    }
  }
  if (!/<html\b[^>]*\blang=["'][^"']+["']/i.test(raw)) report(path.relative(ROOT, file) + ": missing html lang attribute.");
  if (!/<title>[\s\S]*?<\/title>/i.test(raw)) report(path.relative(ROOT, file) + ": missing document title.");
  const clean = stripExamples(raw);
  const ids = extractIds(clean, file);
  htmlInfo.set(path.normalize(file), { raw, clean, ids });
}

const homepage = htmlInfo.get(path.join(ROOT, "campus.html"));
if (homepage) {
  const linked = [...homepage.raw.matchAll(/lessons\/lesson-(\d{3})\.html/g)].map(match => Number(match[1]));
  const unique = [...new Set(linked)].sort((a, b) => a - b);
  if (unique.length !== expectedNumbers.length || unique.some((number, index) => number !== expectedNumbers[index])) {
    report("Course homepage lesson links do not match the complete published lesson sequence.");
  }
}


function decodeHtmlText(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const curriculumPath = path.join(ROOT, "curriculum.json");
let curriculum = null;
if (fs.existsSync(curriculumPath)) {
  try {
    curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
    const modules = Array.isArray(curriculum.modules) ? curriculum.modules : [];
    const lessons = Array.isArray(curriculum.lessons) ? curriculum.lessons : [];
    if (curriculum.schemaVersion !== 1) report("curriculum.json must declare schemaVersion 1.");
    if (curriculum.course?.totalLessons !== 100 || curriculum.course?.moduleCount !== 10) {
      report("curriculum.json course metadata must declare exactly 100 lessons and 10 modules.");
    }
    if (lessonFiles.length !== 100 || lessons.length !== 100) {
      report("The course must contain exactly 100 lesson pages and 100 curriculum registry entries.");
    }
    if (modules.length !== 10) report("curriculum.json must contain exactly 10 modules.");
    const moduleIds = new Set();
    modules.forEach((module, index) => {
      const expectedStart = index * 10 + 1;
      const expectedEnd = expectedStart + 9;
      if (!module.id || moduleIds.has(module.id)) report("Curriculum module IDs must be present and unique.");
      moduleIds.add(module.id);
      if (module.lessonStart !== expectedStart || module.lessonEnd !== expectedEnd) {
        report("Curriculum module " + (index + 1) + " must cover lessons " +
          String(expectedStart).padStart(3, "0") + "–" + String(expectedEnd).padStart(3, "0") + ".");
      }
      if (!module.title || !module.description) report("Curriculum module " + (index + 1) + " needs a title and description.");
    });
    lessons.forEach((lesson, index) => {
      const number = index + 1;
      const padded = String(number).padStart(3, "0");
      const expectedPath = "lessons/lesson-" + padded + ".html";
      const expectedModule = modules[Math.floor(index / 10)]?.id;
      if (lesson.number !== number || lesson.id !== "lesson-" + padded || lesson.path !== expectedPath) {
        report("Curriculum registry entry " + padded + " has an incorrect number, ID, or page path.");
      }
      if (!lesson.title || typeof lesson.title !== "string") report("Curriculum registry entry " + padded + " is missing its title.");
      if (lesson.moduleId !== expectedModule) report("Curriculum registry entry " + padded + " is assigned to the wrong module.");
      if (!fs.existsSync(path.join(ROOT, expectedPath))) report("Curriculum registry page is missing: " + expectedPath);
    });
    if (homepage) {
      const cards = [...homepage.raw.matchAll(/<article class="lesson-card[^"]*"[^>]*>[\s\S]*?<span class="lesson-number">LESSON (\d{3})<\/span>[\s\S]*?<h3>([\s\S]*?)<\/h3>[\s\S]*?<a class="lesson-link" href="([^"]+)"/g)];
      if (cards.length !== lessons.length) report("Campus lesson cards do not match the curriculum registry count.");
      cards.forEach((match, index) => {
        const lesson = lessons[index];
        if (!lesson) return;
        const cardNumber = Number(match[1]);
        const cardTitle = decodeHtmlText(match[2].replace(/<[^>]*>/g, ""));
        const cardPath = match[3];
        if (cardNumber !== lesson.number || cardTitle !== lesson.title || cardPath !== lesson.path) {
          report("Campus catalogue card " + String(index + 1).padStart(3, "0") +
            " does not match its curriculum registry entry.");
        }
      });
    }
    const duplicateTitles = new Map();
    lessons.forEach(lesson => duplicateTitles.set(lesson.title, [...(duplicateTitles.get(lesson.title) || []), lesson.number]));
    for (const [title, numbers] of duplicateTitles) {
      if (numbers.length > 1) console.warn("Curriculum review note: repeated title on lessons " +
        numbers.map(number => String(number).padStart(3, "0")).join(", ") + ": " + title);
    }
  } catch (error) {
    report("curriculum.json is invalid or could not be checked: " + error.message);
  }
} else {
  report("Required curriculum registry is missing: curriculum.json.");
}

const academyPath = path.join(ROOT, "academy.js");
if (fs.existsSync(academyPath)) {
  const academy = fs.readFileSync(academyPath, "utf8");
  const tracked = [...academy.matchAll(/lessons\/lesson-(\d{3})\.html/g)].map(match => Number(match[1]));
  const unique = [...new Set(tracked)].sort((a, b) => a - b);
  if (unique.length !== expectedNumbers.length || unique.some((number, index) => number !== expectedNumbers[index])) {
    report("academy.js progress tracking does not match the published lesson sequence.");
  }
}

const serviceWorkerPath = path.join(ROOT, "service-worker.js");
const cacheEntries = new Set();
if (fs.existsSync(serviceWorkerPath)) {
  const worker = fs.readFileSync(serviceWorkerPath, "utf8");
  const coreMatch = worker.match(/const\s+CORE\s*=\s*\[([\s\S]*?)\];/);
  if (!coreMatch) {
    report("service-worker.js must define its precache CORE array.");
  } else {
    const entries = [...coreMatch[1].matchAll(/["']([^"']+)["']/g)].map(match => match[1]);
    for (const entry of entries) {
      const resolved = localPath(serviceWorkerPath, entry);
      if (!resolved) continue;
      if (cacheEntries.has(resolved)) report("Duplicate service-worker cache entry: " + entry);
      cacheEntries.add(resolved);
      if (!fs.existsSync(resolved)) report("Service worker caches a missing file: " + entry);
    }
  }
  if (!worker.includes('const CACHE_PREFIX = "js-university-"') || !worker.includes("key.startsWith(CACHE_PREFIX)")) {
    report("Service worker activation must only delete older JavaScript University caches.");
  }
  if (/cache\.addAll\(CORE\)\.catch\(\s*\(\s*\)\s*=>\s*\{\s*\}\s*\)/.test(worker)) {
    report("Service worker must not silently ignore a failed precache operation.");
  }
}

for (const [file, info] of htmlInfo) {
  const { raw, clean, ids } = info;
  const isLatestLesson = path.dirname(file) === LESSONS_DIR && path.basename(file) === lessonFiles.at(-1);

  for (const reference of extractAttributes(clean, "href").concat(extractAttributes(clean, "src"), extractAttributes(clean, "action"))) {
    const target = localPath(file, reference);
    if (!target) {
      if (reference.startsWith("#")) {
        const fragment = reference.slice(1);
        if (fragment && !ids.has(decodeURIComponent(fragment))) {
          report(path.relative(ROOT, file) + ': missing in-page anchor "' + reference + '"');
        }
      }
      continue;
    }
    if (fs.existsSync(target)) {
      if (fs.statSync(target).isDirectory() && !fs.existsSync(path.join(target, "index.html"))) {
        report(path.relative(ROOT, file) + ': linked directory has no index.html: "' + reference + '"');
      }
      const fragment = reference.split("#")[1]?.split("?")[0];
      if (fragment && target.endsWith(".html")) {
        const targetInfo = htmlInfo.get(path.normalize(target));
        let decoded = fragment;
        try { decoded = decodeURIComponent(fragment); } catch {}
        if (targetInfo && !targetInfo.ids.has(decoded)) {
          report(path.relative(ROOT, file) + ': link points to missing anchor "' + reference + '"');
        }
      }
      if (/\.(?:html|css|js|png|jpe?g|svg|webmanifest|woff2?)$/i.test(target) &&
          !cacheEntries.has(path.normalize(target))) {
        report(path.relative(ROOT, file) + ': service worker does not precache local asset "' + reference + '"');
      }
      continue;
    }
    if (isLatestLesson) {
      const next = path.join(LESSONS_DIR, "lesson-" + String(lessonNumbers.at(-1) + 1).padStart(3, "0") + ".html");
      if (path.normalize(target) === path.normalize(next)) continue;
    }
    report(path.relative(ROOT, file) + ': broken local reference "' + reference + '"');
  }

  for (const labelFor of extractAttributes(clean, "for")) {
    if (labelFor && !ids.has(labelFor)) report(path.relative(ROOT, file) + ': label points to missing id "' + labelFor + '"');
  }

  for (const match of raw.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (/\bsrc\s*=/.test(match[1])) continue;
    const type = (match[1].match(/\btype=["']([^"']+)["']/i)?.[1] || "").toLowerCase();
    if (["application/json", "application/ld+json", "importmap"].includes(type)) continue;
    const code = match[2].trim();
    if (code) runNodeCheck(file, code, type === "module");
  }

  if (path.dirname(file) === LESSONS_DIR) {
    const number = Number(path.basename(file).match(/^lesson-(\d{3})\.html$/)?.[1]);
    const lessonJs = path.join(LESSONS_DIR, "lesson-" + String(number).padStart(3, "0") + ".js");
    const sharedJs = number === 1 ? path.join(ROOT, "lesson.js") : null;
    for (const jsFile of [lessonJs, sharedJs].filter(Boolean)) {
      if (!fs.existsSync(jsFile)) continue;
      const code = fs.readFileSync(jsFile, "utf8");
      const referencedIds = new Set([
        ...[...code.matchAll(/getElementById\(\s*["']([^"']+)["']\s*\)/g)].map(match => match[1]),
        ...[...code.matchAll(/\$\(\s*["']([^"']+)["']\s*\)/g)].map(match => match[1])
      ]);
      const generatedByAcademy = new Set(["lessonProgressState", "markLessonDone"]);
      for (const id of referencedIds) {
        if (!ids.has(id) && !generatedByAcademy.has(id)) {
          report(path.relative(ROOT, jsFile) + ': JavaScript references missing HTML id "' + id + '" in ' + path.basename(file));
        }
      }
    }
  }
}

const cssFiles = walk(ROOT).filter(file => file.endsWith(".css"));
for (const file of cssFiles) {
  const css = fs.readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const match of css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)) {
    const target = localPath(file, match[2]);
    if (!target) continue;
    if (!fs.existsSync(target)) report(path.relative(ROOT, file) + ': broken CSS asset "' + match[2] + '"');
    else if (!cacheEntries.has(path.normalize(target))) report(path.relative(ROOT, file) + ': service worker does not precache CSS asset "' + match[2] + '"');
  }
}

const jsFiles = walk(ROOT).filter(file => file.endsWith(".js"));
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) {
    report("JavaScript syntax error in " + path.relative(ROOT, file) + ":\n" +
      (result.stderr || result.stdout || "node --check failed").trim());
  }
}

const manifestPath = path.join(ROOT, "manifest.webmanifest");
if (fs.existsSync(manifestPath)) {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    for (const icon of manifest.icons || []) {
      const iconPath = localPath(manifestPath, icon.src);
      if (iconPath && !fs.existsSync(iconPath)) report("PWA manifest icon is missing: " + icon.src);
    }
    if (!manifest.name || !manifest.start_url || !manifest.scope || !Array.isArray(manifest.icons) || !manifest.icons.length) {
      report("PWA manifest is missing required name, start_url, scope or icons.");
    }
  } catch (error) {
    report("manifest.webmanifest is invalid JSON: " + error.message);
  }
}

if (errors.length) {
  console.error("\nValidation failed: " + errors.length + " issue(s).");
  process.exit(1);
}

console.log("Repository validation passed.");
console.log("Lessons: " + lessonFiles.length + " pages, continuously numbered from 001.");
console.log("HTML: " + htmlFiles.length + " pages checked for titles, language, IDs, labels and anchors.");
console.log("Assets: local links, CSS assets, manifest icons and service-worker cache checked.");
console.log("JavaScript: " + jsFiles.length + " files and inline scripts syntax checked.");
console.log("Lesson scripts: literal DOM ID references checked against their page.");
