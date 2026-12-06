(() => {
  "use strict";
  const byId = id => document.getElementById(id);

  // Exam
  const exam = byId("examForm");
  if (exam) {
    const questions = [...exam.querySelectorAll(".question")];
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
      const passed = score >= Math.ceil(questions.length * 0.75);
      byId("examResult").textContent =
        answered + "/" + questions.length + " answered · Score: " +
        score + "/" + questions.length +
        (passed ? " · Passed! Lesson complete." : " · Pass mark is 6/8. Review and retry.");
    });
    const retry = byId("retryExam");
    if (retry) retry.addEventListener("click", () => {
      exam.reset();
      questions.forEach(question => question.classList.remove("correct", "incorrect"));
      byId("examResult").textContent = "0/" + questions.length + " answered";
    });
  }

  // Sample API dashboard — public demonstration data, never real patient data.
  const button = byId("loadDashboard");
  if (button) {
    const loading = byId("dashboardLoading");
    const error = byId("dashboardError");
    const patients = byId("dashboardPatients");
    const activities = byId("dashboardActivities");
    let requestNumber = 0;

    async function fetchData(url) {
      const response = await fetch(url);
      if (!response.ok) throw new Error("HTTP error: " + response.status);
      return response.json();
    }

    function renderList(container, records, kind) {
      const fragment = document.createDocumentFragment();
      records.forEach(record => {
        const article = document.createElement("article");
        article.className = "dashboard-item";
        const heading = document.createElement("h5");
        const detail = document.createElement("p");
        if (kind === "patient") {
          heading.textContent = record.name || "Unnamed sample user";
          detail.textContent = (record.email || "No sample email") + " · " +
            (record.address?.city || "City unavailable");
        } else {
          heading.textContent = record.title || "Untitled sample activity";
          detail.textContent = "Sample activity · User " + String(record.userId ?? "unknown");
        }
        article.append(heading, detail);
        fragment.append(article);
      });
      container.replaceChildren(fragment);
    }

    button.addEventListener("click", async () => {
      const run = ++requestNumber;
      button.disabled = true;
      loading.textContent = "Loading sample data…";
      error.textContent = "";
      patients.replaceChildren();
      activities.replaceChildren();

      try {
        const [users, posts] = await Promise.all([
          fetchData("https://jsonplaceholder.typicode.com/users"),
          fetchData("https://jsonplaceholder.typicode.com/posts")
        ]);
        if (run !== requestNumber) return;
        renderList(patients, users, "patient");
        renderList(activities, posts.slice(0, 5), "activity");
      } catch (caught) {
        if (run !== requestNumber) return;
        error.textContent = "Unable to load dashboard: " + caught.message;
        const message = document.createElement("p");
        message.className = "empty-state";
        message.textContent = "Please check your connection and try again.";
        patients.replaceChildren(message.cloneNode(true));
        activities.replaceChildren(message);
      } finally {
        if (run === requestNumber) {
          loading.textContent = "";
          button.disabled = false;
        }
      }
    });
  }
})();