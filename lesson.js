const calcInputs = ["numA", "numB", "numC"].map((id) => document.getElementById(id));
const formula = document.getElementById("formula");
const calcResult = document.getElementById("calcResult");
function updateCalculator() {
  const values = calcInputs.map((input) => input.value === "" ? 0 : Number(input.value));
  const [a, b, c] = values;
  formula.textContent = a + " + " + b + " × " + c;
  const result = a + b * c;
  calcResult.textContent = Number.isFinite(result) ? String(result) : "Invalid result";
}
calcInputs.forEach((input) => input.addEventListener("input", updateCalculator));
document.getElementById("resetCalc").addEventListener("click", () => {
  [10, 5, 2].forEach((value, index) => { calcInputs[index].value = value; });
  updateCalculator();
});
const examForm = document.getElementById("examForm");
const retryButton = document.getElementById("retryExam");
const examResult = document.getElementById("examResult");
examForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const questions = [...examForm.querySelectorAll(".question")];
  let score = 0;
  let unanswered = 0;
  questions.forEach((question) => {
    const selected = question.querySelector("input:checked");
    question.classList.remove("correct", "incorrect");
    if (!selected) { unanswered += 1; return; }
    const correct = selected.value === question.dataset.answer;
    if (correct) score += 1;
    question.classList.add(correct ? "correct" : "incorrect");
  });
  if (unanswered) {
    examResult.textContent = "You still have " + unanswered + " unanswered question(s). Complete all questions and submit again.";
    return;
  }
  const message = score === 8 ? "POTATO PROFESSOR! 🥔" : score >= 6 ? "Excellent work!" : "Keep practising, future programmer!";
  examResult.innerHTML = "You scored " + score + "/8 — " + message + "<small>Green questions are correct. Review each explanation, then retry to improve your score.</small>";
  retryButton.hidden = false;
  examForm.querySelector(".primary").hidden = true;
  examForm.querySelectorAll("input").forEach((input) => { input.disabled = true; });
});
retryButton.addEventListener("click", () => {
  examForm.reset();
  examForm.querySelectorAll(".question").forEach((question) => question.classList.remove("correct", "incorrect"));
  examForm.querySelectorAll("input").forEach((input) => { input.disabled = false; });
  examForm.querySelector(".primary").hidden = false;
  retryButton.hidden = true;
  examResult.textContent = "";
});