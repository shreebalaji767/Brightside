(() => {
"use strict";
const $ = id => document.getElementById(id);
const steps = [
  ["Authenticate and authorize","Synthetic user has reports:read permission."],
  ["Retrieve synthetic appointment data","Retrieved 250 synthetic appointments."],
  ["Calculate deterministic statistics","Calculated 210 completed, 25 cancelled and 15 pending."],
  ["Validate totals and business rules","210 + 25 + 15 = 250. Totals are consistent."],
  ["Prepare report draft","Draft prepared. It is not published yet."],
  ["Obtain human approval","Review the draft, then approve or reset the workflow."],
  ["Publish approved report","The approved synthetic report is marked as published."]
];
let current = 0, approved = false;
function render(message) {
  $("agentStatus").textContent = current >= steps.length ? "COMPLETED · 7 / 7 steps" : (current === 5 ? "WAITING FOR APPROVAL · 5 / 7 steps" : "RUNNING · " + current + " / 7 steps");
  $("agentProgressText").textContent = Math.round(current / steps.length * 100) + "%";
  $("agentProgress").style.width = (current / steps.length * 100) + "%";
  [...$("agentSteps").children].forEach((li,i) => {
    li.classList.toggle("done", i < current);
    li.classList.toggle("active", i === current);
  });
  $("agentMessage").textContent = message;
  $("agentNext").disabled = current >= steps.length || current === 5;
  $("agentApprove").disabled = current !== 5 || approved;
}
$("agentNext").addEventListener("click", () => {
  if (current === 5) return;
  if (current === 6 && !approved) return;
  const message = steps[current][1];
  current++;
  render(message);
});
$("agentApprove").addEventListener("click", () => {
  if (current !== 5) return;
  approved = true;
  current++;
  render("Human approval recorded in this local simulation. The next step can publish the draft.");
});
$("agentReset").addEventListener("click", () => {
  current = 0; approved = false;
  render("Workflow reset. No real records or external services are used.");
});
const form = $("examForm"), questions = [...form.querySelectorAll(".question")];
function updateProgress() {
  const count = questions.filter(q => q.querySelector("input:checked")).length;
  $("quizProgress").textContent = count + " / 8 answered";
}
form.addEventListener("change", updateProgress);
form.addEventListener("submit", event => {
  event.preventDefault();
  let score = 0, answered = 0;
  questions.forEach(q => {
    const selected = q.querySelector("input:checked");
    if (selected) { answered++; if (selected.value === q.dataset.answer) score++; }
  });
  $("quizResult").textContent = answered < 8 ? "Answer all 8 questions before checking." : "Score: " + score + " / 8 · " + (score >= 7 ? "Excellent work!" : score >= 5 ? "Good progress — review missed concepts." : "Revisit the lesson and try again.");
});
updateProgress();
render("Ready to begin. No real records or external services are used.");
})();