(() => {
"use strict";
const $ = id => document.getElementById(id);
const number = (id, fallback, min = 0) => {
  const value = Number($(id)?.value);
  return Number.isFinite(value) ? Math.max(min, value) : fallback;
};
function calculate() {
  const teams = Math.min(1000, number("teamCount", 10, 1));
  $("teamLinks").textContent = (teams * (teams - 1) / 2).toLocaleString();
  const modules = Math.max(2, number("moduleCount", 8, 2));
  const edges = number("edgeCount", 20, 0);
  $("densityResult").textContent = (edges / (modules * (modules - 1)) * 100).toFixed(1) + "%";
  const count = Math.min(100, number("remoteCount", 4, 1));
  const failure = Math.min(100, number("remoteFailure", 2, 0)) / 100;
  const all = Math.pow(1 - failure, count);
  $("availabilityResult").textContent = (all * 100).toFixed(2) + "%";
  $("unavailableResult").textContent = ((1 - all) * 100).toFixed(2) + "%";
}
["teamCount","moduleCount","edgeCount","remoteCount","remoteFailure"].forEach(id => $(id)?.addEventListener("input", calculate));
calculate();
const checks = [...document.querySelectorAll("[data-project]")];
const key = "jsu_l078_project";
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
  $("quizResult").textContent = "Your score: " + score + " / " + questions.length + (score >= 7 ? " — Passed! Lesson completion can now be recorded." : " — Review the explanations and try again.");
});
})();