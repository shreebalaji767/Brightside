(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const fields = ["arrivalRate","responseTime","availability","monthDays","initialUsers","growthRate","growthMonths"];
  function calculate() {
    const v = Object.fromEntries(fields.map(id => [id, Number($(id).value)]));
    const valid = fields.every(id => Number.isFinite(v[id]));
    const bounds = valid &&
      v.arrivalRate >= 0 && v.arrivalRate <= 1000000 &&
      v.responseTime >= 0 && v.responseTime <= 3600 &&
      v.availability >= 0 && v.availability <= 100 &&
      v.monthDays >= 1 && v.monthDays <= 366 &&
      Number.isInteger(v.monthDays) &&
      v.initialUsers >= 0 && v.initialUsers <= 1000000000 &&
      v.growthRate >= -100 && v.growthRate <= 1000 &&
      v.growthMonths >= 0 && v.growthMonths <= 120 &&
      Number.isInteger(v.growthMonths);
    if (!bounds) {
      ["concurrencyResult","downtimeResult","growthResult"].forEach(id => $(id).textContent = "—");
      $("calculatorMessage").textContent = "Enter valid values within the stated limits. Days and months must be whole numbers.";
      return;
    }
    const concurrency = v.arrivalRate * v.responseTime;
    const downtime = v.monthDays * 24 * 60 * (1 - v.availability / 100);
    const growth = v.initialUsers * Math.pow(1 + v.growthRate / 100, v.growthMonths);
    $("concurrencyResult").textContent = concurrency.toLocaleString(undefined,{maximumFractionDigits:2});
    $("downtimeResult").textContent = downtime.toLocaleString(undefined,{maximumFractionDigits:2}) + " min";
    $("growthResult").textContent = Number.isFinite(growth) ? Math.round(growth).toLocaleString() : "Too large";
    $("calculatorMessage").textContent = "Calculated from the supplied assumptions. These are simplified estimates, not service guarantees.";
  }
  fields.forEach(id => $(id).addEventListener("input", calculate));
  $("resetCalculators").addEventListener("click", () => {
    const defaults = {arrivalRate:100,responseTime:0.2,availability:99.9,monthDays:30,initialUsers:1000,growthRate:10,growthMonths:12};
    Object.entries(defaults).forEach(([id,value]) => $(id).value = value);
    calculate();
  });

  const taskKey = "jsu_lesson_100_tasks_v1";
  const taskInputs = [...$("assignmentTasks").querySelectorAll('input[type="checkbox"]')];
  try {
    const saved = JSON.parse(localStorage.getItem(taskKey) || "[]");
    if (Array.isArray(saved)) taskInputs.forEach((input,index) => input.checked = saved[index] === true);
  } catch {}
  function updateTasks() {
    const done = taskInputs.filter(input => input.checked).length;
    const percent = Math.round(done / taskInputs.length * 100);
    $("taskCount").textContent = done + " / " + taskInputs.length + " completed";
    $("taskPercent").textContent = percent + "%";
    $("taskProgress").style.width = percent + "%";
    $("assignmentMessage").textContent = percent === 100
      ? "All capstone checkpoints are marked complete. Keep the test results, deployment notes and recovery evidence with your project."
      : "Checklist progress is saved in this browser on this device.";
    try { localStorage.setItem(taskKey, JSON.stringify(taskInputs.map(input => input.checked))); } catch {}
  }
  taskInputs.forEach(input => input.addEventListener("change", updateTasks));

  $("examForm").addEventListener("submit", event => {
    event.preventDefault();
    const questions = [...$("examForm").querySelectorAll(".question")];
    let answered = 0, score = 0;
    questions.forEach(question => {
      const selected = question.querySelector("input:checked");
      if (selected) {
        answered++;
        if (selected.value === question.dataset.answer) score++;
      }
    });
    const result = $("examResult");
    if (answered !== questions.length) {
      result.textContent = "Answered: " + answered + " / " + questions.length + ". Answer every question before submitting.";
      return;
    }
    result.textContent = "Final score: " + score + " / " + questions.length + ". " +
      (score >= 6 ? "You passed the final engineering examination. Congratulations on completing Lesson 100!" : "Review the lesson and try again. The pass mark is 6 / 8.");
    if (score >= 6 && window.AcademyProgress) {
      window.AcademyProgress.markLesson("100", {score, total: questions.length});
    }
  });
  calculate();
  updateTasks();
})();