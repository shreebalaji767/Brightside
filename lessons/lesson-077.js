(() => {
"use strict";
const checks=[...document.querySelectorAll("[data-project]")];
const key="jsu_l077_project";
let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(saved))saved=[];}catch{}
checks.forEach((el,i)=>el.checked=saved[i]===true);
function paint(){const n=checks.filter(x=>x.checked).length;const count=document.getElementById("projectCount");const bar=document.getElementById("projectBar");if(count)count.textContent=n+" / "+checks.length+" completed";if(bar)bar.style.width=(checks.length?n/checks.length*100:0)+"%";try{localStorage.setItem(key,JSON.stringify(checks.map(x=>x.checked)));}catch{}}
checks.forEach(x=>x.addEventListener("change",paint));paint();
document.getElementById("resetProject")?.addEventListener("click",()=>{checks.forEach(x=>x.checked=false);paint();});
const num=id=>{const n=Number(document.getElementById(id)?.value);return Number.isFinite(n)?n:0;};
function update(){const original=num("originalMs"),optimized=num("optimizedMs");const improvement=original>0?((original-optimized)/original*100):0;const a=document.getElementById("improvementResult");if(a)a.textContent=improvement.toFixed(1)+"%";
const total=Math.max(0,num("totalRows")),visible=Math.max(0,num("visibleRows"));const v=document.getElementById("virtualResult");if(v)v.textContent=total>0?((Math.max(0,total-Math.min(total,visible))/total)*100).toFixed(2)+"%":"0%";
const p=Math.min(100,Math.max(0,num("parallelPercent")))/100,n=Math.max(1,num("workerCount"));const speed=1/((1-p)+(p/n));const out=document.getElementById("amdahlResult");if(out)out.textContent=speed.toFixed(2)+"×";}
["originalMs","optimizedMs","totalRows","visibleRows","parallelPercent","workerCount"].forEach(id=>document.getElementById(id)?.addEventListener("input",update));update();
const form=document.getElementById("examForm"),result=document.getElementById("examResult"),questions=[...document.querySelectorAll(".question")];
form?.addEventListener("change",()=>{const n=questions.filter(q=>q.querySelector("input:checked")).length;if(result)result.textContent=n+"/10 answered · Pass mark: 7/10";});
form?.addEventListener("submit",event=>{event.preventDefault();let score=0,answered=0;questions.forEach(q=>{const selected=q.querySelector("input:checked");if(selected){answered++;if(selected.value===q.dataset.answer)score++;}});if(!result)return;if(answered!==questions.length){result.textContent="Please answer all 10 questions.";return;}result.textContent=score+"/10 correct · "+(score>=7?"Passed — excellent work!":"Not passed yet — review and try again.");if(score>=7&&window.AcademyProgress)window.AcademyProgress.markLesson(77,{score,total:10});});
document.getElementById("retryExam")?.addEventListener("click",()=>{form?.reset();if(result)result.textContent="0/10 answered · Pass mark: 7/10";});
})();