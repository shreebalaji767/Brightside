(() => {
"use strict";
const $ = id => document.getElementById(id);
const taskCount = $("taskCount");
const taskRate = $("taskRate");
const workerCount = $("workerCount");
const estimate = $("workerEstimate");
function calculate() {
  const tasks = Number(taskCount.value);
  const rate = Number(taskRate.value);
  const workers = Number(workerCount.value);
  if (!Number.isFinite(tasks) || !Number.isFinite(rate) || !Number.isFinite(workers) ||
      tasks < 1 || rate <= 0 || workers < 1) {
    estimate.textContent = "Enter positive task, rate and worker values.";
    return;
  }
  estimate.textContent = "Estimated processing time: " +
    (tasks / (rate * workers)).toFixed(2) + " minutes";
}
[taskCount, taskRate, workerCount].forEach(input => input.addEventListener("input", calculate));
calculate();
const items = [...document.querySelectorAll("[data-project]")];
const key = "jsu_l055_project";
let saved = [];
try { saved = JSON.parse(localStorage.getItem(key) || "[]"); if (!Array.isArray(saved)) saved = []; } catch {}
items.forEach((item, index) => item.checked = saved[index] === true);
function paintProject() {
  const done = items.filter(item => item.checked).length;
  $("projectCount").textContent = done + " / " + items.length + " completed";
  $("projectBar").style.width = (items.length ? done / items.length * 100 : 0) + "%";
  try { localStorage.setItem(key, JSON.stringify(items.map(item => item.checked))); } catch {}
}
items.forEach(item => item.addEventListener("change", paintProject));
$("resetProject")?.addEventListener("click", () => {
  items.forEach(item => item.checked = false);
  paintProject();
});
paintProject();
const form = $("examForm");
if (form) {
  const questions = [...form.querySelectorAll(".question")];
  const pass = 6;
  function update() {
    const answered = questions.filter(q => q.querySelector("input:checked")).length;
    $("examIntro").textContent = answered + "/" + questions.length + " answered · Pass mark: " + pass + "/" + questions.length;
  }
  form.addEventListener("change", update);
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
    const passed = score >= pass;
    $("examResult").textContent = answered + "/" + questions.length + " answered · Score: " + score + "/" + questions.length +
      (passed ? " · Passed!" : " · Pass mark: " + pass + "/" + questions.length + ". Review and retry.");
    if (passed && window.AcademyProgress) window.AcademyProgress.markLesson(55, { score, total: questions.length });
  });
  $("retryExam")?.addEventListener("click", () => {
    form.reset();
    questions.forEach(q => q.classList.remove("correct", "incorrect"));
    $("examResult").textContent = "Your result will appear here.";
    update();
  });
  update();
}
})();