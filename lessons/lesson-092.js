(() => {
"use strict";
const $ = id => document.getElementById(id);
const users = $("users"), team = $("team"), independent = $("independent"), ops = $("ops");
function updateArchitecture() {
  const n = Number(users.value);
  $("usersValue").textContent = n.toLocaleString("en-IN");
  let choice = "Modular monolith";
  let reason = "Clear modules in one deployment keep operations and transactions simpler.";
  if (independent.checked && team.value === "multiple" && ops.value === "strong") {
    choice = "Consider selective microservices";
    reason = "Independent teams, independent scaling needs and strong operations may justify extracting only the modules with measurable benefits.";
  } else if (team.value === "multiple" && ops.value === "strong") {
    choice = "Modular monolith with service boundaries";
    reason = "Keep a cohesive core while defining clear contracts; extract a service only when ownership or scaling pressure is demonstrated.";
  } else if (n > 100000 && ops.value === "strong") {
    choice = "Modular monolith; evaluate hot spots";
    reason = "High user counts require load testing and capacity planning, not automatic microservices. Split only proven bottlenecks.";
  } else if (ops.value === "limited") {
    choice = "Modular monolith";
    reason = "A small operations capability benefits from one deployment, shared observability and simpler transactions.";
  }
  $("architectureChoice").textContent = choice;
  $("architectureReason").textContent = reason;
}
[users,team,independent,ops].forEach(el => el.addEventListener("input", updateArchitecture));
[team,ops].forEach(el => el.addEventListener("change", updateArchitecture));
updateArchitecture();
const form = $("examForm"), questions = [...form.querySelectorAll(".question")];
function updateProgress() {
  const answered = questions.filter(q => q.querySelector("input:checked")).length;
  $("quizProgress").textContent = answered + " / 8 answered";
}
questions.forEach(q => q.addEventListener("change", updateProgress));
form.addEventListener("submit", event => {
  event.preventDefault();
  let score = 0;
  questions.forEach(q => { if (q.querySelector("input:checked")?.value === q.dataset.answer) score++; });
  const passed = score >= 6;
  $("quizResult").textContent = "Score: " + score + "/8 · " + (passed ? "Passed — lesson progress can now be marked complete." : "Review the explanations and try again. You need 6/8.");
  if (passed && window.AcademyProgress) window.AcademyProgress.markLesson("092", {score,total:8});
});
})();