(() => {
  const $ = id => document.getElementById(id);
  let currentToken = 100;
  let timeoutId = null, intervalId = null, deadline = null;
  const delay = 10000;
  const log = message => {
    const element = $("tokenLog");
    element.textContent += "\n" + message;
    element.scrollTop = element.scrollHeight;
  };
  function updateDisplay() {
    $("currentToken").textContent = currentToken;
    $("nextToken").textContent = currentToken + 1;
  }
  function stopTimers() {
    if (timeoutId !== null) clearTimeout(timeoutId);
    if (intervalId !== null) clearInterval(intervalId);
    timeoutId = null;
    intervalId = null;
    deadline = null;
  }
  function callNextPatient() {
    currentToken++;
    updateDisplay();
    $("tokenStatus").textContent = "Token " + currentToken + " called. Please proceed to the doctor.";
    log("Called token " + currentToken);
  }
  function updateCountdown() {
    if (deadline === null) return;
    const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    $("countdown").textContent = remaining;
  }
  function scheduleNextPatient() {
    stopTimers();
    deadline = Date.now() + delay;
    $("tokenStatus").textContent = "Waiting for token " + (currentToken + 1) + "...";
    updateCountdown();
    intervalId = setInterval(updateCountdown, 200);
    timeoutId = setTimeout(() => {
      if (deadline === null) return;
      stopTimers();
      callNextPatient();
      scheduleNextPatient();
    }, delay);
  }
  $("nextButton").addEventListener("click", () => {
    stopTimers();
    callNextPatient();
    $("countdown").textContent = "—";
  });
  $("startButton").addEventListener("click", () => {
    if (timeoutId !== null) return;
    scheduleNextPatient();
    log("Automatic calling started");
  });
  $("stopButton").addEventListener("click", () => {
    stopTimers();
    $("countdown").textContent = "—";
    $("tokenStatus").textContent = "Automatic calling stopped.";
    log("Automatic calling stopped");
  });
  updateDisplay();
  const exam = $("examForm");
  const questions = [...exam.querySelectorAll(".question")];
  exam.addEventListener("submit", event => {
    event.preventDefault();
    let score = 0, answered = 0;
    questions.forEach(question => {
      const selected = question.querySelector("input:checked");
      question.classList.remove("correct", "incorrect");
      if (!selected) return;
      answered++;
      const correct = selected.value === question.dataset.answer;
      if (correct) score++;
      question.classList.add(correct ? "correct" : "incorrect");
    });
    const passMark = Math.ceil(questions.length * 0.7);
    $("examResult").textContent = answered + "/" + questions.length + " answered · Score: " +
      score + "/" + questions.length + (score >= passMark
        ? " · Passed! Lesson complete."
        : " · Pass mark: " + passMark + "/" + questions.length + ". Review and retry.");
  });
  $("retryExam").addEventListener("click", () => {
    exam.reset();
    questions.forEach(question => question.classList.remove("correct", "incorrect"));
    $("examResult").textContent = "0/" + questions.length + " answered";
  });
})();
