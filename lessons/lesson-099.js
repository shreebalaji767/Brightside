(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const number = id => Number($(id).value);
  const fields = ["arrivalRate","responseTime","workingHours","slotMinutes","dailyDemand","leadTime","safetyStock"];
  function calculate() {
    const values = Object.fromEntries(fields.map(id => [id, number(id)]));
    const valid = fields.every(id => Number.isFinite(values[id]) && values[id] >= 0);
    const slotValid = values.slotMinutes >= 1;
    if (!valid || !slotValid) {
      $("calculatorMessage").textContent = "Enter valid non-negative values. Appointment duration must be at least one minute.";
      ["concurrencyResult","capacityResult","reorderResult"].forEach(id => $(id).textContent = "—");
      return;
    }
    $("concurrencyResult").textContent = (values.arrivalRate * values.responseTime).toFixed(2);
    $("capacityResult").textContent = Math.floor(values.workingHours * 60 / values.slotMinutes).toLocaleString();
    $("reorderResult").textContent = (values.dailyDemand * values.leadTime + values.safetyStock).toLocaleString() + " units";
    $("calculatorMessage").textContent = "Calculated from the supplied assumptions. These are planning estimates, not operational guarantees.";
  }
  fields.forEach(id => $(id).addEventListener("input", calculate));
  $("resetCalculators").addEventListener("click", () => {
    const defaults = {arrivalRate:20,responseTime:0.5,workingHours:6,slotMinutes:15,dailyDemand:12,leadTime:5,safetyStock:20};
    Object.entries(defaults).forEach(([id,value]) => $(id).value = value);
    calculate();
  });

  const taskKey = "jsu_lesson_099_tasks_v1";
  const taskInputs = [...$("assignmentTasks").querySelectorAll('input[type="checkbox"]')];
  try {
    const saved = JSON.parse(localStorage.getItem(taskKey) || "[]");
    if (Array.isArray(saved)) taskInputs.forEach((input,index) => input.checked = saved[index] === true);
  } catch {}
  function updateTasks() {
    const done = taskInputs.filter(input => input.checked).length;
    const percent = Math.round(done / taskInputs.length * 100);
    $("taskCount").textContent = done + " / " + taskInputs.length + " tasks complete";
    $("taskPercent").textContent = percent + "%";
    $("taskProgress").style.width = percent + "%";
    $("assignmentMessage").textContent = percent === 100
      ? "All assignment checkpoints are marked complete. Review the implementation and evidence before calling it production-ready."
      : "Progress is saved in this browser on this device.";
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
    result.textContent = "Your score: " + score + " / " + questions.length + ". " +
      (score >= 7 ? "Lesson 099 completed — excellent work! The final capstone is next." : "Review the lesson and try again. You need at least 7 / 10.");
    if (score >= 7 && window.AcademyProgress) {
      window.AcademyProgress.markLesson("099", {score, total: questions.length});
    }
  });
  calculate();
  updateTasks();
})();