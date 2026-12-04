(() => {
  const $ = id => document.getElementById(id);
  const patients = [
    { id: 101, name: "Mr. Potato", age: 45, bill: 1500 },
    { id: 102, name: "Mrs. Tomato", age: 12, bill: 500 },
    { id: 103, name: "Mr. Onion", age: 60, bill: 2500 },
    { id: 104, name: "Ms. Carrot", age: 25, bill: 1000 },
    { id: 105, name: "Dr. Cabbage", age: 35, bill: 800 }
  ];
  const renderPatients = list => {
    const target = $("patientResults");
    target.replaceChildren();
    if (!list.length) {
      const empty = document.createElement("p");
      empty.textContent = "No matching demo patients. The potato detective found nobody.";
      target.append(empty);
    }
    list.forEach(patient => {
      const card = document.createElement("article");
      card.className = "patient-row";
      const name = document.createElement("b");
      name.textContent = patient.name;
      const details = document.createElement("span");
      details.textContent = "ID " + patient.id + " · Age " + patient.age + " · Bill ₹" + patient.bill;
      card.append(name, details);
      target.append(card);
    });
    const total = list.reduce((sum, patient) => sum + patient.bill, 0);
    $("patientTotal").textContent = "Patients shown: " + list.length + " · Total: ₹" + total.toLocaleString("en-IN");
  };
  $("patientSearch").addEventListener("input", () => {
    const term = $("patientSearch").value.trim().toLowerCase();
    renderPatients(patients.filter(patient => patient.name.toLowerCase().includes(term)));
  });
  $("showAdultPatients").addEventListener("click", () => {
    $("patientSearch").value = "";
    renderPatients(patients.filter(patient => patient.age >= 18));
  });
  $("showAllPatients").addEventListener("click", () => {
    $("patientSearch").value = "";
    renderPatients(patients);
  });
  renderPatients(patients);

  $("runArrayLab").addEventListener("click", () => {
    const method = $("arrayOperation").value;
    let result;
    if (method === "forEach") {
      const names = [];
      patients.forEach(patient => names.push(patient.name));
      result = "forEach callback ran for each patient:\n" + names.join("\n") + "\nReturn value: undefined";
    } else if (method === "map") {
      result = JSON.stringify(patients.map(patient => patient.name.toUpperCase()), null, 2);
    } else if (method === "filter") {
      result = JSON.stringify(patients.filter(patient => patient.age >= 18), null, 2);
    } else if (method === "find") {
      result = JSON.stringify(patients.find(patient => patient.age >= 18), null, 2);
    } else {
      result = "Total bill: ₹" + patients.reduce((sum, patient) => sum + patient.bill, 0).toLocaleString("en-IN");
    }
    $("arrayOutput").textContent = result;
  });

  const operations = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => b === 0 ? "Cannot divide by zero." : a / b
  };
  $("runCallbackCalc").addEventListener("click", () => {
    const a = Number($("calcA").value), b = Number($("calcB").value);
    const operationName = $("calcOperation").value;
    const result = operations[operationName](a, b);
    $("callbackCalcOutput").textContent = "Higher-order calculate(a, b, callback) passed the " + operationName + " callback.\nResult: " + result;
  });

  $("runTimingDemo").addEventListener("click", () => {
    const output = $("timingOutput");
    output.textContent = "1 · Registration started\n";
    setTimeout(() => { output.textContent += "3 · Registration completed (timer callback)\n"; }, 1200);
    output.textContent += "2 · Doctor notified (synchronous line)\n";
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
    $("examResult").textContent = answered + "/6 answered · Score: " + score + "/6" + (score >= 5 ? " · Passed! Lesson complete." : " · Pass mark is 5/6. Review and retry.");
  });
  $("retryExam").addEventListener("click", () => {
    exam.reset();
    questions.forEach(question => question.classList.remove("correct", "incorrect"));
    $("examResult").textContent = "0/6 answered";
  });
})();