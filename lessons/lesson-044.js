(() => {
"use strict";
const $ = id => document.getElementById(id);
let renders = 0;
function paintMemo() {
  $("memoCount").textContent = String(renders);
  $("memoObject").textContent = "obj-" + renders;
  $("memoStableObject").textContent = "memo-1";
  $("memoFunction").textContent = "fn-" + renders;
  $("memoStableFunction").textContent = "callback-1";
  $("memoExplanation").textContent = renders ? "Parent rendered " + renders + " time(s). New identities changed; stable memoized identities did not." : "No renders yet.";
}
$("memoRender")?.addEventListener("click", () => { renders++; paintMemo(); });
$("memoReset")?.addEventListener("click", () => { renders = 0; paintMemo(); });
const readInt = (id, fallback, min, max) => {
  const n = Number.parseInt($(id)?.value ?? "", 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};
function paintVirtual() {
  const total = readInt("virtualTotal",100000,1,10000000);
  const visible = readInt("virtualVisible",15,1,10000);
  const buffer = readInt("virtualBuffer",5,0,10000);
  const rendered = Math.min(total,visible+buffer*2);
  $("virtualRendered").textContent = rendered.toLocaleString();
  $("virtualAvoided").textContent = (total-rendered).toLocaleString();
  const percent = rendered/total*100;
  $("virtualPercent").textContent = percent.toFixed(percent<1?3:1)+"%";
  $("virtualNote").textContent = rendered.toLocaleString()+" of "+total.toLocaleString()+" rows are in the estimated virtual window.";
}
["virtualTotal","virtualVisible","virtualBuffer"].forEach(id => $(id)?.addEventListener("input",paintVirtual));
paintVirtual();
const exam=$("examForm");
if(exam){
 const questions=[...exam.querySelectorAll(".question")],result=$("examResult"),intro=document.querySelector(".exam-intro"),passMark=Math.ceil(questions.length*.75);
 const updateCount=()=>{const answered=questions.filter(q=>q.querySelector("input:checked")).length;if(intro)intro.textContent=answered+"/"+questions.length+" answered · Pass mark: "+passMark+"/"+questions.length;};
 exam.addEventListener("change",updateCount);
 exam.addEventListener("submit",event=>{event.preventDefault();let score=0,answered=0;questions.forEach(q=>{const selected=q.querySelector("input:checked");q.classList.remove("correct","incorrect");if(!selected)return;answered++;const correct=selected.value===q.dataset.answer;if(correct)score++;q.classList.add(correct?"correct":"incorrect");});result.textContent=answered+"/"+questions.length+" answered · Score: "+score+"/"+questions.length+(score>=passMark?" · Passed!":" · Pass mark: "+passMark+"/"+questions.length+". Review and retry.");});
 $("retryExam")?.addEventListener("click",()=>{exam.reset();questions.forEach(q=>q.classList.remove("correct","incorrect"));result.textContent="0/"+questions.length+" answered";updateCount();});
}
const checks=[...document.querySelectorAll("[data-homework]")],countLabel=$("homeworkCount"),bar=$("homeworkBar"),key="jsu_l044_homework";
let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(saved))saved=[];}catch{saved=[];}
function paintHomework(){const done=checks.filter(c=>c.checked).length;if(countLabel)countLabel.textContent=done+" / "+checks.length+" completed";if(bar)bar.style.width=(checks.length?done/checks.length*100:0)+"%";try{localStorage.setItem(key,JSON.stringify(checks.map(c=>c.checked)));}catch{}}
checks.forEach((check,index)=>{check.checked=Boolean(saved[index]);check.addEventListener("change",paintHomework);});paintHomework();
const year=$("year");if(year)year.textContent=new Date().getFullYear();
})();