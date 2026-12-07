(() => {
"use strict";
const $ = id => document.getElementById(id);
const num = (id, min) => { const value = Number($(id)?.value); return Number.isFinite(value) && value > min ? value : null; };
function calculate() {
  const size=num("fileSize",0), speed=num("uploadSpeed",0), chunk=num("chunkSize",0), parallel=num("parallelUploads",0);
  if (![size,speed,chunk,parallel].every(Boolean)) { $("calcExplanation").textContent="Enter positive values in all four fields."; return; }
  const seconds=size*8/speed, chunks=Math.ceil(size/chunk), batches=Math.ceil(chunks/parallel);
  $("uploadSeconds").textContent=seconds.toFixed(1)+" s";
  $("chunkCount").textContent=chunks.toLocaleString();
  $("batchCount").textContent=batches.toLocaleString();
  $("uploadMinutes").textContent=(seconds/60).toFixed(2)+" min";
  $("calcExplanation").textContent=size+" MB × 8 ÷ "+speed+" Mbps = "+seconds.toFixed(1)+" seconds; ceil("+chunks+" ÷ "+parallel+") = "+batches+" scheduling batches.";
}
["fileSize","uploadSpeed","chunkSize","parallelUploads"].forEach(id=>$(id)?.addEventListener("input",calculate)); calculate();
const checks=[...document.querySelectorAll("[data-project]")], key="jsu_l081_project";
let saved=[]; try { saved=JSON.parse(localStorage.getItem(key)||"[]"); if(!Array.isArray(saved)) saved=[]; } catch {}
checks.forEach((el,i)=>el.checked=saved[i]===true);
function paintProject(){const done=checks.filter(el=>el.checked).length;$("projectCount").textContent=done+" / "+checks.length+" completed";$("projectBar").style.width=(done/checks.length*100)+"%";try{localStorage.setItem(key,JSON.stringify(checks.map(el=>el.checked)));}catch{}}
checks.forEach(el=>el.addEventListener("change",paintProject));
$("resetProject")?.addEventListener("click",()=>{checks.forEach(el=>el.checked=false);paintProject();});paintProject();
const questions=[...document.querySelectorAll(".question")], form=$("examForm");
function quizProgress(){const count=questions.filter(q=>q.querySelector("input:checked")).length;$("quizProgress").textContent=count+" / "+questions.length+" answered";}
form?.addEventListener("change",quizProgress);
form?.addEventListener("submit",event=>{event.preventDefault();const answered=questions.filter(q=>q.querySelector("input:checked")).length;if(answered!==questions.length){$("quizResult").textContent="Please answer all 10 questions before submitting.";return;}const score=questions.reduce((sum,q)=>sum+(q.querySelector("input:checked")?.value===q.dataset.answer?1:0),0);$("quizResult").textContent="Your score: "+score+" / "+questions.length+(score>=7?" — Passed!":" — Review the lesson and try again.");});quizProgress();
const panels=[...document.querySelectorAll(".wizard-panel")], steps=["PERSONAL","CONTACT","EMERGENCY","REVIEW"];let step=0;
const value=id=>$(id).value.trim();
function renderWizard(){panels.forEach((panel,i)=>panel.hidden=i!==step);$("wizardStepLabel").textContent="STEP "+(step+1)+" OF "+panels.length+" · "+steps[step];$("wizardBar").style.width=((step+1)/panels.length*100)+"%";$("wizardBack").disabled=step===0;$("wizardNext").textContent=step===panels.length-1?"Finish demo":"Next";if(step===3){const fields=[["Name","demoName"],["Date of birth","demoDob"],["Email","demoEmail"],["Phone","demoPhone"],["Address","demoAddress"],["Emergency contact","demoEmergencyName"],["Emergency phone","demoEmergencyPhone"]];$("reviewSummary").innerHTML=fields.map(([label,id])=>"<div><b>"+label+":</b> "+escapeText(value(id)||"Not provided")+"</div>").join("");}}
function escapeText(s){return s.replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function validateStep(){let message="";if(step===0){if(value("demoName").length<2)message="Enter a fictional name with at least 2 characters.";else if(!value("demoDob"))message="Enter a date of birth.";}if(step===1){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("demoEmail")))message="Enter a valid email address.";else if(!/^\+?[0-9]{10,15}$/.test(value("demoPhone").replace(/[\s()-]/g,"")))message="Enter a phone number with 10–15 digits.";else if(!value("demoAddress"))message="Enter a sample address.";}if(step===2){if(value("demoEmergencyName").length<2)message="Enter an emergency contact name.";else if(!/^\+?[0-9]{10,15}$/.test(value("demoEmergencyPhone").replace(/[\s()-]/g,"")))message="Enter a valid emergency contact phone.";}$("wizardError").textContent=message;return !message;}
$("wizardBack")?.addEventListener("click",()=>{if(step>0){step--; $("wizardError").textContent="";renderWizard();}});
$("wizardNext")?.addEventListener("click",()=>{if(!validateStep())return;if(step<3){step++;renderWizard();}else{$("wizardStatus").textContent="Demo completed";$("wizardError").textContent="Demo complete. No information was sent or stored."; $("wizardNext").disabled=true;}});
$("demoFile")?.addEventListener("change",()=>{const file=$("demoFile").files?.[0];if(!file){$("fileFeedback").textContent="No file selected.";return;}const allowed=["application/pdf","image/jpeg","image/png"];const ext=file.name.toLowerCase().split(".").pop();const validExt=["pdf","jpg","jpeg","png"].includes(ext);if(file.size>5*1024*1024){$("fileFeedback").textContent="Rejected locally: file exceeds 5 MB.";return;}if(!validExt||!allowed.includes(file.type)){ $("fileFeedback").textContent="File type could not be confirmed. Only PDF, JPEG and PNG are accepted in this demo.";return;} $("fileFeedback").textContent=file.name+" · "+(file.size/1024/1024).toFixed(2)+" MB · selected locally; not uploaded.";});
renderWizard();
})();