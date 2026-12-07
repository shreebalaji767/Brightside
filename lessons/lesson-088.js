(() => {
  const ids = ["slope", "intercept", "input", "actual"];
  const get = id => document.getElementById("ml-" + id);
  const fmt = value => Number(value).toFixed(2);
  function updateCalculator() {
    const [m, b, x, y] = ids.map(id => Number(get(id).value));
    const prediction = m * x + b;
    ids.forEach(id => document.getElementById("ml-" + id + "-value").textContent = get(id).value);
    document.getElementById("ml-equation").textContent = "y = " + m + "x " + (b < 0 ? "− " + Math.abs(b) : "+ " + b);
    document.getElementById("ml-prediction").textContent = fmt(prediction);
    document.getElementById("ml-absolute").textContent = fmt(Math.abs(y - prediction));
    document.getElementById("ml-squared").textContent = fmt((y - prediction) ** 2);
  }
  ids.forEach(id => get(id)?.addEventListener("input", updateCalculator));
  document.getElementById("ml-reset")?.addEventListener("click", () => {
    [8, 20, 4, 60].forEach((value, index) => { get(ids[index]).value = value; });
    updateCalculator();
  });
  const quiz = document.getElementById("ml-quiz");
  const questions = [...document.querySelectorAll("#ml-quiz .question")];
  function updateProgress() {
    const answered = questions.filter((q, i) => quiz.querySelector('input[name="q' + (i + 1) + '"]:checked')).length;
    document.getElementById("ml-quiz-progress").textContent = answered + "/8 answered";
  }
  quiz?.addEventListener("change", updateProgress);
  quiz?.addEventListener("submit", event => {
    event.preventDefault();
    let score = 0, answered = 0;
    questions.forEach((q, i) => {
      const selected = quiz.querySelector('input[name="q' + (i + 1) + '"]:checked');
      if (selected) {
        answered++;
        if (Number(selected.value) === Number(q.dataset.answer)) score++;
      }
    });
    const result = document.getElementById("ml-quiz-result");
    if (answered < questions.length) {
      result.textContent = "Please answer all 8 questions. You have answered " + answered + ".";
      return;
    }
    result.textContent = "Your score: " + score + "/8 (" + Math.round(score / 8 * 100) + "%)." + (score >= 6 ? " Lesson passed — excellent work!" : " Review the explanations and try again.");
  });
  updateCalculator();
})();