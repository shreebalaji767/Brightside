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
 $("statusVisual .donut")?.style.setProperty("background","conic-gradient(#16a34a 0 "+pct+"%,#d4a72c "+pct+"% "+(pct+pending)+"%,#dc2626 "+(pct+pending)+"% 100%)");
 const donut=document.querySelector(".donut");
 if(donut) donut.style.background='conic-gradient(#16a34a 0 '+pct+'%,#d4a72c '+pct+'% '+(pct+pending)+'%,#dc2626 '+(pct+pending)+'% 100%)';
 $("statusTotal").textContent=total;
 $("statusLegend").innerHTML='<span style="--swatch:#16a34a">Completed '+pct.toFixed(1)+'%</span><span style="--swatch:#d4a72c">Pending '+pending.toFixed(1)+'%</span><span style="--swatch:#dc2626">Cancelled '+cancel.toFixed(1)+'%</span>';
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
let step=0; const panels=[...document.querySelectorAll(".wizard-panel")];
const fields=[["demoName","demoDob"],["demoEmail","demoPhone","demoAddress"],["demoEmergencyName","demoEmergencyPhone"],[]];
function showStep(){
 panels.forEach((p,i)=>p.hidden=i!==step);
 $("wizardStepLabel").textContent="STEP "+(step+1)+" OF 4 · "+["PERSONAL","CONTACT","EMERGENCY","REVIEW"][step];
 $("wizardBar").style.width=((step+1)/4*100)+"%"; $("wizardBack").disabled=step===0;
 $("wizardNext").textContent=step===3?"Finish demo":"Next";
 if(step===3) { const summary=$("reviewSummary"); summary.replaceChildren(); ["demoName","demoDob","demoEmail","demoPhone","demoAddress","demoEmergencyName","demoEmergencyPhone"].forEach(id=>{const row=document.createElement("div");const label=document.createElement("b");label.textContent=id.replace("demo","").replace(/([A-Z])/g," $1")+": ";row.append(label,document.createTextNode($(id).value||"Not entered"));summary.append(row);}); }
}
function validStep(){
 const ids=fields[step];for(const id of ids){const el=$(id);if(!el.value.trim()){el.focus();$("wizardError").textContent="Complete "+id.replace("demo","").toLowerCase()+" before continuing.";return false;}}
 if(step===1&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("demoEmail").value)){ $("demoEmail").focus();$("wizardError").textContent="Enter a valid email address.";return false;}
 return true;
}
$("wizardNext").addEventListener("click",()=>{
 $("wizardError").textContent="";
 if(step<3){if(!validStep())return;step++;showStep();}
 else {$("wizardStatus").textContent="Demo completed";$("wizardError").textContent="Finished! No data was submitted or stored.";$("wizardNext").disabled=true;}
});
$("wizardBack").addEventListener("click",()=>{if(step>0){step--;showStep();$("wizardError").textContent="";}});
$("demoFile").addEventListener("change",()=>{
 const file=$("demoFile").files[0];if(!file){$("fileFeedback").textContent="No file selected.";return;}
 const ext=file.name.toLowerCase().split(".").pop(), allowed=["pdf","jpg","jpeg","png"];
 $("fileFeedback").textContent=file.size>5*1024*1024?"File exceeds 5 MB.":!allowed.includes(ext)?"Unsupported extension.":"Selected "+file.name+" · "+(file.size/1024).toFixed(1)+" KB. Local check only; not uploaded.";
});
showStep();
const form=$("examForm"), questions=[...form.querySelectorAll(".question")];
function progress(){const count=questions.filter(q=>q.querySelector("input:checked")).length;$("quizProgress").textContent=count+" / 10 answered";}
form.addEventListener("change",progress);
form.addEventListener("submit",event=>{
 event.preventDefault();let score=0,answered=0;
 questions.forEach(q=>{const selected=q.querySelector("input:checked");if(selected){answered++;if(selected.value===q.dataset.answer)score++;}});
 $("quizResult").textContent=answered<10?"Answer all 10 questions before checking.": "Score: "+score+" / 10 · "+(score>=8?"Excellent work!":score>=6?"Good progress — review the missed concepts.":"Revisit the lesson and try again.");
});progress();
})();