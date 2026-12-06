(() => {
"use strict";
const $ = id => document.getElementById(id);
const checks = [...document.querySelectorAll("[data-homework]")];
const count = $("homeworkCount"), bar = $("homeworkBar"), key = "jsu_l051_homework";
let saved = [];
try { saved = JSON.parse(localStorage.getItem(key) || "[]"); if (!Array.isArray(saved)) saved = []; } catch {}
checks.forEach((input, i) => { input.checked = saved[i] === true; });
function paint() {
  const done = checks.filter(x => x.checked).length;
  if (count) count.textContent = done + " / " + checks.length + " completed";
  if (bar) bar.style.width = (checks.length ? done / checks.length * 100 : 0) + "%";
  try { localStorage.setItem(key, JSON.stringify(checks.map(x => x.checked))); } catch {}
}
checks.forEach(x => x.addEventListener("change", paint));
$("resetHomework")?.addEventListener("click", () => { checks.forEach(x => x.checked = false); paint(); });
paint();
const form = $("examForm");
if (form) {
  const questions = [...form.querySelectorAll(".question")];
  const result = $("examResult"), intro = $("examIntro"), passMark = 5;
  const updateCount = () => {
    const answered = questions.filter(q => q.querySelector("input:checked")).length;
    if (intro) intro.textContent = answered + "/" + questions.length + " answered · Pass mark: " + passMark + "/" + questions.length;
  };
  form.addEventListener("change", updateCount);
  form.addEventListener("submit", event => {
    event.preventDefault();
    let score = 0;
    const answered = questions.filter(q => q.querySelector("input:checked")).length;
    questions.forEach(q => {
      const selected = q.querySelector("input:checked");
      q.classList.remove("correct", "incorrect");
      if (!selected) return;
      const correct = selected.value === q.dataset.answer;
      if (correct) score++;
      q.classList.add(correct ? "correct" : "incorrect");
    });
    result.textContent = answered + "/" + questions.length + " answered · Score: " + score + "/" + questions.length + (score >= passMark ? " · Passed!" : " · Pass mark: " + passMark + "/" + questions.length + ". Review and retry.");
    if (score >= passMark && window.AcademyProgress) window.AcademyProgress.markLesson(51, {score, total: questions.length});
  });
  $("retryExam")?.addEventListener("click", () => {
    form.reset();
    questions.forEach(q => q.classList.remove("correct", "incorrect"));
    result.textContent = "Your result will appear here.";
    updateCount();
  });
}
})();