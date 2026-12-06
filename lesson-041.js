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
const checks=[...document.querySelectorAll("[data-homework]")],count=document.getElementById("homeworkCount"),bar=document.getElementById("homeworkBar"),key="jsu_l041_homework";
let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(saved))saved=[];}catch{saved=[];}
function paint(){const done=checks.filter(c=>c.checked).length;if(count)count.textContent=done+" / "+checks.length+" completed";if(bar)bar.style.width=(checks.length?done/checks.length*100:0)+"%";try{localStorage.setItem(key,JSON.stringify(checks.map(c=>c.checked)));}catch{}}
checks.forEach((c,i)=>{c.checked=Boolean(saved[i]);c.addEventListener("change",paint);});paint();
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const demo=document.getElementById("routerDemo");
if(demo){
 let signedIn=false,current="/login",history=[];
 const status=document.getElementById("demoStatus"),url=document.getElementById("demoUrl"),screen=document.getElementById("demoScreen");
 const labels={"/dashboard":"Dashboard","/patients":"Patients","/appointments":"Appointments","/doctors":"Doctors","/billing":"Billing"};
 function render(){
  status.textContent="Demo session: "+(signedIn?"signed in (simulated)":"signed out");
  url.textContent=current;
  demo.querySelectorAll("[data-demo-route]").forEach(b=>b.classList.toggle("active",b.dataset.demoRoute===current));
  if(current==="/login"||(!signedIn&&labels[current])){
   screen.innerHTML="<h3>Login required</h3><p>This demo simulates a frontend-only route guard. Sign in below to explore sample pages.</p><button type=\"button\" id=\"demoLogin\">Sign in to demo</button>";
   screen.querySelector("#demoLogin").addEventListener("click",()=>{signedIn=true;current="/dashboard";render();});
  }else{
   const name=labels[current]||"Not Found";
   const detail=current==="/patients"?"Sample route: patient list (fictional data only).":current==="/billing"?"Sample route: billing page. Real billing data must be protected by the backend.":"You are viewing the "+name+" route in this local demonstration.";
   screen.innerHTML="<h3>"+name+"</h3><p>"+detail+"</p><p><strong>Current demo URL:</strong> "+current+"</p>";
  }
 }
 demo.querySelectorAll("[data-demo-route]").forEach(b=>b.addEventListener("click",()=>{history.push(current);current=b.dataset.demoRoute;render();}));
 demo.querySelector("#demoLogout").addEventListener("click",()=>{signedIn=false;current="/login";history=[];render();});
 demo.querySelector("#demoBack").addEventListener("click",()=>{current="/login";history=[];render();});
 render();
}
})();