(() => {
"use strict";
const items = [...document.querySelectorAll("[data-project]")];
const key = "jsu_l061_project";
let saved = [];
try { saved = JSON.parse(localStorage.getItem(key) || "[]"); if (!Array.isArray(saved)) saved = []; } catch {}
items.forEach((item, i) => item.checked = saved[i] === true);
function paint() {
  const done = items.filter(item => item.checked).length;
  const count = document.getElementById("projectCount");
  const bar = document.getElementById("projectBar");
  if (count) count.textContent = done + " / " + items.length + " completed";
  if (bar) bar.style.width = (items.length ? done / items.length * 100 : 0) + "%";
  try { localStorage.setItem(key, JSON.stringify(items.map(item => item.checked))); } catch {}
}
items.forEach(item => item.addEventListener("change", paint));
document.getElementById("resetProject")?.addEventListener("click", () => {
  items.forEach(item => item.checked = false);
  paint();
});
paint();
const form = document.getElementById("examForm");
if (form) {
  const questions = [...form.querySelectorAll(".question")];
  const result = document.getElementById("examResult");
  const update = () => {
    const answered = questions.filter(q => q.querySelector("input:checked")).length;
    if (result && !form.dataset.submitted) result.textContent = answered + "/" + questions.length + " answered · Pass mark: 7/10";
  };
  form.addEventListener("change", update);
  form.addEventListener("submit", event => {
    event.preventDefault();
    let score = 0;
    questions.forEach(question => {
      const selected = question.querySelector("input:checked");
      question.classList.remove("correct", "incorrect");
      if (selected && selected.value === question.dataset.answer) {
        score++;
        question.classList.add("correct");
      } else {
        question.classList.add("incorrect");
      }
    });
    form.dataset.submitted = "true";
    if (result) result.textContent = score >= 7
      ? "Excellent — " + score + "/" + questions.length + ". Lesson 060 exam passed!"
      : "You scored " + score + "/" + questions.length + ". Review the lesson and try again. Pass mark: 7/10.";
    if (score >= 7 && window.AcademyProgress) window.AcademyProgress.markLesson(61, { score, total: questions.length });
  });
  document.getElementById("retryExam")?.addEventListener("click", () => {
    form.reset();
    form.dataset.submitted = "";
    questions.forEach(q => q.classList.remove("correct", "incorrect"));
    update();
  });
  update();
}

const calculator = () => {
  const jobs = Math.max(0, Number(document.getElementById("jobCount")?.value) || 0);
  const rate = Math.max(0, Number(document.getElementById("workerRate")?.value) || 0);
  const workers = Math.max(0, Number(document.getElementById("workerCount")?.value) || 0);
  const throughput = rate * workers;
  const duration = throughput > 0 ? jobs / throughput : Infinity;
  const throughputEl = document.getElementById("throughputResult");
  const durationEl = document.getElementById("durationResult");
  const balanceEl = document.getElementById("balanceResult");
  if (throughputEl) throughputEl.textContent = throughput.toLocaleString() + " jobs/s";
  if (durationEl) durationEl.textContent = Number.isFinite(duration)
    ? (duration < 60 ? duration.toFixed(1) + " seconds" :
      duration < 3600 ? (duration / 60).toFixed(1) + " minutes" :
      (duration / 3600).toFixed(2) + " hours")
    : "No processing capacity";
  const arrival = Number(document.getElementById("arrivalRate")?.value);
  if (balanceEl) balanceEl.textContent = Number.isFinite(arrival)
    ? (arrival - throughput >= 0 ? "+" : "") + (arrival - throughput).toFixed(1) + " jobs/s"
    : "—";
};
["jobCount", "workerRate", "workerCount"].forEach(id =>
  document.getElementById(id)?.addEventListener("input", calculator)
);
calculator();
})();