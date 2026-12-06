(() => {
  const $ = id => document.getElementById(id);
  let currentToken = 100;
  let timeoutId = null, intervalId = null, deadline = null;
  const delay = 10000;
  const log = message => { const el=$("tokenLog"); el.textContent += "\\n" + message; el.scrollTop=el.scrollHeight; };
  function updateDisplay() { $("currentToken").textContent=currentToken; $("nextToken").textContent=currentToken+1; }
  function stopTimers() { if(timeoutId!==null) clearTimeout(timeoutId); if(intervalId!==null) clearInterval(intervalId); timeoutId=null; intervalId=null; deadline=null; }
  function callNextPatient() { currentToken++; updateDisplay(); $("tokenStatus").textContent="Token "+currentToken+" called. Please proceed to the doctor."; log("Called token "+currentToken); }
  function updateCountdown() { if(deadline===null)return; const remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000)); $("countdown").textContent=remaining; }
  function scheduleNextPatient() {
    stopTimers(); deadline=Date.now()+delay; $("tokenStatus").textContent="Waiting for token "+(currentToken+1)+"...";
    updateCountdown(); intervalId=setInterval(updateCountdown,200);
    timeoutId=setTimeout(() => { if(deadline===null)return; stopTimers(); callNextPatient(); scheduleNextPatient(); },delay);
  }
  $("nextButton").addEventListener("click",()=>{stopTimers();callNextPatient();$("countdown").textContent="—";});
  $("startButton").addEventListener("click",()=>{if(timeoutId!==null)return;scheduleNextPatient();log("Automatic calling started");});
  $("stopButton").addEventListener("click",()=>{stopTimers();$("countdown").textContent="—";$("tokenStatus").textContent="Automatic calling stopped.";log("Automatic calling stopped");});
  updateDisplay();
  const exam=$("examForm"), questions=[...exam.querySelectorAll(".question")];
  exam.addEventListener("submit",event=>{event.preventDefault();let score=0,answered=0;questions.forEach(q=>{const selected=q.querySelector("input:checked");q.classList.remove("correct","incorrect");if(selected){answered++;const ok=selected.value===q.dataset.answer;if(ok)score++;q.classList.add(ok?"correct":"incorrect");}});$("examResult").textContent=answered+"/7 answered · Score: "+score+"/7"+(score>=5?" · Passed! Lesson complete.":" · Pass mark is 5/7. Review and retry.");});
  $("retryExam").addEventListener("click",()=>{exam.reset();questions.forEach(q=>q.classList.remove("correct","incorrect"));$("examResult").textContent="0/7 answered";});
})();