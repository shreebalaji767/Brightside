(() => {
"use strict";
const items=[...document.querySelectorAll("[data-project]")];
const key="jsu_l063_project";
let saved=[];
try{saved=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(saved))saved=[];}catch{}
items.forEach((item,i)=>item.checked=saved[i]===true);
function paint(){
 const done=items.filter(item=>item.checked).length;
 const count=document.getElementById("projectCount");
 const bar=document.getElementById("projectBar");
 if(count)count.textContent=done+" / "+items.length+" completed";
 if(bar)bar.style.width=(items.length?done/items.length*100:0)+"%";
 try{localStorage.setItem(key,JSON.stringify(items.map(item=>item.checked)));}catch{}
}
items.forEach(item=>item.addEventListener("change",paint));
document.getElementById("resetProject")?.addEventListener("click",()=>{items.forEach(item=>item.checked=false);paint();});
paint();
const total=document.getElementById("totalRequests"),pct=document.getElementById("canaryPercent"),errors=document.getElementById("canaryErrors");
function calculate(){
 const n=Math.max(0,Number(total?.value)||0),p=Math.min(100,Math.max(0,Number(pct?.value)||0)),e=Math.max(0,Number(errors?.value)||0);
 const canary=Math.floor(n*p/100),rate=canary?e/canary*100:0;
 const count=document.getElementById("canaryCount"),rateEl=document.getElementById("canaryRate"),old=document.getElementById("canaryOld");
 if(count)count.textContent=canary.toLocaleString();
 if(rateEl)rateEl.textContent=canary?(e>canary?"Error count exceeds canary requests":"Observed error rate: "+rate.toFixed(2)+"%"):"Observed error rate: not available (zero canary requests)";
 if(old)old.textContent="Remaining traffic: "+(n-canary).toLocaleString()+" requests. "+(e>canary?"Reduce the error count or increase the canary sample.":"Use baseline metrics and release guardrails before deciding to progress.");
}
[total,pct,errors].forEach(el=>el?.addEventListener("input",calculate));calculate();
const form=document.getElementById("examForm");
if(form){
 const questions=[...form.querySelectorAll(".question")],result=document.getElementById("examResult");
 const update=()=>{const answered=questions.filter(q=>q.querySelector("input:checked")).length;if(result&&!form.dataset.submitted)result.textContent=answered+"/"+questions.length+" answered · Pass mark: 7/10";};
 form.addEventListener("change",update);
 form.addEventListener("submit",event=>{
  event.preventDefault();let score=0;
  questions.forEach(q=>{const selected=q.querySelector("input:checked");q.classList.remove("correct","incorrect");if(selected&&selected.value===q.dataset.answer){score++;q.classList.add("correct");}else q.classList.add("incorrect");});
  form.dataset.submitted="true";
  if(result)result.textContent=score>=7?"Excellent — "+score+"/10. Lesson 063 exam passed!":"You scored "+score+"/10. Review the highlighted answers and try again.";
  if(score>=7&&window.AcademyProgress)window.AcademyProgress.markLesson(63,{score,total:questions.length});
 });
 document.getElementById("retryExam")?.addEventListener("click",()=>{form.reset();delete form.dataset.submitted;questions.forEach(q=>q.classList.remove("correct","incorrect"));update();});
}
})();