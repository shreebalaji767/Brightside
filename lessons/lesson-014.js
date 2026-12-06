(() => {
const $ = id => document.getElementById(id);
const form = $("patientForm");
function validatePatient(nameText, ageText, amountText) {
  const name = nameText.trim();
  if (name === "") return "Patient name is required.";
  if (ageText.trim() === "") return "Age is required.";
  if (amountText.trim() === "") return "Bill amount is required.";
  const age = Number(ageText), amount = Number(amountText);
  if (!Number.isFinite(age) || !Number.isInteger(age)) return "Age must be a valid whole number.";
  if (age < 0 || age > 120) return "Age must be between 0 and 120.";
  if (!Number.isFinite(amount) || amount < 0) return "Enter a valid non-negative bill amount.";
  return `Patient: ${name}\nAge: ${age}\nBill amount: ₹${amount.toFixed(2)}`;
}
form.addEventListener("submit", event => {
  event.preventDefault();
  $("validationResult").textContent = validatePatient($("patientName").value, $("patientAge").value, $("patientAmount").value);
});
const input = $("conversionInput");
function updateConversion() {
  const value = input.value;
  const number = Number(value);
  $("numberOutput").textContent = Number.isNaN(number) ? "NaN" : String(number);
  $("numberType").textContent = typeof number;
  $("stringOutput").textContent = JSON.stringify(String(value));
  $("stringType").textContent = typeof String(value);
  $("booleanOutput").textContent = String(Boolean(value));
  $("booleanType").textContent = typeof Boolean(value);
  $("conversionNote").textContent = value.trim() === ""
    ? 'Empty text: Number(value) becomes 0, while Boolean(value) becomes false. Check blank input before numeric conversion.'
    : `The original input is a string. Number(value) is ${Number.isNaN(number) ? "NaN" : number}; Boolean(value) is ${Boolean(value)}.`;
}
input.addEventListener("input", updateConversion);
$("resetConversion").addEventListener("click", () => { input.value = "25"; updateConversion(); });
const explanations = [
  "Number() converts the numeric string to the number 25.",
  "An empty or whitespace-only string converts to zero with Number().",
  "Strict equality avoids the type coercion performed by loose equality.",
  "Arrays are objects, and ordinary objects are truthy even when empty.",
  "A non-empty string is truthy even when its characters spell the word false.",
  "The subtraction operator converts the numeric string to a number before arithmetic.",
  "The plus operator concatenates when a string operand is involved.",
  "Nullish coalescing uses its fallback only for null or undefined.",
  "typeof null returns object for historical compatibility; null is not actually an object.",
  "Infinity is not finite. Number.isFinite() also rejects NaN.",
  "An array's truthiness does not reveal whether it contains items; inspect .length.",
  "Optional chaining safely stops a property or method access when the value before ?. is nullish."
];
const exam = $("examForm");
exam.addEventListener("submit", event => {
  event.preventDefault();
  const questions = [...exam.querySelectorAll(".question")];
  let score = 0, answered = 0;
  questions.forEach((q, i) => {
    const selected = q.querySelector("input:checked");
    const correct = !!selected && selected.value === q.dataset.answer;
    if (selected) answered++;
    if (correct) score++;
    q.classList.toggle("correct", correct);
    q.classList.toggle("incorrect", !!selected && !correct);
    let note = q.querySelector(".explanation");
    if (!note) { note = document.createElement("p"); note.className = "explanation"; q.appendChild(note); }
    note.textContent = explanations[i];
    note.hidden = !selected;
  });
  const percent = Math.round(score / questions.length * 100);
  $("examResult").textContent = answered < questions.length
    ? `Answered ${answered}/${questions.length} · Current score ${score}/${questions.length} (${percent}%). Answer all questions and submit again.`
    : `Score: ${score}/${questions.length} (${percent}%). ${score >= 9 ? "Excellent — lesson passed!" : "Keep practising. You need 9/12 to pass."}`;
});
$("retryExam").addEventListener("click", () => {
  exam.reset();
  exam.querySelectorAll(".question").forEach(q => { q.classList.remove("correct", "incorrect"); q.querySelector(".explanation")?.remove(); });
  $("examResult").textContent = "0/12 answered";
});
updateConversion();
})();