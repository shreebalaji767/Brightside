(() => {
  const $ = id => document.getElementById(id);
  const output = $("scopeOutput");
  const scenarios = {
    global: 'const hospital = "Potato Hospital";\nfunction reception() { console.log(hospital); }\nreception();\n\nOutput: Potato Hospital\nReason: inner function reads an outer binding.',
    local: 'function test() { const amount = 500; }\ntest();\nconsole.log(amount);\n\nResult: ReferenceError\nReason: amount exists only inside test(). Return it if outside code needs the value.',
    block: 'if (true) { let age = 45; }\nconsole.log(age);\n\nResult: ReferenceError\nReason: let is block-scoped.',
    var: 'if (true) { var age = 45; }\nconsole.log(age);\n\nOutput: 45\nReason: var is not block-scoped.',
    shadow: 'const price = 100;\nfunction calculate() { const price = 500; console.log(price); }\ncalculate();\nconsole.log(price);\n\nOutput: 500, then 100\nReason: inner price shadows outer price.',
    hoist: 'console.log(x);\nvar x = 100;\n\nOutput: undefined\nReason: var binding is initialized to undefined before execution; assignment occurs later.',
    tdz: 'console.log(age);\nlet age = 25;\n\nResult: ReferenceError\nReason: age is in its Temporal Dead Zone until initialization.',
    function: 'greet();\nfunction greet() { console.log("Welcome!"); }\n\nOutput: Welcome!\nReason: function declarations are initialized during scope setup.'
  };
  $("runScopeLab").addEventListener("click", () => {
    output.textContent = scenarios[$("scopeScenario").value] || "Choose a scenario.";
  });
  $("calculateDiscount").addEventListener("click", () => {
    const price = Number($("discountPrice").value);
    const rate = Number($("discountRate").value);
    if (!Number.isFinite(price) || !Number.isFinite(rate) || price < 0 || rate < 0 || rate > 100) {
      $("discountOutput").textContent = "Enter a valid non-negative price and a discount from 0 to 100%.";
      return;
    }
    const discount = price * rate / 100;
    $("discountOutput").textContent = "Discount: ₹" + discount.toFixed(2) + "\nFinal price: ₹" + (price - discount).toFixed(2);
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
    $("examResult").textContent = answered + "/5 answered · Score: " + score + "/5" + (score >= 4 ? " · Passed! Lesson complete." : " · You need 4/5 to pass. Review and retry.");
  });
  $("retryExam").addEventListener("click", () => {
    exam.reset();
    questions.forEach(question => question.classList.remove("correct", "incorrect"));
    $("examResult").textContent = "0/5 answered";
  });
})();