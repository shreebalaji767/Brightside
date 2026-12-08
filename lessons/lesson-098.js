(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const total = $("totalTests");
  const passed = $("passedTests");
  function calculate() {
    const t = Number(total.value);
    const p = Number(passed.value);
    const message = $("testCalcMessage");
    if (!Number.isInteger(t) || !Number.isInteger(p) || t < 1 || t > 1000000 || p < 0 || p > t) {
      $("passRate").textContent = "—";
      $("failedTests").textContent = "—";
      message.textContent = "Enter whole numbers: total must be at least 1 and passed must be between 0 and total.";
      return;
    }
    $("passRate").textContent = (p / t * 100).toFixed(2) + "%";
    $("failedTests").textContent = (t - p).toLocaleString();
    message.textContent = p === t
      ? "All supplied tests passed. This still does not prove all requirements are covered."
      : (t - p) + " test(s) failed. Investigate and resolve failures rather than hiding them.";
  }
  total.addEventListener("input", calculate);
  passed.addEventListener("input", calculate);
  $("resetTestCalc").addEventListener("click", () => {
    total.value = "500";
    passed.value = "485";
    calculate();
  });
  $("checkArchitecture").addEventListener("click", () => {
    const selected = document.querySelector('input[name="architectureChoice"]:checked');
    $("architectureFeedback").textContent = !selected
      ? "Choose an answer first."
      : selected.value === "b"
        ? "Correct. Injecting a repository lets tests provide a fake and production provide PostgreSQL."
        : "Not quite. Dependency injection separates the billing policy from its database implementation.";
  });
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
      (score >= 7 ? "Lesson 098 completed — excellent work!" : "Review the lesson and try again. You need at least 7 / 10.");
    if (score >= 7 && window.AcademyProgress) {
      window.AcademyProgress.markLesson("098", { score, total: questions.length });
    }
  });
  calculate();
})();