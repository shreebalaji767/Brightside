(() => {
  const $ = id => document.getElementById(id);
  const money = paise => "₹" + (paise / 100).toFixed(2);
  const roundInput = $("roundInput");
  function updateRounding() {
    const value = Number(roundInput.value);
    $("roundValue").textContent = value.toFixed(1);
    $("floorOutput").textContent = Math.floor(value);
    $("roundOutput").textContent = Math.round(value);
    $("ceilOutput").textContent = Math.ceil(value);
  }
  roundInput.addEventListener("input", updateRounding);
  updateRounding();

  $("generateRandom").addEventListener("click", () => {
    const min = Number($("randomMin").value);
    const max = Number($("randomMax").value);
    const result = $("randomResult"), hint = $("randomHint");
    if ($("randomMin").value.trim() === "" || $("randomMax").value.trim() === "" ||
        !Number.isSafeInteger(min) || !Number.isSafeInteger(max)) {
      result.textContent = "Enter two whole numbers within the safe integer range.";
      hint.textContent = "Both fields are required."; return;
    }
    if (min > max) {
      result.textContent = "Minimum cannot be greater than maximum.";
      hint.textContent = "Swap the values and try again."; return;
    }
    result.textContent = randomInteger(min, max);
    hint.textContent = "Generated an integer from " + min + " through " + max + ".";
  });
  function randomInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  $("calculateBill").addEventListener("click", () => {
    const amountText = $("billAmount").value;
    const discountText = $("billDiscount").value;
    const taxText = $("billTax").value;
    const output = $("billResult");
    try {
      if ([amountText, discountText, taxText].some(value => value.trim() === "")) {
        throw new Error("Complete all three fields.");
      }
      const amount = Number(amountText), discountRate = Number(discountText), taxRate = Number(taxText);
      if (!Number.isFinite(amount) || amount < 0 || amount > Number.MAX_SAFE_INTEGER / 100)
        throw new RangeError("Amount must be a valid non-negative rupee value.");
      if (!Number.isFinite(discountRate) || discountRate < 0 || discountRate > 100)
        throw new RangeError("Discount must be between 0 and 100.");
      if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 100)
        throw new RangeError("Tax must be between 0 and 100.");
      const subtotal = Math.round(amount * 100);
      const discount = Math.round(subtotal * discountRate / 100);
      const afterDiscount = subtotal - discount;
      const tax = Math.round(afterDiscount * taxRate / 100);
      const total = afterDiscount + tax;
      output.innerHTML = [
        ["Subtotal", money(subtotal)],
        ["Discount (" + discountRate + "%)", "−" + money(discount)],
        ["After discount", money(afterDiscount)],
        ["Tax (" + taxRate + "%)", money(tax)],
        ["Final total", money(total)]
      ].map((row, i) => '<div class="' + (i === 4 ? "total" : "") + '"><span>' + row[0] + '</span><b>' + row[1] + '</b></div>').join("");
    } catch (error) {
      output.textContent = error.name + ": " + error.message;
    }
  });

  const form = $("examForm");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const questions = [...form.querySelectorAll(".question")];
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
    const passed = score / questions.length >= 0.7;
    $("examResult").textContent = answered + "/" + questions.length + " answered · Score: " + score + "/" + questions.length +
      (passed ? " · Passed! Lesson complete." : " · Review the explanations and try again.");
  });
  $("retryExam").addEventListener("click", () => {
    form.reset();
    form.querySelectorAll(".question").forEach(q => q.classList.remove("correct", "incorrect"));
    $("examResult").textContent = "0/10 answered";
  });
})();