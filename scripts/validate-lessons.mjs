import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LESSONS_DIR = path.join(ROOT, "lessons");
const errors = [];
let lessonNumbers = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if ([".git", "node_modules", ".github"].includes(entry.name)) return [];
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function report(message) {
  errors.push(message);
  console.error("::error::" + message);
}

function extractNumbers(content, regex) {
  return [...content.matchAll(regex)].map((match) => Number(match[1]));
}

function matchesExpected(actual, expected) {
  const unique = [...new Set(actual)].sort((a, b) => a - b);
  return unique.length === expected.length && unique.every((n, i) => n === expected[i]);
}

function checkReference(sourceFile, raw, allowNextLesson = false) {
  const ref = raw.trim();
  if (!ref || ref.startsWith("#") || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(ref)) return;

  const pathname = ref.split(/[?#]/, 1)[0];
  if (!pathname) return;

  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    report(path.relative(ROOT, sourceFile) + ': malformed URL encoding in "' + raw + '"');
    return;
  }

  const target = path.resolve(path.dirname(sourceFile), decoded.replace(/^\/+/, ""));
  if (fs.existsSync(target)) {
    if (fs.statSync(target).isDirectory() && !fs.existsSync(path.join(target, "index.html"))) {
      report(path.relative(ROOT, sourceFile) + ': directory has no index.html: "' + raw + '"');
    }
    return;
  }

  if (allowNextLesson) {
    const next = String(lessonNumbers.at(-1) + 1).padStart(3, "0");
    const permitted = path.join(LESSONS_DIR, "lesson-" + next + ".html");
    if (path.normalize(target) === path.normalize(permitted)) return;
  }

  report(path.relative(ROOT, sourceFile) + ': broken local reference "' + raw + '"');
}

const lessonFiles = fs.existsSync(LESSONS_DIR)
  ? fs.readdirSync(LESSONS_DIR).filter((name) => /^lesson-\d{3}\.html$/.test(name)).sort()
  : [];

if (!lessonFiles.length) report("No numbered lesson pages found in lessons/.");

lessonNumbers = lessonFiles.map((name) => Number(name.match(/^lesson-(\d{3})\.html$/)[1]));
const expectedNumbers = Array.from({ length: lessonNumbers.length }, (_, i) => i + 1);

if (!matchesExpected(lessonNumbers, expectedNumbers)) {
  report("Lesson numbering must be continuous from 001 with no gaps.");
}

const rootLessons = fs.readdirSync(ROOT).filter((name) => /^lesson-\d{3}\./.test(name));
if (rootLessons.length) report("Move numbered lesson files into lessons/: " + rootLessons.join(", "));

for (const required of ["index.html", "academy.js", "service-worker.js"]) {
  if (!fs.existsSync(path.join(ROOT, required))) report("Required file missing: " + required);
}

if (fs.existsSync(path.join(ROOT, "index.html"))) {
  const homepage = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const linked = extractNumbers(homepage, /lessons\/lesson-(\d{3})\.html/g);
  if (!matchesExpected(linked, expectedNumbers)) report("Homepage lesson links do not match the published lesson sequence.");
}

if (fs.existsSync(path.join(ROOT, "academy.js"))) {
  const academy = fs.readFileSync(path.join(ROOT, "academy.js"), "utf8");
  const tracked = extractNumbers(academy, /lessons\/lesson-(\d{3})\.html/g);
  if (!matchesExpected(tracked, expectedNumbers)) report("academy.js lesson tracking does not match the published lesson sequence.");
}

if (fs.existsSync(path.join(ROOT, "service-worker.js"))) {
  const worker = fs.readFileSync(path.join(ROOT, "service-worker.js"), "utf8");
  const cached = new Set([...worker.matchAll(/\.\/lessons\/(lesson-\d{3}\.(?:html|css|js))/g)].map((m) => m[1]));
  for (const asset of walk(LESSONS_DIR).filter((file) => /\.(?:html|css|js)$/.test(file))) {
    if (!cached.has(path.basename(asset))) report("Service worker is missing lessons/" + path.basename(asset));
  }
}

const htmlFiles = walk(ROOT).filter((file) => file.endsWith(".html"));
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8")
    .replace(/<!--([\s\S]*?)-->/g, "")
    .replace(/&lt;[^&]*?&gt;/gi, "")
    .replace(/<(pre|code|textarea)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<script\b([^>]*)>[\s\S]*?<\/script\s*>/gi, "<script$1>");
  const isLatest = path.dirname(file) === LESSONS_DIR && path.basename(file) === lessonFiles.at(-1);
  for (const match of html.matchAll(/\b(?:href|src|action)=["']([^"']+)["']/gi)) {
    checkReference(file, match[1], isLatest);
  }
}

const cssFiles = walk(ROOT).filter((file) => file.endsWith(".css"));
for (const file of cssFiles) {
  const css = fs.readFileSync(file, "utf8");
  for (const match of css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)) {
    checkReference(file, match[2]);
  }
}

const jsFiles = walk(ROOT).filter((file) => file.endsWith(".js"));
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) {
    report("JavaScript syntax error in " + path.relative(ROOT, file) + ":\n" +
      (result.stderr || result.stdout || "node --check failed").trim());
  }
}

if (errors.length) {
  console.error("\nValidation failed: " + errors.length + " issue(s).");
  process.exit(1);
}

console.log("Repository validation passed.");
console.log("Lessons: " + lessonFiles.length + ", numbered continuously from 001.");
console.log("Links: checked " + htmlFiles.length + " HTML files and " + cssFiles.length + " CSS files.");
console.log("JavaScript: syntax checked " + jsFiles.length + " files.");
console.log("Homepage, progress tracker and service-worker lesson assets are synchronized.");
