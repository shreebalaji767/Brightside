(() => {
  "use strict";

  const STORAGE_KEY = "jsu_lesson030_demo_patients";
  const form = document.getElementById("patientForm");
  const nameInput = document.getElementById("patientName");
  const ageInput = document.getElementById("patientAge");
  const departmentInput = document.getElementById("patientDepartment");
  const list = document.getElementById("patientList");
  const message = document.getElementById("storageMessage");
  const count = document.getElementById("patientCount");
  const saveButton = document.getElementById("savePatient");
  const cancelButton = document.getElementById("cancelEdit");
  const clearButton = document.getElementById("clearPatients");
  const reloadButton = document.getElementById("reloadPatients");

  let patients = [];
  let editingId = null;

  function loadPatients() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error("Stored data is not a patient list.");
      return parsed.filter(patient =>
        patient &&
        typeof patient.id === "string" &&
        typeof patient.name === "string" &&
        Number.isInteger(patient.age) &&
        typeof patient.department === "string"
      );
    } catch (error) {
      console.error("Could not load demo records:", error);
      message.textContent = "Could not read saved data. Check the browser console.";
      return [];
    }
  }

  function savePatients() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
      return true;
    } catch (error) {
      console.error("Could not save demo records:", error);
      message.textContent = "Storage failed. The browser may block access or be out of space.";
      return false;
    }
  }

  function makeId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return "demo-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
  }

  function renderPatients() {
    list.replaceChildren();
    count.textContent = patients.length + (patients.length === 1 ? " record" : " records");

    if (patients.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No sample records yet.";
      list.append(empty);
      return;
    }

    patients.forEach(patient => {
      const card = document.createElement("article");
      card.className = "patient-card";

      const heading = document.createElement("h4");
      heading.textContent = patient.name;

      const age = document.createElement("p");
      age.textContent = "Age: " + patient.age;

      const dept = document.createElement("p");
      dept.textContent = "Department: " + patient.department;

      const actions = document.createElement("div");
      actions.className = "card-actions";

      const edit = document.createElement("button");
      edit.type = "button";
      edit.textContent = "Edit";
      edit.dataset.action = "edit";
      edit.dataset.id = patient.id;

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Delete";
      remove.dataset.action = "delete";
      remove.dataset.id = patient.id;

      actions.append(edit, remove);
      card.append(heading, age, dept, actions);
      list.append(card);
    });
  }

  function resetForm() {
    form.reset();
    editingId = null;
    saveButton.textContent = "Add fictional patient";
    cancelButton.hidden = true;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const age = ageInput.value === "" ? NaN : ageInput.valueAsNumber;
    const department = departmentInput.value;

    if (!name || name.length > 60) {
      message.textContent = "Enter a name from 1 to 60 characters.";
      nameInput.focus();
      return;
    }
    if (!Number.isInteger(age) || age < 0 || age > 130) {
      message.textContent = "Age must be a whole number from 0 to 130.";
      ageInput.focus();
      return;
    }

    if (editingId) {
      patients = patients.map(patient =>
        patient.id === editingId ? { ...patient, name, age, department } : patient
      );
    } else {
      patients.push({ id: makeId(), name, age, department });
    }

    if (savePatients()) {
      message.textContent = editingId ? "Sample record updated and saved." : "Sample record saved.";
      resetForm();
      renderPatients();
    }
  });

  list.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const patient = patients.find(item => item.id === button.dataset.id);
    if (!patient) return;

    if (button.dataset.action === "edit") {
      editingId = patient.id;
      nameInput.value = patient.name;
      ageInput.value = String(patient.age);
      departmentInput.value = patient.department;
      saveButton.textContent = "Save changes";
      cancelButton.hidden = false;
      nameInput.focus();
      message.textContent = "Editing " + patient.name + ".";
    } else if (button.dataset.action === "delete") {
      patients = patients.filter(item => item.id !== patient.id);
      if (savePatients()) {
        if (editingId === patient.id) resetForm();
        message.textContent = "Sample record deleted.";
        renderPatients();
      }
    }
  });

  cancelButton.addEventListener("click", () => {
    resetForm();
    message.textContent = "Edit cancelled.";
  });

  clearButton.addEventListener("click", () => {
    if (!window.confirm("Delete only this lesson's fictional demo records?")) return;
    const previous = patients;
    patients = [];
    if (savePatients()) {
      resetForm();
      renderPatients();
      message.textContent = "This lesson's demo records were cleared.";
    } else {
      patients = previous;
      renderPatients();
    }
  });

  reloadButton.addEventListener("click", () => {
    patients = loadPatients();
    resetForm();
    renderPatients();
    message.textContent = "Reloaded from this browser's Local Storage.";
  });

  patients = loadPatients();
  renderPatients();

  const exam = document.getElementById("examForm");
  if (exam) {
    const questions = [...exam.querySelectorAll(".question")];
    const result = document.getElementById("examResult");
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
      result.textContent = answered + "/" + questions.length + " answered · Score: " +
        score + "/" + questions.length +
        (score >= 5 ? " · Passed! Lesson complete." : " · Pass mark is 5/6. Review and retry.");
    });

    const retry = document.getElementById("retryExam");
    if (retry) retry.addEventListener("click", () => {
      exam.reset();
      questions.forEach(question => question.classList.remove("correct", "incorrect"));
      result.textContent = "0/" + questions.length + " answered";
    });
  }
})();