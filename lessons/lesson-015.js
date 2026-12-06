(() => {
  const $ = id => document.getElementById(id);
  function calculate(firstNumber, secondNumber, operator) {
    if (!Number.isFinite(firstNumber)) throw new TypeError("First value must be a valid number.");
    if (!Number.isFinite(secondNumber)) throw new TypeError("Second value must be a valid number.");
    switch (operator) {
      case "+": return firstNumber + secondNumber;
      case "-": return firstNumber - secondNumber;
      case "*": return firstNumber * secondNumber;
      case "/":
        if (secondNumber === 0) throw new RangeError("Cannot divide by zero.");
        return firstNumber / secondNumber;
      default: throw new Error("Unknown mathematical operator.");
    }
  }
  $("runCalculator").addEventListener("click", () => {
    const output = $("calcResult");
    output.className = "output";
    try {
      const firstText = $("calcFirst").value;
      const secondText = $("calcSecond").value;
      if (firstText.trim() === "") throw new Error("Enter the first number.");
      if (secondText.trim() === "") throw new Error("Enter the second number.");
      const result = calculate(Number(firstText), Number(secondText), $("calcOperator").value);
      output.textContent = "Result: " + result;
      output.classList.add("success");
    } catch (error) {
      output.textContent = error.name + ": " + error.message;
      output.classList.add("error");
    }
  });
  const form = $("examForm");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const questions = [...form.querySelectorAll(".question")];
    let score = 0, answered = 0;
    questions.forEach(question => {
      const selected = question.querySelector("input:checked");
      question.classList.remove("correct", "incorrect");
      if (selected) {
        answered++;
        const correct = selected.value === question.dataset.answer;
        if (correct) score++;
        question.classList.add(correct ? "correct" : "incorrect");
      }
    });
    $("examResult").textContent = answered + "/" + questions.length + " answered · Score: " + score + "/" + questions.length + (score / questions.length >= .7 ? " · Passed! Lesson complete." : " · Review the explanations and try again.");
  });
  $("retryExam").addEventListener("click", () => {
    form.reset();
    form.querySelectorAll(".question").forEach(q => q.classList.remove("correct", "incorrect"));
    $("examResult").textContent = "0/8 answered";
  });
})();