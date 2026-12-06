(() => {
"use strict";
const $ = id => document.getElementById(id);
const requestsHour = $("requestsHour");
const peakMultiplier = $("peakMultiplier");
const serverCapacity = $("serverCapacity");
function calculateCapacity() {
  const hourly = Number(requestsHour.value);
  const multiplier = Number(peakMultiplier.value);
  const capacity = Number(serverCapacity.value);
  const outputs = [$("averageRps"), $("peakRps"), $("serverCount")];
  if (![hourly, multiplier, capacity].every(Number.isFinite) || hourly <= 0 || multiplier < 1 || capacity <= 0) {
    outputs.forEach(node => node.textContent = "—");
    return;
  }
  const average = hourly / 3600;
  const peak = average * multiplier;
  outputs[0].textContent = average.toFixed(1);
  outputs[1].textContent = peak.toFixed(1);
  outputs[2].textContent = String(Math.ceil(peak / capacity));
}
[requestsHour, peakMultiplier, serverCapacity].forEach(input => input.addEventListener("input", calculateCapacity));
calculateCapacity();
const items = [...document.querySelectorAll("[data-project]")];
const key = "jsu_l056_project";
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
$("resetProject")?.addEventListener("click", () => { items.forEach(item => item.checked = false); paintProject(); });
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
    if (passed && window.AcademyProgress) window.AcademyProgress.markLesson(56, { score, total: questions.length });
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