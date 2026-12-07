(() => {
"use strict";
const checks=[...document.querySelectorAll("[data-project]")];
const key="jsu_l076_project";
let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(saved))saved=[];}catch{}
checks.forEach((el,i)=>el.checked=saved[i]===true);
function paint(){const n=checks.filter(x=>x.checked).length;const count=document.getElementById("projectCount");const bar=document.getElementById("projectBar");if(count)count.textContent=n+" / "+checks.length+" completed";if(bar)bar.style.width=(checks.length?n/checks.length*100:0)+"%";try{localStorage.setItem(key,JSON.stringify(checks.map(x=>x.checked)));}catch{}}
checks.forEach(x=>x.addEventListener("change",paint));paint();
document.getElementById("resetProject")?.addEventListener("click",()=>{checks.forEach(x=>x.checked=false);paint();});
function number(id,fallback){const value=Number(document.getElementById(id)?.value);return Number.isFinite(value)?value:fallback;}
function updateRetry(){const base=Math.max(100,number("retryBase",1000));const max=Math.max(1000,number("retryMax",30000));const attempt=Math.max(0,Math.min(6,Math.floor(number("retryAttempt",3))));const delay=Math.min(max,base*2**attempt);const out=document.getElementById("retryResult");const note=document.getElementById("retryExplanation");if(out)out.textContent=Math.round(delay).toLocaleString()+" ms";if(note)note.textContent="Jittered delay is approximately "+Math.round(delay*.5).toLocaleString()+"–"+Math.round(delay*1.5).toLocaleString()+" ms.";}
["retryBase","retryMax","retryAttempt"].forEach(id=>document.getElementById(id)?.addEventListener("input",updateRetry));updateRetry();
function updateQueue(){const q=Math.max(0,number("queueSize",120));const mu=Math.max(.1,number("queueRate",8));const lambda=Math.max(0,number("queueArrival",4));const time=q/mu;const out=document.getElementById("queueTime");const note=document.getElementById("queueStability");if(out)out.textContent=(Number.isFinite(time)?time.toFixed(1):"—")+" seconds";if(note)note.textContent=lambda<mu?"Queue is stable under these average rates.":lambda===mu?"Arrival rate equals capacity; there is no spare capacity.":"Queue grows by approximately "+(lambda-mu).toFixed(1)+" operations per second.";}
["queueSize","queueRate","queueArrival"].forEach(id=>document.getElementById(id)?.addEventListener("input",updateQueue));updateQueue();
const form=document.getElementById("examForm");const result=document.getElementById("examResult");const questions=[...document.querySelectorAll(".question")];
form?.addEventListener("change",()=>{const n=questions.filter(q=>q.querySelector("input:checked")).length;if(result)result.textContent=n+"/10 answered · Pass mark: 7/10";});
form?.addEventListener("submit",event=>{event.preventDefault();let score=0;let answered=0;questions.forEach(q=>{const selected=q.querySelector("input:checked");if(selected){answered++;if(selected.value===q.dataset.answer)score++;}});if(!result)return;if(answered<questions.length){result.textContent="Please answer all 10 questions.";return;}result.textContent=score+"/10 correct · "+(score>=7?"Passed — excellent work!":"Not passed yet — review and try again.");if(score>=7&&window.AcademyProgress)window.AcademyProgress.markLesson(76,{score,total:10});});
document.getElementById("retryExam")?.addEventListener("click",()=>{form?.reset();if(result)result.textContent="0/10 answered · Pass mark: 7/10";});
})();