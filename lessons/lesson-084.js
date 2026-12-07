(() => {
"use strict";
const $ = id => document.getElementById(id);
const connections=$("connections"), rate=$("rate"), payload=$("payload");
const number=(el,min,max)=>Math.max(min,Math.min(max,Number(el.value)||0));
function calculate(){
 const c=number(connections,1,1000000), r=number(rate,0,100000), s=number(payload,1,10000000);
 const messages=c*r, bytes=messages*s;
 $("messagesPerSecond").textContent=Math.round(messages).toLocaleString();
 $("bandwidth").textContent=(bytes*8/1000000).toFixed(2)+" Mbps";
 $("megabytes").textContent=(bytes/1000000).toFixed(2)+" MB/s";
 $("perMinute").textContent=(bytes*60/1000000).toFixed(2)+" MB";
}
[connections,rate,payload].forEach(el=>el.addEventListener("input",calculate));
$("resetCalculator").addEventListener("click",()=>{connections.value=2000;rate.value=3;payload.value=500;calculate();});
calculate();
const checks=[...document.querySelectorAll("#projectTasks input")],key="jsu_lesson_084_tasks";
function update(){
 let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");}catch{}
 checks.forEach((item,i)=>item.checked=Boolean(saved[i]));
 const done=checks.filter(x=>x.checked).length;
 $("projectCount").textContent=done+" / "+checks.length+" completed";
 $("projectBar").style.width=(done/checks.length*100)+"%";
}
checks.forEach(item=>item.addEventListener("change",()=>{try{localStorage.setItem(key,JSON.stringify(checks.map(x=>x.checked)));}catch{}update();}));
$("resetProject").addEventListener("click",()=>{checks.forEach(x=>x.checked=false);try{localStorage.removeItem(key);}catch{}update();});
update();
const form=$("examForm"),questions=[...form.querySelectorAll(".question")];
function progress(){const count=questions.filter(q=>q.querySelector("input:checked")).length;$("quizProgress").textContent=count+" / 10 answered";}
form.addEventListener("change",progress);
form.addEventListener("submit",event=>{
 event.preventDefault();let score=0,answered=0;
 questions.forEach(q=>{const selected=q.querySelector("input:checked");if(selected){answered++;if(selected.value===q.dataset.answer)score++;}});
 $("quizResult").textContent=answered<10?"Answer all 10 questions before checking.":"Score: "+score+" / 10 · "+(score>=8?"Excellent work!":score>=6?"Good progress — review the missed concepts.":"Revisit the lesson and try again.");
});
progress();
})();