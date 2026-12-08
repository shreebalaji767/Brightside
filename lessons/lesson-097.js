(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const algorithm = $("complexityType");
  const size = $("inputSize");
  function updateComplexity() {
    const n = Number(size.value);
    const message = $("complexityMessage");
    if (!Number.isSafeInteger(n) || n < 1 || n > 1000000) {
      message.textContent = "Enter a whole-number input size from 1 to 1,000,000.";
      return;
    }
    const type = algorithm.value;
    let estimate, label, explanation;
    if (type === "log") {
      estimate = Math.ceil(Math.log2(n));
      label = "O(log₂ n)";
      explanation = "Each step halves the remaining search interval.";
    } else if (type === "linear") {
      estimate = n;
      label = "O(n)";
      explanation = "A full scan may inspect every element.";
    } else if (type === "nlog") {
      estimate = Math.ceil(n * Math.log2(n));
      label = "O(n log₂ n)";
      explanation = "A divide-and-conquer sort performs work across logarithmic levels.";
    } else {
      estimate = n * n;
      label = "O(n²)";
      explanation = "A nested comparison may inspect every pair of positions.";
    }
    $("complexityResult").textContent = estimate.toLocaleString();
    $("complexityLabel").textContent = label;
    $("sizeResult").textContent = n.toLocaleString();
    message.textContent = explanation + " This is an abstract growth estimate, not a runtime measurement.";
  }
  algorithm.addEventListener("change", updateComplexity);
  size.addEventListener("input", updateComplexity);
  $("resetComplexity").addEventListener("click", () => {
    algorithm.value = "log";
    size.value = "10000";
    updateComplexity();
  });
  $("checkChallenge").addEventListener("click", () => {
    const selected = document.querySelector('input[name="technique"]:checked');
    $("challengeFeedback").textContent = !selected
      ? "Choose an answer first."
      : selected.value === "two"
        ? "Correct. Two pointers work in O(n) because the input is sorted."
        : "Not quite. Use two pointers: move inward based on whether the current sum is too small or too large.";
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
      result.textContent = answered + " / " + questions.length + " answered. Answer every question before submitting.";
      return;
    }
    result.textContent = "Your score: " + score + " / " + questions.length + ". " +
      (score >= 7 ? "Lesson 097 completed — well done!" : "Review the lesson and try again. You need at least 7 / 10.");
    if (score >= 7 && window.AcademyProgress) {
      window.AcademyProgress.markLesson("097", { score, total: questions.length });
    }
  });
  updateComplexity();
})();