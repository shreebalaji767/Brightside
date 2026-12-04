(() => {
  const $ = id => document.getElementById(id);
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
    $("examResult").textContent = answered + "/8 answered · Score: " + score + "/8" + (score >= 6 ? " · Passed! Lesson complete." : " · Pass mark is 6/8. Review and retry.");
  });
  $("retryExam").addEventListener("click", () => {
    exam.reset();
    questions.forEach(question => question.classList.remove("correct", "incorrect"));
    $("examResult").textContent = "0/8 answered";
  });

  let activeRun = 0;
  $("testButton").addEventListener("click", () => {
    const patientName = $("patientName").value.trim();
    const sampleStatus = $("sampleStatus").value;
    const button = $("testButton"), loading = $("loading"), result = $("result");
    if (!patientName) {
      result.className = "lab-result failure";
      result.textContent = "Please enter a fictional demo patient name.";
      $("patientName").focus();
      return;
    }
    const run = ++activeRun;
    button.disabled = true;
    loading.textContent = "Laboratory is processing the sample…";
    result.className = "lab-result";
    result.textContent = "Waiting for the simulated result. No real test is being performed.";
    function processLabTest(name, status) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (status === "invalid") {
            reject(new Error("The demonstration sample was damaged."));
            return;
          }
          resolve({
            patient: name,
            test: "Demonstration blood panel",
            status: "Completed",
            simulatedValue: "Example value — not a real result"
          });
        }, 1800);
      });
    }
    processLabTest(patientName, sampleStatus)
      .then(data => {
        if (run !== activeRun) return;
        result.className = "lab-result success";
        result.textContent = "Patient: " + data.patient + " · Test: " + data.test + " · Status: " + data.status + " · " + data.simulatedValue;
      })
      .catch(error => {
        if (run !== activeRun) return;
        result.className = "lab-result failure";
        result.textContent = "Laboratory simulation error: " + error.message;
      })
      .finally(() => {
        if (run !== activeRun) return;
        loading.textContent = "";
        button.disabled = false;
      });
  });
})();