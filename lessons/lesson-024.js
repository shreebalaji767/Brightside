(() => {
  "use strict";
  const exam = document.getElementById("examForm");
  if (!exam) return;

  const questions = [...exam.querySelectorAll(".question")];
  const result = document.getElementById("examResult");

  exam.addEventListener("submit", event => {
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

    const passed = score >= 6;
    result.textContent =
      answered + "/" + questions.length + " answered · Score: " +
      score + "/" + questions.length +
      (passed ? " · Passed! Lesson complete." : " · Pass mark is 6/8. Review and retry.");
  });

  const retry = document.getElementById("retryExam");
  if (retry) {
    retry.addEventListener("click", () => {
      exam.reset();
      questions.forEach(question => question.classList.remove("correct", "incorrect"));
      result.textContent = "0/" + questions.length + " answered";
    });
  }
})();