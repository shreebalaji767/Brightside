(() => {
  const $ = id => document.getElementById(id);
  function createCounter(start = 0) {
    let count = start;
    return {
      increase(step = 1) { count += step; return count; },
      decrease(step = 1) { count -= step; return count; },
      reset() { count = 0; return count; },
      getValue() { return count; }
    };
  }
  const mainCounter = createCounter();
  const renderMain = message => {
    $("closureValue").textContent = mainCounter.getValue();
    $("closureStatus").textContent = "One closure is holding this value.";
    $("closureExplanation").textContent = message;
  };
  $("closureIncrease").addEventListener("click", () => {
    const step = Number($("closureStep").value);
    renderMain("Increase called. The closure updated its private count by " + step + ".");
    mainCounter.increase(step);
    $("closureValue").textContent = mainCounter.getValue();
  });
  $("closureDecrease").addEventListener("click", () => {
    const step = Number($("closureStep").value);
    mainCounter.decrease(step);
    renderMain("Decrease called. The same private count is now " + mainCounter.getValue() + ".");
  });
  $("closureReset").addEventListener("click", () => {
    mainCounter.reset();
    renderMain("Reset called. The closure's private count is back to zero.");
  });

  const counterA = createCounter();
  const counterB = createCounter();
  $("counterAButton").addEventListener("click", () => {
    $("counterAValue").textContent = counterA.increase();
    $("independentOutput").textContent = "A = " + counterA.getValue() + "\nB = " + counterB.getValue() + "\nCounter A changed. Counter B kept its own memory.";
  });
  $("counterBButton").addEventListener("click", () => {
    $("counterBValue").textContent = counterB.increase();
    $("independentOutput").textContent = "A = " + counterA.getValue() + "\nB = " + counterB.getValue() + "\nCounter B changed. Counter A kept its own memory.";
  });

  const exam = $("examForm");
  const questions = [...exam.querySelectorAll(".question")];
  exam.addEventListener("submit", event => {
    event.preventDefault();
    let score = 0, answered = 0;
    questions.forEach(question => {
      const selected = question.querySelector("input:checked");
      question.classList.remove("correct", "incorrect");
      if (selected) {
        answered++;
        const correct = selected.value === question.dataset.answer;
        if (correct) score++;
        question.classList.add(correct ? "correct" : "incorrect");
      }
    });
    $("examResult").textContent = answered + "/5 answered · Score: " + score + "/5" + (score >= 4 ? " · Passed! Lesson complete." : " · You need 4/5 to pass. Review and retry.");
  });
  $("retryExam").addEventListener("click", () => {
    exam.reset();
    questions.forEach(question => question.classList.remove("correct", "incorrect"));
    $("examResult").textContent = "0/5 answered";
  });
})();