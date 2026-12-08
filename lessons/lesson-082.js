(() => {
"use strict";
const $ = id => document.getElementById(id);
const departments = [
  {name:"Cardiology",patients:120,revenue:132000,completed:102,cancelled:9},
  {name:"Neurology",patients:90,revenue:98000,completed:76,cancelled:7},
  {name:"Orthopedics",patients:75,revenue:84000,completed:63,cancelled:6},
  {name:"Pediatrics",patients:110,revenue:119000,completed:94,cancelled:8},
  {name:"Dermatology",patients:60,revenue:62000,completed:49,cancelled:5}
];
const months=[["Jan",120000],["Feb",135000],["Mar",128000],["Apr",160000],["May",175000],["Jun",190000]];
function dashboard(){
 const department=$("dashDepartment").value, recent=$("dashRange").value==="recent";
 const rows=departments.filter(x=>department==="all"||x.name===department);
 const factor=recent?0.5:1; const patients=Math.round(rows.reduce((s,x)=>s+x.patients,0)*factor), completed=Math.round(rows.reduce((s,x)=>s+x.completed,0)*factor), cancelled=Math.round(rows.reduce((s,x)=>s+x.cancelled,0)*factor);
 const total=completed+cancelled+Math.max(0,patients-completed-cancelled);
 const revenue=Math.round(rows.reduce((s,x)=>s+x.revenue,0)*factor);
 $("kpiPatients").textContent=patients.toLocaleString("en-IN");
 $("kpiRevenue").textContent="₹"+revenue.toLocaleString("en-IN");
 $("kpiCompleted").textContent=completed.toLocaleString("en-IN");
 $("kpiCancelled").textContent=cancelled.toLocaleString("en-IN");
 $("kpiRate").textContent=(total?completed/total*100:0).toFixed(1)+"%";
 $("kpiOccupancy").textContent=(department==="all"?"75%":"—");
 const max=Math.max(1,...rows.map(x=>x.patients));
 $("departmentBars").innerHTML=rows.map(x=>'<div class="bar-row"><span>'+x.name+'</span><div class="bar-track"><div class="bar-fill" style="width:'+(x.patients/max*100)+'%"></div></div><b>'+x.patients+'</b></div>').join("");
 const selected=recent?months.slice(-3):months, scale=Math.max(...selected.map(x=>x[1]));
 $("revenueBars").innerHTML=selected.map(x=>'<div class="revenue-column"><span>₹'+Math.round(x[1]/1000)+'k</span><i style="height:'+(x[1]/scale*72)+'%"></i><b>'+x[0]+'</b></div>').join("");
 const pct=total?completed/total*100:0, cancel=total?cancelled/total*100:0, pending=Math.max(0,100-pct-cancel);
 const donut=document.querySelector(".donut");
 if(donut) donut.style.background='conic-gradient(#243B53 0 '+pct+'%,#F7DF1E '+pct+'% '+(pct+pending)+'%,#526477 '+(pct+pending)+'% 100%)';
 $("statusTotal").textContent=total;
 $("statusLegend").innerHTML='<span style="--swatch:#243B53">Completed '+pct.toFixed(1)+'%</span><span style="--swatch:#F7DF1E">Pending '+pending.toFixed(1)+'%</span><span style="--swatch:#526477">Cancelled '+cancel.toFixed(1)+'%</span>';
 $("cancelShare").textContent=cancel.toFixed(1)+"%";
 $("dashboardNote").textContent="Showing "+(department==="all"?"all departments":department)+" and "+(recent?"the latest three sample months":"all six sample months")+". Sample figures are illustrative.";
}
$("dashDepartment").addEventListener("change",dashboard); $("dashRange").addEventListener("change",dashboard); dashboard();
function parseStats(){
 const raw=$("statsInput").value.trim();
 const values=raw.split(",").map(x=>x.trim()).filter(Boolean).map(Number);
 if(!values.length||values.some(x=>!Number.isFinite(x))){
  ["statMean","statMedian","statStd","statP90"].forEach(id=>$(id).textContent="—");
  $("statsMessage").textContent="Enter one or more valid finite numbers separated by commas.";return;
 }
 const avg=values.reduce((s,x)=>s+x,0)/values.length;
 const sorted=[...values].sort((a,b)=>a-b), mid=Math.floor(sorted.length/2);
 const med=sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2;
 const variance=values.reduce((s,x)=>s+(x-avg)**2,0)/values.length;
 const p90=sorted[Math.max(0,Math.ceil(.9*sorted.length)-1)];
 $("statMean").textContent=avg.toFixed(2); $("statMedian").textContent=med.toFixed(2);
 $("statStd").textContent=Math.sqrt(variance).toFixed(2); $("statP90").textContent=p90.toFixed(2);
 $("statsMessage").textContent=values.length+" observations · population standard deviation · nearest-rank P90.";
}
$("statsInput").addEventListener("input",parseStats);
$("resetStats").addEventListener("click",()=>{$("statsInput").value="10, 15, 20, 25, 30, 40, 60";parseStats();});parseStats();
const checks=[...document.querySelectorAll("[data-project]")], storageKey="jsu_l082_project";
function updateChecks(){
 let saved=[];try{saved=JSON.parse(localStorage.getItem(storageKey)||"[]");}catch{}
 checks.forEach((item,i)=>item.checked=Boolean(saved[i]));
 const done=checks.filter(x=>x.checked).length;
 $("projectCount").textContent=done+" / "+checks.length+" completed";
 $("projectBar").style.width=(done/checks.length*100)+"%";
}
checks.forEach(item=>item.addEventListener("change",()=>{
 try{localStorage.setItem(storageKey,JSON.stringify(checks.map(x=>x.checked)));}catch{} updateChecks();
}));
$("resetProject").addEventListener("click",()=>{checks.forEach(x=>x.checked=false);try{localStorage.removeItem(storageKey);}catch{}updateChecks();});updateChecks();
const form=$("examForm"), questions=[...form.querySelectorAll(".question")];
function progress(){const count=questions.filter(q=>q.querySelector("input:checked")).length;$("quizProgress").textContent=count+" / 10 answered";}
form.addEventListener("change",progress);
form.addEventListener("submit",event=>{
 event.preventDefault();let score=0,answered=0;
 questions.forEach(q=>{const selected=q.querySelector("input:checked");if(selected){answered++;if(selected.value===q.dataset.answer)score++;}});
 $("quizResult").textContent=answered<10?"Answer all 10 questions before checking.": "Score: "+score+" / 10 · "+(score>=8?"Excellent work!":score>=6?"Good progress — review the missed concepts.":"Revisit the lesson and try again.");
});progress();
})();