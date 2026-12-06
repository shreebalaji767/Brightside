(() => {
  "use strict";
  const exam = document.getElementById("examForm");
  if (exam) {
    const questions = [...exam.querySelectorAll(".question")];
    const result = document.getElementById("examResult");
    const intro = document.querySelector(".exam-intro");
    const passMark = Math.ceil(questions.length * 0.7);
    const updateCount = () => {
      const answered = questions.filter(question => question.querySelector("input:checked")).length;
      if (intro) intro.textContent = answered + "/" + questions.length + " answered · Pass mark: " + passMark + "/" + questions.length;
    };
    exam.addEventListener("change", updateCount);
    exam.addEventListener("submit", event => {
      event.preventDefault();
      let score = 0;
      let answered = 0;
      questions.forEach(question => {
        const selected = question.querySelector("input:checked");
        question.classList.remove("correct", "incorrect");
        if (!selected) return;
        answered++;
        const correct = selected.value === question.dataset.answer;
        if (correct) score++;
        question.classList.add(correct ? "correct" : "incorrect");
      });
      result.textContent = answered + "/" + questions.length + " answered · Score: " + score + "/" +
        questions.length + (score >= passMark ? " · Passed!" : " · Pass mark: " + passMark + "/" + questions.length + ". Review and retry.");
    });
    const retry = document.getElementById("retryExam");
    if (retry) retry.addEventListener("click", () => {
      exam.reset();
      questions.forEach(question => question.classList.remove("correct", "incorrect"));
      result.textContent = "0/" + questions.length + " answered";
      updateCount();
    });
  }

  const checks = [...document.querySelectorAll("[data-homework]")];
  const count = document.getElementById("homeworkCount");
  const bar = document.getElementById("homeworkBar");
  const key = "jsu_l041_homework";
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

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const demo = document.getElementById("routerDemo");
  if (!demo) return;

  let signedIn = false;
  let current = "/login";
  let pendingRoute = "/dashboard";
  const status = document.getElementById("demoStatus");
  const url = document.getElementById("demoUrl");
  const screen = document.getElementById("demoScreen");
  const labels = {
    "/dashboard": "Dashboard",
    "/patients": "Patients",
    "/appointments": "Appointments",
    "/doctors": "Doctors",
    "/billing": "Billing"
  };

  function render() {
    status.textContent = "Demo session: " + (signedIn ? "signed in (simulated)" : "signed out");
    url.textContent = current;
    demo.querySelectorAll("[data-demo-route]").forEach(button => {
      button.classList.toggle("active", button.dataset.demoRoute === current);
    });
    screen.replaceChildren();

    if (current === "/login" || (!signedIn && labels[current])) {
      const heading = document.createElement("h3");
      heading.textContent = "Login required";
      const paragraph = document.createElement("p");
      paragraph.textContent = "This demo simulates a frontend-only route guard. Sign in below to explore sample pages.";
      const login = document.createElement("button");
      login.type = "button";
      login.id = "demoLogin";
      login.textContent = "Sign in to demo";
      login.addEventListener("click", () => {
        signedIn = true;
        current = pendingRoute;
        render();
      });
      screen.append(heading, paragraph, login);
      return;
    }

    const name = labels[current] || "Not Found";
    const detail = current === "/patients"
      ? "Sample route: patient list (fictional data only)."
      : current === "/billing"
        ? "Sample route: billing page. Real billing data must be protected by the backend."
        : "You are viewing the " + name + " route in this local demonstration.";
    const heading = document.createElement("h3");
    heading.textContent = name;
    const paragraph = document.createElement("p");
    paragraph.textContent = detail;
    const route = document.createElement("p");
    const routeLabel = document.createElement("strong");
    routeLabel.textContent = "Current demo URL: ";
    route.append(routeLabel, document.createTextNode(current));
    screen.append(heading, paragraph, route);
  }

  demo.querySelectorAll("[data-demo-route]").forEach(button => {
    button.addEventListener("click", () => {
      current = button.dataset.demoRoute;
      if (!signedIn && labels[current]) pendingRoute = current;
      render();
    });
  });

  demo.querySelector("#demoLogout").addEventListener("click", () => {
    signedIn = false;
    current = "/login";
    pendingRoute = "/dashboard";
    render();
  });
  demo.querySelector("#demoBack").addEventListener("click", () => {
    signedIn = false;
    current = "/login";
    pendingRoute = "/dashboard";
    render();
  });
  render();
})();
