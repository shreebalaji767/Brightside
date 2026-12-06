(() => {
"use strict";
const exam=document.getElementById("examForm");
if(exam){
 const questions=[...exam.querySelectorAll(".question")],result=document.getElementById("examResult"),intro=document.querySelector(".exam-intro");
 const updateCount=()=>{const n=questions.filter(q=>q.querySelector("input:checked")).length;if(intro)intro.textContent=n+"/8 answered · Pass mark: 6/8";};
 exam.addEventListener("change",updateCount);
 exam.addEventListener("submit",event=>{event.preventDefault();let score=0,answered=0;questions.forEach(q=>{const selected=q.querySelector("input:checked");q.classList.remove("correct","incorrect");if(!selected)return;answered++;const ok=selected.value===q.dataset.answer;if(ok)score++;q.classList.add(ok?"correct":"incorrect");});result.textContent=answered+"/8 answered · Score: "+score+"/8"+(score>=6?" · Passed!":" · Pass mark: 6/8. Review and retry.");});
 const retry=document.getElementById("retryExam");if(retry)retry.addEventListener("click",()=>{exam.reset();questions.forEach(q=>q.classList.remove("correct","incorrect"));result.textContent="0/8 answered";updateCount();});
}
const checks=[...document.querySelectorAll("[data-homework]")],count=document.getElementById("homeworkCount"),bar=document.getElementById("homeworkBar"),key="jsu_l040_homework";
let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(saved))saved=[];}catch{saved=[];}
function paint(){const done=checks.filter(c=>c.checked).length;if(count)count.textContent=done+" / "+checks.length+" completed";if(bar)bar.style.width=(done/checks.length*100)+"%";try{localStorage.setItem(key,JSON.stringify(checks.map(c=>c.checked)));}catch{}}
checks.forEach((c,i)=>{c.checked=Boolean(saved[i]);c.addEventListener("change",paint);});paint();
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
})();