(() => {
"use strict";
const $ = id => document.getElementById(id);
const fields = ["recordCount","recordSize","throughput","compression"].map($);
const fmt = value => Number.isFinite(value) ? value.toLocaleString("en-US",{maximumFractionDigits:2}) : "—";
function calculate() {
  const [records,size,rate,ratio] = fields.map(input => Number(input.value));
  const valid = records > 0 && size > 0 && rate > 0 && ratio >= 1 &&
    [records,size,rate,ratio].every(Number.isFinite);
  $("calcError").textContent = valid ? "" : "Enter positive records, size and throughput; compression ratio must be at least 1.";
  if (!valid) return;
  const rawKB = records * size;
  $("rawStorage").textContent = fmt(rawKB / 1e6) + " GB";
  $("compressedStorage").textContent = fmt(rawKB / ratio / 1e6) + " GB";
  $("processingTime").textContent = fmt(records / rate) + " sec";
}
fields.forEach(input => input.addEventListener("input",calculate));
$("resetCalculator").addEventListener("click",()=> {
  ["5000000","1.2","100000","4"].forEach((value,i)=>fields[i].value=value);
  calculate();
});
calculate();
const form=$("examForm"),questions=[...form.querySelectorAll(".question")];
function progress(){const n=questions.filter(q=>q.querySelector("input:checked")).length;$("quizProgress").textContent=n+" / 10 answered";}
form.addEventListener("change",progress);
form.addEventListener("submit",event=>{
  event.preventDefault();let score=0,answered=0;
  questions.forEach(q=>{const selected=q.querySelector("input:checked");if(selected){answered++;if(selected.value===q.dataset.answer)score++;}});
  $("quizResult").textContent=answered<10?"Answer all 10 questions before checking.":"Score: "+score+" / 10 · "+(score>=8?"Excellent work!":score>=6?"Good progress — review missed concepts.":"Revisit the lesson and try again.");
});
progress();
const checks=[...document.querySelectorAll("#projectTasks input")],key="jsu_lesson_086_tasks";
function update(){
  let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");}catch{}
  checks.forEach((item,i)=>item.checked=Boolean(saved[i]));
  const done=checks.filter(x=>x.checked).length;
  $("projectCount").textContent=done+" / "+checks.length+" completed";
  $("projectBar").style.width=(done/checks.length*100)+"%";
}
checks.forEach(item=>item.addEventListener("change",()=>{
  try{localStorage.setItem(key,JSON.stringify(checks.map(x=>x.checked)));}catch{}
  update();
}));
$("resetProject").addEventListener("click",()=>{
  checks.forEach(x=>x.checked=false);
  try{localStorage.removeItem(key);}catch{}
  update();
});
update();
})();