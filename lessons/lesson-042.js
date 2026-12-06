(() => {
  "use strict";
  const exam = document.getElementById("examForm");
  if (exam) {
    const questions = [...exam.querySelectorAll(".question")];
    const result = document.getElementById("examResult");
    const intro = document.querySelector(".exam-intro");
    const passMark = Math.ceil(questions.length * 0.7);
    const updateCount = () => {
      const answered = questions.filter(q => q.querySelector("input:checked")).length;
      if (intro) intro.textContent = answered + "/" + questions.length + " answered · Pass mark: " + passMark + "/" + questions.length;
    };
    exam.addEventListener("change", updateCount);
    exam.addEventListener("submit", event => {
      event.preventDefault();
      let score = 0;
      let answered = 0;
      questions.forEach(q => {
        const selected = q.querySelector("input:checked");
        q.classList.remove("correct", "incorrect");
        if (!selected) return;
        answered++;
        const correct = selected.value === q.dataset.answer;
        if (correct) score++;
        q.classList.add(correct ? "correct" : "incorrect");
      });
      result.textContent = answered + "/" + questions.length + " answered · Score: " + score + "/" + questions.length +
        (score >= passMark ? " · Passed!" : " · Pass mark: " + passMark + "/" + questions.length + ". Review and retry.");
    });
    const retry = document.getElementById("retryExam");
    if (retry) retry.addEventListener("click", () => {
      exam.reset();
      questions.forEach(q => q.classList.remove("correct", "incorrect"));
      result.textContent = "0/" + questions.length + " answered";
      updateCount();
    });
  }

  const checks = [...document.querySelectorAll("[data-homework]")];
  const count = document.getElementById("homeworkCount");
  const bar = document.getElementById("homeworkBar");
  const key = "jsu_l042_homework";
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(saved)) saved = [];
  } catch { saved = []; }
  function paint() {
    const done = checks.filter(check => check.checked).length;
    if (count) count.textContent = done + " / " + checks.length + " completed";
    if (bar) bar.style.width = (checks.length ? done / checks.length * 100 : 0) + "%";
    try { localStorage.setItem(key, JSON.stringify(checks.map(check => check.checked))); } catch {}
  }
  checks.forEach((check, index) => {
    check.checked = Boolean(saved[index]);
    check.addEventListener("change", paint);
  });
  paint();

  const nameInput = document.getElementById("demoPatientName");
  const phoneInput = document.getElementById("demoPatientPhone");
  const validateButton = document.getElementById("validatePatientDemo");
  const demoResult = document.getElementById("patientDemoResult");
  if (validateButton && nameInput && phoneInput && demoResult) {
    validateButton.addEventListener("click", () => {
      const errors = [];
      if (!nameInput.value.trim()) errors.push("Patient name is required.");
      if (!/^\d{10}$/.test(phoneInput.value.trim())) errors.push("Enter exactly 10 digits for the phone number.");
      demoResult.classList.toggle("is-valid", errors.length === 0);
      demoResult.classList.toggle("is-invalid", errors.length > 0);
      demoResult.textContent = errors.length ? errors.join(" ") : "Valid demo record. No data was sent or saved.";
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();