(() => {
  const $ = id => document.getElementById(id);
  const cleanName = name => name.trim().replace(/\s+/g, " ");
  const normalizeEmail = email => email.trim().toLowerCase();

  const form = $("patientForm");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const output = $("registrationResult");
    try {
      const name = cleanName($("patientName").value);
      const email = normalizeEmail($("patientEmail").value);
      if (!name) throw new Error("Patient name is required.");
      if (name.length < 2) throw new Error("Name must contain at least 2 characters.");
      if (name.length > 100) throw new Error("Name is too long.");
      if (!email) throw new Error("Email address is required.");
      if (email.length > 254) throw new Error("Email address is too long.");
      const basicEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!basicEmailPattern.test(email)) throw new Error("Enter a valid-looking email address.");
      output.textContent = "REGISTRATION INPUT CHECK PASSED\n\nPatient name: " + name +
        "\nEmail: " + email + "\nStatus: Ready for server-side processing\n\nNote: This demo does not verify email ownership.";
    } catch (error) {
      output.textContent = "Registration error: " + error.message;
    }
  });
  form.addEventListener("reset", () => {
    $("registrationResult").textContent = "No registration submitted.";
  });

  $("runStringLab").addEventListener("click", () => {
    const value = $("stringInput").value;
    const method = $("stringMethod").value;
    let result;
    switch (method) {
      case "trim": result = value.trim(); break;
      case "trimStart": result = value.trimStart(); break;
      case "trimEnd": result = value.trimEnd(); break;
      case "upper": result = value.toUpperCase(); break;
      case "lower": result = value.toLowerCase(); break;
      case "slice": result = value.slice(0, 5); break;
      case "replace": result = value.replace("JavaScript", "JS"); break;
      case "replaceAll": result = value.replaceAll("a", "@"); break;
      case "split": result = JSON.stringify(value.split(" ")); break;
      case "length": result = String(value.length) + " UTF-16 code units"; break;
      case "repeat": result = value.repeat(2); break;
      default: result = value;
    }
    $("stringResult").textContent = result;
    $("stringHint").textContent = "Method: " + $("stringMethod").selectedOptions[0].textContent +
      " · Original input is unchanged.";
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
    const passed = score >= 7;
    $("examResult").textContent = answered + "/10 answered · Score: " + score +
      "/10" + (passed ? " · Passed! Lesson complete." : " · Review the lesson and try again.");
  });
  $("retryExam").addEventListener("click", () => {
    exam.reset();
    questions.forEach(question => question.classList.remove("correct", "incorrect"));
    $("examResult").textContent = "0/10 answered";
  });
})();