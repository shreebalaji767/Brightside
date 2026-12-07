(() => {
"use strict";
const $ = id => document.getElementById(id);
const ids = ["arrivalRate","workerRate","workerCount","backlog"];
const fields = ids.map($);
const fmt = value => Number.isFinite(value) ? value.toLocaleString("en-US",{maximumFractionDigits:2}) : "—";
function calculate() {
  const [arrival,perWorker,workers,backlog] = fields.map(input => Number(input.value));
  const valid = arrival > 0 && perWorker > 0 && Number.isInteger(workers) && workers > 0 &&
    backlog >= 0 && [arrival,perWorker,workers,backlog].every(Number.isFinite);
  $("capacityError").textContent = valid ? "" : "Enter positive arrival and worker rates, a positive whole worker count, and a non-negative backlog.";
  if (!valid) return;
  const capacity = perWorker * workers;
  const net = arrival - capacity;
  const utilization = arrival / capacity * 100;
  $("totalCapacity").textContent = fmt(capacity) + " /s";
  $("utilization").textContent = fmt(utilization) + "%";
  $("backlogChange").textContent = (net > 0 ? "+" : "") + fmt(net) + " /s";
  $("backlogStatus").textContent = net > 0 ? "Growing" : net < 0 ? "Draining" : "Not changing";
  $("drainTime").textContent = net < 0 ? fmt(backlog / -net) + " sec" : net === 0 ? (backlog === 0 ? "0 sec" : "Cannot drain") : "Cannot drain";
  $("headroom").textContent = fmt(capacity - arrival) + " /s";
}
fields.forEach(input => input.addEventListener("input",calculate));
$("resetCalculator").addEventListener("click",() => {
  ["10000","2000","8","600000"].forEach((value,i) => fields[i].value=value);
  calculate();
});
calculate();
const form=$("examForm"),questions=[...form.querySelectorAll(".question")];
function updateQuizProgress(){
  const count=questions.filter(q=>q.querySelector("input:checked")).length;
  $("quizProgress").textContent=count+" / 10 answered";
}
form.addEventListener("change",updateQuizProgress);
form.addEventListener("submit",event=>{
  event.preventDefault();
  let score=0,answered=0;
  questions.forEach(q=>{
    const selected=q.querySelector("input:checked");
    if(selected){answered++;if(selected.value===q.dataset.answer)score++;}
  });
  $("quizResult").textContent=answered<10
    ?"Answer all 10 questions before checking."
    :"Score: "+score+" / 10 · "+(score>=8?"Excellent work!":score>=6?"Good progress — review missed concepts.":"Revisit the lesson and try again.");
});
updateQuizProgress();
const checks=[...document.querySelectorAll("#projectTasks input")];
const storageKey="jsu_lesson_087_tasks";
function readTasks(){
  try {
    const value=JSON.parse(localStorage.getItem(storageKey)||"[]");
    return Array.isArray(value)?value:[];
  } catch { return []; }
}
function renderTasks(){
  const saved=readTasks();
  checks.forEach((input,index)=>input.checked=Boolean(saved[index]));
  const done=checks.filter(input=>input.checked).length;
  $("projectCount").textContent=done+" / "+checks.length+" completed";
  $("projectBar").style.width=(done/checks.length*100)+"%";
}
checks.forEach(input=>input.addEventListener("change",()=>{
  try { localStorage.setItem(storageKey,JSON.stringify(checks.map(item=>item.checked))); } catch {}
  renderTasks();
}));
$("resetProject").addEventListener("click",()=>{
  checks.forEach(input=>input.checked=false);
  try { localStorage.removeItem(storageKey); } catch {}
  renderTasks();
});
renderTasks();
})();