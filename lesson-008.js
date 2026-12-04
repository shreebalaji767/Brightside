(() => {
  let patients = ["Amit", "Riya", "Rahul"];
  const $ = id => document.getElementById(id);
  const display = () => {
    $("arrayDisplay").innerHTML = "";
    patients.forEach((name, index) => {
      const item = document.createElement("div");
      item.dataset.index = String(index);
      const label = document.createElement("b");
      label.textContent = "INDEX " + index;
      const value = document.createElement("strong");
      value.textContent = name;
      item.append(label, value);
      $("arrayDisplay").append(item);
    });
    $("arrayCount").textContent = patients.length + (patients.length === 1 ? " element" : " elements");
  };
  const message = text => { $("arrayMessage").textContent = text; };
  const inputName = () => $("patientInput").value.trim();
  $("pushPatient").addEventListener("click", () => {
    const name = inputName();
    if (!name) return message("Enter a patient name first. The array cannot add an invisible potato.");
    patients.push(name); $("patientInput").value = ""; display(); message(name + " added to the end with push().");
  });
  $("unshiftPatient").addEventListener("click", () => {
    const name = inputName();
    if (!name) return message("Enter a patient name first.");
    patients.unshift(name); $("patientInput").value = ""; display(); message(name + " added at the beginning with unshift().");
  });
  $("popPatient").addEventListener("click", () => {
    if (!patients.length) return message("The array is empty. Nothing to remove.");
    const removed = patients.pop(); display(); message(removed + " removed from the end with pop().");
  });
  $("shiftPatient").addEventListener("click", () => {
    if (!patients.length) return message("The array is empty. Nothing to remove.");
    const removed = patients.shift(); display(); message(removed + " removed from the beginning with shift().");
  });
  $("searchPatientButton").addEventListener("click", () => {
    const name = $("searchPatient").value.trim();
    if (!name) return message("Type a name to search.");
    const index = patients.indexOf(name);
    document.querySelectorAll("#arrayDisplay > div").forEach(el => el.classList.toggle("is-found", Number(el.dataset.index) === index));
    message(index === -1 ? name + " was not found (indexOf returned -1)." : name + " found at index " + index + ".");
  });
  $("searchPatient").addEventListener("keydown", e => { if (e.key === "Enter") $("searchPatientButton").click(); });
  $("patientInput").addEventListener("keydown", e => { if (e.key === "Enter") $("pushPatient").click(); });
  $("resetArray").addEventListener("click", () => { patients = ["Amit", "Riya", "Rahul"]; display(); message("Array reset to the original three patients."); });
  $("examForm").addEventListener("submit", event => {
    event.preventDefault();
    const questions = [...event.currentTarget.querySelectorAll(".question")];
    let score = 0, answered = 0;
    questions.forEach(q => {
      const selected = q.querySelector("input:checked");
      const explanation = q.querySelector(".explanation");
      if (selected) answered++;
      const correct = selected && selected.value === q.dataset.answer;
      if (correct) score++;
      q.classList.toggle("correct", !!correct);
      q.classList.toggle("incorrect", !!selected && !correct);
      explanation.textContent = (correct ? "✓ Correct. " : selected ? "✗ Not quite. " : "○ Not answered. ") + q.dataset.explain;
    });
    const result = $("examResult");
    result.textContent = score + "/10 correct · " + answered + "/10 answered · " + (score >= 7 ? "Excellent work — lesson passed!" : "Keep practising. You need 7/10 to pass.");
    result.classList.toggle("passed", score >= 7);
    result.classList.toggle("needs-work", score < 7);
  });
  $("retryExam").addEventListener("click", () => {
    $("examForm").reset();
    document.querySelectorAll(".question").forEach(q => { q.classList.remove("correct", "incorrect"); q.querySelector(".explanation").textContent = ""; });
    $("examResult").textContent = "0/10 answered"; $("examResult").className = "exam-result";
  });
  display();
})();