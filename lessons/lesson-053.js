(() => {
"use strict";
const $=id=>document.getElementById(id);
function checklist(selector,countId,barId,key,resetId,noun){
 const items=[...document.querySelectorAll(selector)],count=$(countId),bar=$(barId);
 let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(saved))saved=[];}catch{}
 items.forEach((el,i)=>el.checked=saved[i]===true);
 function paint(){const done=items.filter(x=>x.checked).length;if(count)count.textContent=done+" / "+items.length+" "+noun;if(bar)bar.style.width=(items.length?done/items.length*100:0)+"%";try{localStorage.setItem(key,JSON.stringify(items.map(x=>x.checked)));}catch{}}
 items.forEach(x=>x.addEventListener("change",paint));$(resetId)?.addEventListener("click",()=>{items.forEach(x=>x.checked=false);paint();});paint();
}
checklist("[data-homework]","homeworkCount","homeworkBar","jsu_l053_homework","resetHomework","completed");
checklist("[data-security]","securityCount","securityBar","jsu_l053_security","resetSecurity","verified");
const form=$("examForm");
if(form){const questions=[...form.querySelectorAll(".question")],intro=$("examIntro"),result=$("examResult"),pass=6;
function update(){const n=questions.filter(q=>q.querySelector("input:checked")).length;if(intro)intro.textContent=n+"/"+questions.length+" answered · Pass mark: "+pass+"/"+questions.length;}
form.addEventListener("change",update);
form.addEventListener("submit",e=>{e.preventDefault();let score=0;const answered=questions.filter(q=>q.querySelector("input:checked")).length;questions.forEach(q=>{const selected=q.querySelector("input:checked");q.classList.remove("correct","incorrect");if(!selected)return;const ok=selected.value===q.dataset.answer;if(ok)score++;q.classList.add(ok?"correct":"incorrect");});const passed=score>=pass;result.textContent=answered+"/"+questions.length+" answered · Score: "+score+"/"+questions.length+(passed?" · Passed!":" · Pass mark: "+pass+"/"+questions.length+". Review and retry.");if(passed&&window.AcademyProgress)window.AcademyProgress.markLesson(53,{score,total:questions.length});});
$("retryExam")?.addEventListener("click",()=>{form.reset();questions.forEach(q=>q.classList.remove("correct","incorrect"));result.textContent="Your result will appear here.";update();});update();}
})();