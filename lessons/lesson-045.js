(() => {
"use strict";
const $ = id => document.getElementById(id);
const form = $("examForm");
if (form) {
  const questions = [...form.querySelectorAll(".question")];
  const result = $("examResult");
  const intro = document.querySelector(".exam-intro");
  const passMark = Math.ceil(questions.length * 0.75);
  const updateCount = () => {
    const answered = questions.filter(q => q.querySelector("input:checked")).length;
    if (intro) intro.textContent = answered + "/" + questions.length + " answered · Pass mark: " + passMark + "/" + questions.length;
  };
  form.addEventListener("change", updateCount);
  form.addEventListener("submit", event => {
    event.preventDefault();
    let score = 0;
    let answered = 0;
    questions.forEach(question => {
      const selected = question.querySelector("input:checked");
      question.classList.remove("correct", "incorrect");
      if (!selected) return;
      answered++;
      const correct = selected.value === question.dataset.answer;
      if (correct) score++;
      question.classList.add(correct ? "correct" : "incorrect");
    });
    result.textContent = answered + "/" + questions.length + " answered · Score: " + score + "/" + questions.length + (score >= passMark ? " · Passed!" : " · Pass mark: " + passMark + "/" + questions.length + ". Review and retry.");
  });
  $("retryExam")?.addEventListener("click", () => {
    form.reset();
    questions.forEach(question => question.classList.remove("correct", "incorrect"));
    result.textContent = "0/" + questions.length + " answered";
    updateCount();
  });
}
const checks = [...document.querySelectorAll("[data-homework]")];
const countLabel = $("homeworkCount");
const bar = $("homeworkBar");
const key = "jsu_l045_homework";
let saved = [];
try {
  saved = JSON.parse(localStorage.getItem(key) || "[]");
  if (!Array.isArray(saved)) saved = [];
} catch { saved = []; }
function paintHomework() {
  const done = checks.filter(check => check.checked).length;
  if (countLabel) countLabel.textContent = done + " / " + checks.length + " completed";
  if (bar) bar.style.width = (checks.length ? done / checks.length * 100 : 0) + "%";
  try { localStorage.setItem(key, JSON.stringify(checks.map(check => check.checked))); } catch {}
}
checks.forEach((check, index) => {
  check.checked = Boolean(saved[index]);
  check.addEventListener("change", paintHomework);
});
paintHomework();
const year = $("year");
if (year) year.textContent = new Date().getFullYear();
})();