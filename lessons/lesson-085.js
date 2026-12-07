(() => {
"use strict";
const $ = id => document.getElementById(id);
const input = $("observations");
const fmt = value => Number.isFinite(value) ? value.toFixed(2) : "—";
function mean(values){return values.reduce((sum,value)=>sum+value,0)/values.length;}
function median(values){const s=[...values].sort((a,b)=>a-b),m=Math.floor(s.length/2);return s.length%2?s[m]:(s[m-1]+s[m])/2;}
function percentile(values,p){const s=[...values].sort((a,b)=>a-b),pos=p/100*(s.length-1),lo=Math.floor(pos),hi=Math.ceil(pos),w=pos-lo;return s[lo]*(1-w)+s[hi]*w;}
function calculate(){
 const raw=input.value.split(",").map(x=>x.trim()).filter(Boolean);
 const values=raw.map(Number);
 const valid=values.length>0&&values.every(Number.isFinite);
 if(!valid){$("statsError").textContent="Enter one or more finite numbers separated by commas.";return;}
 $("statsError").textContent="";
 const avg=mean(values),variance=mean(values.map(x=>(x-avg)**2));
 $("statMean").textContent=fmt(avg);
 $("statMedian").textContent=fmt(median(values));
 $("statVariance").textContent=fmt(variance);
 $("statStd").textContent=fmt(Math.sqrt(variance));
 $("statP90").textContent=fmt(percentile(values,90));
 $("statCount").textContent=values.length.toLocaleString();
}
input.addEventListener("input",calculate);
$("resetStats").addEventListener("click",()=>{input.value="10, 12, 15, 18, 20, 25, 30";calculate();});
calculate();
const form=$("examForm"),questions=[...form.querySelectorAll(".question")];
function progress(){const n=questions.filter(q=>q.querySelector("input:checked")).length;$("quizProgress").textContent=n+" / 10 answered";}
form.addEventListener("change",progress);
form.addEventListener("submit",event=>{event.preventDefault();let score=0,answered=0;questions.forEach(q=>{const selected=q.querySelector("input:checked");if(selected){answered++;if(selected.value===q.dataset.answer)score++;}});$("quizResult").textContent=answered<10?"Answer all 10 questions before checking.":"Score: "+score+" / 10 · "+(score>=8?"Excellent work!":score>=6?"Good progress — review missed concepts.":"Revisit the lesson and try again.");});
progress();
const checks=[...document.querySelectorAll("#projectTasks input")],key="jsu_lesson_085_tasks";
function update(){let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");}catch{}checks.forEach((item,i)=>item.checked=Boolean(saved[i]));const done=checks.filter(x=>x.checked).length;$("projectCount").textContent=done+" / "+checks.length+" completed";$("projectBar").style.width=(done/checks.length*100)+"%";}
checks.forEach(item=>item.addEventListener("change",()=>{try{localStorage.setItem(key,JSON.stringify(checks.map(x=>x.checked)));}catch{}update();}));
$("resetProject").addEventListener("click",()=>{checks.forEach(x=>x.checked=false);try{localStorage.removeItem(key);}catch{}update();});
update();
})();