(() => {
"use strict";
const items=[...document.querySelectorAll("[data-project]")],key="jsu_l072_project";
let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(saved))saved=[];}catch{}
items.forEach((item,index)=>item.checked=saved[index]===true);
function paint(){const count=items.filter(item=>item.checked).length;const label=document.getElementById("projectCount");const bar=document.getElementById("projectBar");if(label)label.textContent=count+" / "+items.length+" completed";if(bar)bar.style.width=(items.length?count/items.length*100:0)+"%";try{localStorage.setItem(key,JSON.stringify(items.map(item=>item.checked)));}catch{}}
items.forEach(item=>item.addEventListener("change",paint));
document.getElementById("resetProject")?.addEventListener("click",()=>{items.forEach(item=>item.checked=false);paint();});paint();
const form=document.getElementById("examForm");
if(form){
 const questions=[...form.querySelectorAll(".question")],result=document.getElementById("examResult");
 const update=()=>{const answered=questions.filter(q=>q.querySelector("input:checked")).length;if(result&&!form.dataset.submitted)result.textContent=answered+"/10 answered · Pass mark: 7/10";};
 form.addEventListener("change",update);
 form.addEventListener("submit",event=>{event.preventDefault();let score=0;questions.forEach(q=>{const selected=q.querySelector("input:checked");q.classList.remove("correct","incorrect");if(selected&&selected.value===q.dataset.answer){score++;q.classList.add("correct");}else q.classList.add("incorrect");});form.dataset.submitted="true";if(result)result.textContent=score>=7?"Excellent — "+score+"/10. Lesson 072 exam passed!":"You scored "+score+"/10. Review the highlighted answers and try again.";if(score>=7&&window.AcademyProgress)window.AcademyProgress.markLesson(72,{score,total:10});});
 document.getElementById("retryExam")?.addEventListener("click",()=>{form.reset();delete form.dataset.submitted;questions.forEach(q=>q.classList.remove("correct","incorrect"));update();});update();
}
const ids=["schemeInput","hostInput","portInput","bundleBefore","bundleAfter","cacheHits","cacheTotal","fpsInput"];
const fields=ids.map(id=>document.getElementById(id));
const outputs=["originOutput","bundleOutput","cacheOutput","frameOutput"].map(id=>document.getElementById(id));
const status=document.getElementById("calcStatus");
function calculate(){
 if(outputs.some(node=>!node))return;
 const values=fields.map(field=>Number(field?.value));
 const [schemes,hosts,ports,before,after,hits,total,fps]=values;
 const valid=fields.every(field=>field&&field.value.trim()!=="")&&values.every(Number.isFinite)&&schemes>0&&hosts>0&&ports>0&&before>0&&after>=0&&after<=before&&hits>=0&&total>0&&hits<=total&&fps>0;
 if(!valid){outputs.forEach(node=>node.textContent="—");if(status)status.textContent="Enter valid positive counts; optimized bundle cannot exceed original, and cache hits cannot exceed total requests.";return;}
 outputs[0].textContent=(schemes*hosts*ports).toLocaleString("en-IN");
 outputs[1].textContent=((before-after)/before*100).toFixed(2)+"%";
 outputs[2].textContent=(hits/total*100).toFixed(2)+"%";
 outputs[3].textContent=(1000/fps).toFixed(2)+" ms";
 if(status)status.textContent="The frame interval is the total refresh period; browser layout, paint and compositing also use time.";
}
fields.forEach(field=>field?.addEventListener("input",calculate));calculate();
})();