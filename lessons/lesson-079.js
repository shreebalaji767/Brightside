(() => {
"use strict";
const $ = id => document.getElementById(id);
const number = (id, fallback, min = 0) => {
  const value = Number($(id)?.value);
  return Number.isFinite(value) ? Math.max(min, value) : fallback;
};
function calculateCache() {
  const total = number("cacheTotal", 10000, 0);
  const ratio = Math.min(100, number("cacheRatio", 80, 0)) / 100;
  $("cacheHits").textContent = Math.round(total * ratio).toLocaleString();
  $("serverHits").textContent = Math.round(total * (1 - ratio)).toLocaleString();
}
["cacheTotal", "cacheRatio"].forEach(id => $(id)?.addEventListener("input", calculateCache));
calculateCache();
const checks = [...document.querySelectorAll("[data-project]")];
const key = "jsu_l079_project";
let saved = [];
try { saved = JSON.parse(localStorage.getItem(key) || "[]"); if (!Array.isArray(saved)) saved = []; } catch {}
checks.forEach((el, i) => el.checked = saved[i] === true);
function paint() {
  const done = checks.filter(x => x.checked).length;
  $("projectCount").textContent = done + " / " + checks.length + " completed";
  $("projectBar").style.width = (done / checks.length * 100) + "%";
  try { localStorage.setItem(key, JSON.stringify(checks.map(x => x.checked))); } catch {}
}
checks.forEach(el => el.addEventListener("change", paint));
$("resetProject")?.addEventListener("click", () => { checks.forEach(el => el.checked = false); paint(); });
paint();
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
  const score = questions.reduce((total, q) => total + (q.querySelector("input:checked")?.value === q.dataset.answer ? 1 : 0), 0);
  $("quizResult").textContent = "Your score: " + score + " / " + questions.length + (score >= 7 ? " — Passed! Lesson completion can now be recorded." : " — Review the lesson and try again.");
});
})();