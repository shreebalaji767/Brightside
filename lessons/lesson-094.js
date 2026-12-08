(() => {
"use strict";
const $ = id => document.getElementById(id);
const traffic=$("traffic"), capacity=$("replicaCapacity"), utilization=$("targetUtilization");
function calculate(){
 const t=Number(traffic.value), c=Number(capacity.value), u=Number(utilization.value)/100;
 $("trafficValue").textContent=t+" req/s";
 $("capacityValue").textContent=c+" req/s";
 $("utilizationValue").textContent=(u*100)+"%";
 $("safeCapacity").textContent=(c*u).toFixed(1);
 $("replicaCount").textContent=Math.ceil(t/(c*u));
}
[traffic,capacity,utilization].forEach(el=>el.addEventListener("input",calculate));
$("resetCalculator").addEventListener("click",()=>{traffic.value=600;capacity.value=100;utilization.value=70;calculate();});
calculate();
const quiz=$("lessonQuiz");
quiz.addEventListener("change",()=>{
 const count=[...quiz.querySelectorAll(".question")].filter(q=>q.querySelector("input:checked")).length;
 $("quizProgress").textContent=count+" / 8 answered";
});
quiz.addEventListener("submit",event=>{
 event.preventDefault();
 const questions=[...quiz.querySelectorAll(".question")];
 const answered=questions.filter(q=>q.querySelector("input:checked")).length;
 if(answered!==8){$("quizResult").textContent="Please answer all 8 questions before submitting.";return;}
 const score=questions.filter(q=>q.querySelector("input:checked")?.value===q.dataset.answer).length;
 $("quizResult").textContent="Your score: "+score+" / 8 ("+Math.round(score/8*100)+"%). "+(score>=6?"Strong work — review any missed concepts.":"Review the lesson and try again.");
 if(score>=6&&window.AcademyProgress)window.AcademyProgress.markLesson(94,{score,total:8});
});
})();