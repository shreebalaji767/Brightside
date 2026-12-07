(() => {
"use strict";
const $ = id => document.getElementById(id);
const ids = ["ax","ay","bx","by"];
const readVector = prefix => [Number($(prefix+"x").value), Number($(prefix+"y").value)];
const magnitude = vector => Math.hypot(...vector);
function updateCalculator() {
  const values = ids.map(id => Number($(id).value));
  if (values.some(value => !Number.isFinite(value))) {
    $("calculatorMessage").textContent = "Enter finite numeric coordinates.";
    return;
  }
  const a = readVector("a"), b = readVector("b");
  const dot = a[0]*b[0] + a[1]*b[1];
  const magA = magnitude(a), magB = magnitude(b);
  const denominator = magA * magB;
  const similarity = denominator === 0 ? null : dot / denominator;
  $("dotResult").textContent = dot.toFixed(4);
  $("magA").textContent = magA.toFixed(4);
  $("magB").textContent = magB.toFixed(4);
  $("cosineResult").textContent = similarity === null ? "undefined" : similarity.toFixed(4);
  $("cosineInterpretation").textContent = similarity === null
    ? "Cosine similarity is undefined for a zero vector."
    : similarity > 0.8 ? "Strong directional similarity"
    : similarity > 0.3 ? "Moderate directional similarity"
    : similarity >= -0.3 ? "Weak or perpendicular directional similarity"
    : "Opposite directional tendency";
  $("calculatorMessage").textContent = "";
}
ids.forEach(id => $(id).addEventListener("input", updateCalculator));
$("resetCalculator").addEventListener("click", () => {
  ["1","0","0.8","0.6"].forEach((value,index) => $(ids[index]).value = value);
  updateCalculator();
  $("calculatorMessage").textContent = "Calculator reset.";
});
const form = $("examForm");
const questions = [...form.querySelectorAll(".question")];
function updateQuizProgress() {
  const answered = questions.filter(q => q.querySelector("input:checked")).length;
  $("quizProgress").textContent = answered + " / 8 answered";
}
form.addEventListener("change", updateQuizProgress);
form.addEventListener("submit", event => {
  event.preventDefault();
  let score = 0, answered = 0;
  questions.forEach(question => {
    const selected = question.querySelector("input:checked");
    if (selected) {
      answered++;
      if (selected.value === question.dataset.answer) score++;
    }
  });
  $("quizResult").textContent = answered < questions.length
    ? "Answer all 8 questions before checking."
    : "Score: " + score + " / 8 · " +
      (score >= 7 ? "Excellent work!" : score >= 5 ? "Good progress — review missed concepts." : "Revisit the lesson and try again.");
});
updateCalculator();
updateQuizProgress();
})();