const byId = (id) => document.getElementById(id);
const input = byId("detectiveInput");
const mode = byId("conversionMode");
function updateDetective() {
  const raw = input.value;
  const selected = mode.value;
  let result;
  let type;
  let note = "Original form input is text.";
  if (selected === "number") {
    result = Number(raw);
    type = "number";
    note = Number.isNaN(result) ? "NaN: JavaScript could not convert this text into a valid number." : "Converted from text using Number().";
  } else if (selected === "boolean") {
    result = Boolean(raw);
    type = "boolean";
    note = raw.length === 0 ? "An empty string is falsy." : "A non-empty string is truthy, even if it says false or 0.";
  } else {
    result = String(raw);
    type = "string";
    note = "String() returns text. An empty input is an empty string.";
  }
  byId("detectiveResult").textContent = String(result);
  byId("detectiveType").textContent = type;
  byId("detectiveNote").textContent = note;
}
input.addEventListener("input", updateDetective);
mode.addEventListener("change", updateDetective);
document.querySelectorAll("[data-test]").forEach((button) => button.addEventListener("click", () => {
  input.value = button.dataset.test;
  updateDetective();
}));
updateDetective();

function updateBill() {
  const consultationText = byId("consultationFee").value;
  const medicineText = byId("medicineCharge").value;
  const consultation = Number(consultationText);
  const medicine = Number(medicineText);
  const invalid = consultationText.trim() === "" || medicineText.trim() === "" ||
    !Number.isFinite(consultation) || !Number.isFinite(medicine) ||
    consultation < 0 || medicine < 0;
  if (invalid) {
    byId("billTotal").textContent = "—";
    byId("billStatus").textContent = "Enter valid, non-negative amounts in both fields.";
    byId("billWarning").textContent = "The calculator cannot calculate until both amounts are valid.";
    return;
  }
  const total = consultation + medicine;
  byId("billTotal").textContent = "₹" + total.toLocaleString("en-IN", {minimumFractionDigits:2, maximumFractionDigits:2});
  byId("billStatus").textContent = "Both values were converted to numbers successfully.";
  byId("billWarning").textContent = "";
}
["consultationFee","medicineCharge"].forEach((id) => byId(id).addEventListener("input", updateBill));
byId("resetBill").addEventListener("click", () => {
  byId("consultationFee").value = "500";
  byId("medicineCharge").value = "250";
  updateBill();
});
updateBill();

const examForm = byId("examForm");
const examResult = byId("examResult");
examForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const questions = [...examForm.querySelectorAll(".question")];
  let score = 0;
  let unanswered = 0;
  questions.forEach((question) => {
    const selected = question.querySelector("input:checked");
    const correct = selected && selected.value === question.dataset.answer;
    question.classList.remove("correct", "incorrect");
    if (!selected) {
      unanswered++;
      question.classList.add("incorrect");
      question.querySelector(".explanation").textContent = "Not answered. " + question.dataset.explain;
      return;
    }
    question.classList.add(correct ? "correct" : "incorrect");
    question.querySelector(".explanation").textContent = (correct ? "Correct! " : "Not quite. ") + question.dataset.explain;
    if (correct) score++;
  });
  examResult.textContent = "Your score: " + score + "/10";
  const detail = document.createElement("small");
  detail.textContent = unanswered ? unanswered + " question(s) unanswered. Review the explanations and try again." : score === 10 ? "Perfect score. The potato is proud." : "Review the explanations, then try again.";
  examResult.appendChild(detail);
});
byId("retryExam").addEventListener("click", () => {
  examForm.reset();
  examForm.querySelectorAll(".question").forEach((question) => {
    question.classList.remove("correct", "incorrect");
    question.querySelector(".explanation").textContent = "";
  });
  examResult.textContent = "";
});
