(() => {
"use strict";
const items = [...document.querySelectorAll("[data-project]")];
const key = "jsu_l062_project";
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
      } else question.classList.add("incorrect");
    });
    form.dataset.submitted = "true";
    if (result) result.textContent = score >= 7
      ? "Excellent — " + score + "/" + questions.length + ". Lesson 062 exam passed!"
      : "You scored " + score + "/" + questions.length + ". Review the lesson and try again. Pass mark: 7/10.";
    if (score >= 7 && window.AcademyProgress) window.AcademyProgress.markLesson(62, { score, total: questions.length });
  });
  document.getElementById("retryExam")?.addEventListener("click", () => {
    form.reset();
    form.dataset.submitted = "";
    questions.forEach(q => q.classList.remove("correct", "incorrect"));
    update();
  });
  update();
}
const calculate = () => {
  const requests = Math.max(0, Number(document.getElementById("requestRate")?.value) || 0);
  const perReplica = Math.max(1, Number(document.getElementById("replicaRate")?.value) || 1);
  const spare = Math.max(0, Number(document.getElementById("spareCapacity")?.value) || 0);
  const target = requests * (1 + spare / 100);
  const replicas = Math.ceil(target / perReplica);
  const result = document.getElementById("replicaResult");
  const capacity = document.getElementById("capacityResult");
  if (result) result.textContent = replicas + (replicas === 1 ? " replica" : " replicas");
  if (capacity) capacity.textContent = "Target capacity: " + target.toLocaleString(undefined, { maximumFractionDigits: 1 }) + " requests/second";
};
["requestRate", "replicaRate", "spareCapacity"].forEach(id => document.getElementById(id)?.addEventListener("input", calculate));
calculate();
})();