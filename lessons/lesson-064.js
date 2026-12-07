(() => {
"use strict";
const items=[...document.querySelectorAll("[data-project]")];
const key="jsu_l064_project";
let saved=[];
try{saved=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(saved))saved=[];}catch{}
items.forEach((item,i)=>item.checked=saved[i]===true);
function paint(){
 const done=items.filter(item=>item.checked).length;
 const count=document.getElementById("projectCount"),bar=document.getElementById("projectBar");
 if(count)count.textContent=done+" / "+items.length+" completed";
 if(bar)bar.style.width=(items.length?done/items.length*100:0)+"%";
 try{localStorage.setItem(key,JSON.stringify(items.map(item=>item.checked)));}catch{}
}
items.forEach(item=>item.addEventListener("change",paint));
document.getElementById("resetProject")?.addEventListener("click",()=>{items.forEach(item=>item.checked=false);paint();});
paint();
const form=document.getElementById("examForm");
if(form){
 const questions=[...form.querySelectorAll(".question")],result=document.getElementById("examResult");
 const update=()=>{const answered=questions.filter(q=>q.querySelector("input:checked")).length;if(result&&!form.dataset.submitted)result.textContent=answered+"/"+questions.length+" answered · Pass mark: 7/10";};
 form.addEventListener("change",update);
 form.addEventListener("submit",event=>{
  event.preventDefault();let score=0;
  questions.forEach(q=>{const selected=q.querySelector("input:checked");q.classList.remove("correct","incorrect");if(selected&&selected.value===q.dataset.answer){score++;q.classList.add("correct");}else q.classList.add("incorrect");});
  form.dataset.submitted="true";
  if(result)result.textContent=score>=7?"Excellent — "+score+"/10. Lesson 064 exam passed!":"You scored "+score+"/10. Review the highlighted answers and try again.";
  if(score>=7&&window.AcademyProgress)window.AcademyProgress.markLesson(64,{score,total:questions.length});
 });
 document.getElementById("retryExam")?.addEventListener("click",()=>{form.reset();delete form.dataset.submitted;questions.forEach(q=>q.classList.remove("correct","incorrect"));update();});
}
})();