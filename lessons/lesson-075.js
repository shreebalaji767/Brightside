(() => {
"use strict";
const projectItems=[...document.querySelectorAll("[data-project]")];
const projectKey="jsu_l075_project";
let saved=[];try{saved=JSON.parse(localStorage.getItem(projectKey)||"[]");if(!Array.isArray(saved))saved=[];}catch{}
projectItems.forEach((item,index)=>item.checked=saved[index]===true);
function paintProject(){const count=projectItems.filter(x=>x.checked).length;const label=document.getElementById("projectCount");const bar=document.getElementById("projectBar");if(label)label.textContent=count+" / "+projectItems.length+" completed";if(bar)bar.style.width=(projectItems.length?count/projectItems.length*100:0)+"%";try{localStorage.setItem(projectKey,JSON.stringify(projectItems.map(x=>x.checked)));}catch{}}
projectItems.forEach(x=>x.addEventListener("change",paintProject));paintProject();
document.getElementById("resetProject")?.addEventListener("click",()=>{projectItems.forEach(x=>x.checked=false);paintProject();});
const questions=[...document.querySelectorAll(".question")];
const examForm=document.getElementById("examForm");
const examResult=document.getElementById("examResult");
examForm?.addEventListener("change",()=>{const answered=questions.filter(q=>q.querySelector("input:checked")).length;if(examResult)examResult.textContent=answered+"/"+questions.length+" answered · Pass mark: 7/10";});
examForm?.addEventListener("submit",event=>{event.preventDefault();let score=0;let answered=0;questions.forEach(q=>{const selected=q.querySelector("input:checked");if(selected){answered++;if(selected.value===q.dataset.answer)score++;}});if(examResult)examResult.textContent=answered<questions.length?"Please answer all "+questions.length+" questions.":score+"/10 correct · "+(score>=7?"Passed — excellent work!":"Not passed yet — review the lesson and try again.");if(answered===questions.length&&score>=7&&window.AcademyProgress)window.AcademyProgress.markLesson(75,{score,total:questions.length});});
document.getElementById("retryExam")?.addEventListener("click",()=>{examForm?.reset();if(examResult)examResult.textContent="0/10 answered · Pass mark: 7/10";});
function parseHex(value){const s=value.trim().replace(/^#/,"");if(!/^[0-9a-fA-F]{6}$/.test(s))return null;return [0,2,4].map(i=>parseInt(s.slice(i,i+2),16));}
function channel(v){v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);}
function lum(hex){const c=parseHex(hex);if(!c)return null;return .2126*channel(c[0])+.7152*channel(c[1])+.0722*channel(c[2]);}
function updateContrast(){const fg=document.getElementById("contrastText")?.value||"";const bg=document.getElementById("contrastBg")?.value||"";const preview=document.getElementById("contrastPreview");const out=document.getElementById("contrastValue");const status=document.getElementById("contrastStatus");const a=lum(fg),b=lum(bg);if(preview){preview.style.color=fg;preview.style.backgroundColor=bg;preview.classList.toggle("invalid",a===null||b===null);}if(a===null||b===null){if(out)out.textContent="—";if(status)status.textContent="Use #RRGGBB hex colors.";return;}const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(out)out.textContent=ratio.toFixed(2)+":1";if(status)status.textContent=ratio>=4.5?"Passes normal-text AA":ratio>=3?"Passes large-text AA only":"Below common AA text thresholds";}
["contrastText","contrastBg"].forEach(id=>document.getElementById(id)?.addEventListener("input",updateContrast));updateContrast();
function updateGrid(){const width=Number(document.getElementById("gridWidth")?.value);const card=Number(document.getElementById("gridCard")?.value);const gap=Number(document.getElementById("gridGap")?.value);const columnsEl=document.getElementById("gridColumns");const cardEl=document.getElementById("gridCardWidth");if(!Number.isFinite(width)||!Number.isFinite(card)||!Number.isFinite(gap)||width<=0||card<=0||gap<0){if(columnsEl)columnsEl.textContent="—";if(cardEl)cardEl.textContent="Check inputs";return;}const columns=Math.max(0,Math.floor((width+gap)/(card+gap)));const actual=columns?((width-gap*(columns-1))/columns):0;if(columnsEl)columnsEl.textContent=String(columns);if(cardEl)cardEl.textContent=actual.toFixed(1)+"px";}
["gridWidth","gridCard","gridGap"].forEach(id=>document.getElementById(id)?.addEventListener("input",updateGrid));updateGrid();
})();