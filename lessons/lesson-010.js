(() => {
  const $ = id => document.getElementById(id);

  // DOM playground
  const heading = $("playHeading");
  const countOutput = $("playCount");
  const feedback = $("playFeedback");
  let count = 0;
  let headingVisible = true;

  $("playCountUp")?.addEventListener("click", () => {
    count += 1;
    countOutput.textContent = count;
    feedback.textContent = "Click received. Count increased to " + count + ".";
  });

  $("playCountReset")?.addEventListener("click", () => {
    count = 0;
    countOutput.textContent = count;
    feedback.textContent = "Counter reset to zero. Fresh potato.";
  });

  $("applyHeading")?.addEventListener("click", () => {
    const nextText = $("headingText").value.trim();
    heading.textContent = nextText || "A heading needs some words!";
    heading.style.color = $("headingColour").value;
    feedback.textContent = "Heading updated using textContent and style.color.";
  });

  $("headingText")?.addEventListener("input", event => {
    heading.textContent = event.currentTarget.value || "Your heading will appear here.";
  });

  $("headingColour")?.addEventListener("change", event => {
    heading.style.color = event.currentTarget.value;
    feedback.textContent = "Heading colour changed.";
  });

  $("toggleHeading")?.addEventListener("click", event => {
    headingVisible = !headingVisible;
    heading.hidden = !headingVisible;
    event.currentTarget.textContent = headingVisible ? "Hide heading" : "Show heading";
    feedback.textContent = headingVisible ? "Heading is visible." : "Heading hidden. It has not left the hospital.";
  });

  // Ten-question exam with explanations
  const exam = $("examForm");
  const result = $("examResult");
  if (exam && result) {
    exam.addEventListener("change", () => {
      const answered = exam.querySelectorAll(".question input:checked").length;
      result.textContent = answered + "/10 answered";
    });

    exam.addEventListener("submit", event => {
      event.preventDefault();
      const questions = [...exam.querySelectorAll(".question")];
      let score = 0;
      questions.forEach(question => {
        const selected = question.querySelector("input:checked");
        const correct = selected?.value === question.dataset.answer;
        if (correct) score += 1;
        question.classList.toggle("correct", !!selected && correct);
        question.classList.toggle("incorrect", !!selected && !correct);
        const explanation = question.querySelector(".explanation");
        if (explanation) explanation.hidden = false;
      });
      const answered = exam.querySelectorAll(".question input:checked").length;
      result.textContent = "Score: " + score + "/10 · " + answered + "/10 answered. " +
        (score >= 7 ? "Excellent work — lesson passed!" : "Keep practising. Aim for at least 7/10.");
      result.classList.toggle("passed", score >= 7);
      if (score >= 7 && window.AcademyProgress) {
        const state = window.AcademyProgress.get();
        state.lessons = state.lessons || {};
        state.lessons["10"] = {done:true, score, total:10, at:new Date().toISOString(), source:"exam"};
        try { localStorage.setItem("jsu_academy_v1", JSON.stringify(state)); } catch {}
        const status = document.getElementById("lessonProgressState");
        if (status) status.textContent = "Lesson 010 completed · exam passed (" + score + "/10)";
      }
    });

    $("retryExam")?.addEventListener("click", () => {
      exam.reset();
      exam.querySelectorAll(".question").forEach(question => {
        question.classList.remove("correct","incorrect");
        const explanation = question.querySelector(".explanation");
        if (explanation) explanation.hidden = true;
      });
      result.textContent = "0/10 answered";
      result.classList.remove("passed");
    });
  }
})();