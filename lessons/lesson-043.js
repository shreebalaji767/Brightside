(() => {
  "use strict";
  let count = 0;
  const value = document.getElementById("counterValue");
  const paintCount = () => { if (value) value.textContent = String(count); };
  document.getElementById("counterUp")?.addEventListener("click", () => { count++; paintCount(); });
  document.getElementById("counterDown")?.addEventListener("click", () => { count--; paintCount(); });
  document.getElementById("counterReset")?.addEventListener("click", () => { count = 0; paintCount(); });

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
    document.getElementById("retryExam")?.addEventListener("click", () => {
      exam.reset();
      questions.forEach(q => q.classList.remove("correct", "incorrect"));
      result.textContent = "0/" + questions.length + " answered";
      updateCount();
    });
  }

  const checks = [...document.querySelectorAll("[data-homework]")];
  const countLabel = document.getElementById("homeworkCount");
  const bar = document.getElementById("homeworkBar");
  const key = "jsu_l043_homework";
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(key) || "[]"); if (!Array.isArray(saved)) saved = []; }
  catch { saved = []; }
  function paintHomework() {
    const done = checks.filter(check => check.checked).length;
    if (countLabel) countLabel.textContent = done + " / " + checks.length + " completed";
    if (bar) bar.style.width = (checks.length ? done / checks.length * 100 : 0) + "%";
    try { localStorage.setItem(key, JSON.stringify(checks.map(check => check.checked))); } catch {}
  }
  checks.forEach((check, index) => {
    check.checked = Boolean(saved[index]);
    check.addEventListener("change", paintHomework);
  });
  paintHomework();

  const user = document.getElementById("simUser");
  const welcome = document.getElementById("simWelcome");
  user?.addEventListener("change", () => { if (welcome) welcome.textContent = "Welcome, " + user.value; });
  let sidebarOpen = true;
  const sidebar = document.getElementById("simSidebar");
  const toggle = document.getElementById("simToggle");
  toggle?.addEventListener("click", () => {
    sidebarOpen = !sidebarOpen;
    if (sidebar) sidebar.textContent = "Sidebar is " + (sidebarOpen ? "open" : "closed");
    toggle.textContent = sidebarOpen ? "Close sidebar" : "Open sidebar";
  });
  let notifications = 2;
  const notificationCount = document.getElementById("simCount");
  const navbarCount = document.getElementById("simNotifications");
  const paintNotifications = () => {
    if (notificationCount) notificationCount.textContent = String(notifications);
    if (navbarCount) navbarCount.textContent = String(notifications);
  };
  document.getElementById("simPlus")?.addEventListener("click", () => { notifications++; paintNotifications(); });
  document.getElementById("simMinus")?.addEventListener("click", () => { notifications = Math.max(0, notifications - 1); paintNotifications(); });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();