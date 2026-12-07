(() => {
"use strict";
const $ = id => document.getElementById(id);
const numeric = (id, fallback, min, max) => {
  const value = Number($(id)?.value);
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
};
function calculateGrid() {
  const width = numeric("gridWidth", 1200, 1, 5000);
  const card = numeric("cardWidth", 250, 1, 1500);
  const gap = numeric("gridGap", 20, 0, 300);
  const columns = Math.max(1, Math.floor((width + gap) / (card + gap)));
  const used = columns * card + (columns - 1) * gap;
  $("gridColumns").textContent = columns;
  $("gridUsed").textContent = used.toLocaleString() + "px";
  $("gridRemaining").textContent = Math.max(0, width - used).toLocaleString() + "px";
  $("gridPreview").style.setProperty("--columns", columns);
  $("gridPreview").innerHTML = Array.from({length: Math.min(columns, 12)}, (_, i) => "<span>Card " + (i + 1) + "</span>").join("");
  $("gridExplanation").textContent = columns + " × " + card + " + " + (columns - 1) + " × " + gap + " = " + used.toLocaleString() + "px.";
}
["gridWidth", "cardWidth", "gridGap"].forEach(id => $(id)?.addEventListener("input", calculateGrid));
calculateGrid();
const checks = [...document.querySelectorAll("[data-project]")];
const key = "jsu_l080_project";
let saved = [];
try { saved = JSON.parse(localStorage.getItem(key) || "[]"); if (!Array.isArray(saved)) saved = []; } catch {}
checks.forEach((el, i) => el.checked = saved[i] === true);
function paintProject() {
  const done = checks.filter(el => el.checked).length;
  $("projectCount").textContent = done + " / " + checks.length + " completed";
  $("projectBar").style.width = (done / checks.length * 100) + "%";
  try { localStorage.setItem(key, JSON.stringify(checks.map(el => el.checked))); } catch {}
}
checks.forEach(el => el.addEventListener("change", paintProject));
$("resetProject")?.addEventListener("click", () => { checks.forEach(el => el.checked = false); paintProject(); });
paintProject();
const form = $("examForm");
const questions = [...document.querySelectorAll(".question")];
function updateQuizProgress() {
  const answered = questions.filter(q => q.querySelector("input:checked")).length;
  $("quizProgress").textContent = answered + " / " + questions.length + " answered";
}
form?.addEventListener("change", updateQuizProgress);
form?.addEventListener("submit", event => {
  event.preventDefault();
  const answered = questions.filter(q => q.querySelector("input:checked")).length;
  if (answered !== questions.length) {
    $("quizResult").textContent = "Please answer all 10 questions before submitting.";
    return;
  }
  const score = questions.reduce((sum, q) => sum + (q.querySelector("input:checked")?.value === q.dataset.answer ? 1 : 0), 0);
  $("quizResult").textContent = "Your score: " + score + " / " + questions.length + (score >= 7 ? " — Passed! Your lesson progress can now be recorded." : " — Review the lesson and try again.");
});
})();