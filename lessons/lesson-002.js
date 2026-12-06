const byId = (id) => document.getElementById(id);
const labIds = ["patientNameInput","patientAgeInput","consultationInput","medicineInput","paidInput"];
const money = (amount) => "₹" + amount.toLocaleString("en-IN",{maximumFractionDigits:2});
function updatePatientLab() {
  const name = byId("patientNameInput").value.trim() || "Not entered";
  const ageText = byId("patientAgeInput").value;
  const consultation = Number(byId("consultationInput").value);
  const medicine = Number(byId("medicineInput").value);
  const paid = Number(byId("paidInput").value);
  const values = [consultation,medicine,paid];
  const invalid = values.some((value) => !Number.isFinite(value) || value < 0) || (ageText !== "" && (!Number.isFinite(Number(ageText)) || Number(ageText) < 0 || Number(ageText) > 130));
  byId("previewName").textContent = name;
  byId("previewAge").textContent = ageText === "" ? "Not entered" : ageText + " years";
  if (invalid) {
    ["previewBill","previewPaid","previewBalance"].forEach((id) => byId(id).textContent = "—");
    byId("paymentStatus").textContent = "CHECK ENTERED VALUES";
    byId("labWarning").textContent = "Enter non-negative fees and payment. Age must be between 0 and 130.";
    return;
  }
  const total = consultation + medicine;
  const balance = total - paid;
  byId("previewBill").textContent = money(total);
  byId("previewPaid").textContent = money(paid);
  byId("previewBalance").textContent = money(Math.abs(balance)) + (balance < 0 ? " credit" : "");
  byId("paymentStatus").textContent = balance > 0 ? "PAYMENT PENDING" : balance === 0 ? "PAID IN FULL" : "EXTRA PAYMENT / CREDIT";
  byId("paymentStatus").classList.toggle("paid", balance <= 0);
  byId("labWarning").textContent = "";
}
labIds.forEach((id) => byId(id).addEventListener("input", updatePatientLab));
byId("resetPatient").addEventListener("click", () => {
  ["Rahul","25","500","300","200"].forEach((value,index) => { byId(labIds[index]).value = value; });
  updatePatientLab();
});
const examForm = byId("examForm");
const retry = byId("retryExam");
const result = byId("examResult");
examForm.addEventListener("submit",(event) => {
  event.preventDefault();
  const questions = [...examForm.querySelectorAll(".question")];
  let score = 0;
  let unanswered = 0;
  questions.forEach((question) => {
    const selected = question.querySelector("input:checked");
    question.classList.remove("correct","incorrect");
    if (!selected) { unanswered++; return; }
    const correct = selected.value === question.dataset.answer;
    if (correct) score++;
    question.classList.add(correct ? "correct" : "incorrect");
  });
  if (unanswered) {
    result.textContent = "You still have " + unanswered + " unanswered question(s). Complete all questions and submit again.";
    return;
  }
  const message = score === 10 ? "POTATO PROFESSOR! 🥔" : score >= 8 ? "Excellent work!" : score >= 6 ? "Good effort — review the explanations." : "Keep practising, future programmer!";
  result.textContent = "You scored " + score + "/10 — " + message;
  const detail = document.createElement("small");
  detail.textContent = "Green questions are correct. Red questions need another look. Review the explanations, then retry.";
  result.appendChild(detail);
  retry.hidden = false;
  examForm.querySelector(".primary").hidden = true;
  examForm.querySelectorAll("input").forEach((input) => input.disabled = true);
});
retry.addEventListener("click",() => {
  examForm.reset();
  examForm.querySelectorAll(".question").forEach((question) => question.classList.remove("correct","incorrect"));
  examForm.querySelectorAll("input").forEach((input) => input.disabled = false);
  examForm.querySelector(".primary").hidden = false;
  retry.hidden = true;
  result.textContent = "";
});