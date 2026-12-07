(() => {
"use strict";
const $ = id => document.getElementById(id);
const sliders = ["patientAvailability","appointmentAvailability","billingAvailability"].map($);
function updateReliability() {
  const values = sliders.map(input => Number(input.value) / 100);
  sliders.forEach(input => { $(input.id + "Value").textContent = Number(input.value).toFixed(2) + "%"; });
  const combined = values.reduce((a,b) => a*b,1);
  const downtime = (1-combined)*30*24*60;
  $("combinedAvailability").textContent = (combined*100).toFixed(4) + "%";
  $("combinedDowntime").textContent = downtime.toFixed(1) + " minutes";
}
sliders.forEach(input => input.addEventListener("input", updateReliability));
updateReliability();
const checklist = [...document.querySelectorAll(".checklist input[type=checkbox]")];
function updateChecklist() {
  const count = checklist.filter(item => item.checked).length;
  $("securityProgress").textContent = count + " / " + checklist.length + " complete";
  $("securityProgressBar").style.width = (count/checklist.length*100) + "%";
}
checklist.forEach(item => item.addEventListener("change", updateChecklist));
$("resetChecklist")?.addEventListener("click", () => { checklist.forEach(item => item.checked = false); updateChecklist(); });
const quiz = $("lessonQuiz");
quiz?.addEventListener("change", () => {
  const answered = [...quiz.querySelectorAll(".question")].filter(q => q.querySelector("input:checked")).length;
  $("quizProgress").textContent = answered + " / 8 answered";
});
quiz?.addEventListener("submit", event => {
  event.preventDefault();
  const questions = [...quiz.querySelectorAll(".question")];
  const answered = questions.filter(q => q.querySelector("input:checked")).length;
  if (answered !== questions.length) {
    $("quizResult").textContent = "Please answer all 8 questions before submitting.";
    return;
  }
  const score = questions.filter(q => q.querySelector("input:checked")?.value === q.dataset.answer).length;
  $("quizResult").textContent = "Your score: " + score + " / 8 (" + Math.round(score/8*100) + "%). " + (score >= 6 ? "Strong work — review any missed concepts." : "Review the lesson and try again.");
  if (score >= 6 && window.AcademyProgress) window.AcademyProgress.markLesson(93, {score, total:8});
});
})();