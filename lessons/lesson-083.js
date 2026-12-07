(() => {
"use strict";
const $ = id => document.getElementById(id);
const total = $("totalRequests"), ratio = $("hitRatio"), components = $("componentRequests");
function calculate(){
 const n=Math.max(1,Math.min(10000000,Number(total.value)||1));
 const r=Math.max(0,Math.min(100,Number(ratio.value)||0));
 const c=Math.max(1,Math.min(100000,Number(components.value)||1));
 $("cacheHits").textContent=Math.round(n*r/100).toLocaleString();
 $("cacheMisses").textContent=(n-Math.round(n*r/100)).toLocaleString();
 $("requestReduction").textContent=((c-1)/c*100).toFixed(1)+"%";
 $("dedupedRequests").textContent="1";
}
[total,ratio,components].forEach(el=>el.addEventListener("input",calculate));calculate();
const checks=[...document.querySelectorAll("#projectTasks input")], key="jsu_lesson_083_tasks";
function update(){
 let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");}catch{}
 checks.forEach((item,i)=>item.checked=Boolean(saved[i]));
 const done=checks.filter(x=>x.checked).length;
 $("projectCount").textContent=done+" / "+checks.length+" completed";
 $("projectBar").style.width=(done/checks.length*100)+"%";
}
checks.forEach(item=>item.addEventListener("change",()=>{
 try{localStorage.setItem(key,JSON.stringify(checks.map(x=>x.checked)));}catch{}update();
}));
$("resetProject").addEventListener("click",()=>{
 checks.forEach(x=>x.checked=false);try{localStorage.removeItem(key);}catch{}update();
});update();
const form=$("examForm"),questions=[...form.querySelectorAll(".question")];
function progress(){const count=questions.filter(q=>q.querySelector("input:checked")).length;$("quizProgress").textContent=count+" / 10 answered";}
form.addEventListener("change",progress);
form.addEventListener("submit",event=>{
 event.preventDefault();let score=0,answered=0;
 questions.forEach(q=>{const selected=q.querySelector("input:checked");if(selected){answered++;if(selected.value===q.dataset.answer)score++;}});
 $("quizResult").textContent=answered<10?"Answer all 10 questions before checking.":"Score: "+score+" / 10 · "+(score>=8?"Excellent work!":score>=6?"Good progress — review the missed concepts.":"Revisit the lesson and try again.");
});progress();
})();