(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const inputs = ["doctors","hours","duration","booked"].map($);
  const defaults = [6,8,20,120];
  function calculate() {
    const [doctors,hours,duration,booked] = inputs.map(input => Number(input.value));
    const message = $("calculatorMessage");
    if (inputs.some(input => !Number.isFinite(Number(input.value)) || input.value.trim()==="" || Number(input.value)<Number(input.min) || Number(input.value)>Number(input.max))) {
      message.textContent = "Enter valid values within the displayed limits.";
      return;
    }
    const capacity = Math.floor(doctors * hours * 60 / duration);
    const utilization = capacity ? booked / capacity * 100 : 0;
    $("capacityResult").textContent = capacity.toLocaleString();
    $("utilizationResult").textContent = utilization.toFixed(1) + "%";
    $("remainingResult").textContent = Math.max(0,capacity-booked).toLocaleString();
    message.textContent = booked > capacity ? "Bookings exceed theoretical capacity by " + (booked-capacity) + " appointments." : "Estimate updated. Real schedules need breaks, emergencies and slot-level checks.";
  }
  inputs.forEach(input => input.addEventListener("input",calculate));
  $("resetCalculator")?.addEventListener("click",() => {
    inputs.forEach((input,index) => input.value=defaults[index]);
    calculate();
  });
  const form=$("examForm");
  form?.addEventListener("submit",event => {
    event.preventDefault();
    const questions=[...form.querySelectorAll(".question")];
    let answered=0,score=0;
    questions.forEach((question,index) => {
      const selected=question.querySelector("input:checked");
      if(selected) { answered++; if(selected.value===question.dataset.answer) score++; }
    });
    const result=$("examResult");
    if(answered<questions.length) {
      result.textContent=answered+" / "+questions.length+" answered. Please answer every question before submitting.";
      return;
    }
    result.textContent="Your score: "+score+" / "+questions.length+". "+(score>=6?"Lesson 095 completed — well done!":"Review the lesson and try again. You need at least 6 / 8.");
    if(score>=6 && window.AcademyProgress) window.AcademyProgress.markLesson("095",{score,total:questions.length});
  });
  calculate();
})();