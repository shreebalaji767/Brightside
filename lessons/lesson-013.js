(() => {
const $ = id => document.getElementById(id);
const money = paise => "₹" + (paise / 100).toLocaleString("en-IN", {minimumFractionDigits:2, maximumFractionDigits:2});
const dice = $("rollDice");
dice.addEventListener("click", () => { $("diceResult").textContent = "You rolled: " + (Math.floor(Math.random() * 6) + 1); });

function calculate(first, second, operation) {
  if (!Number.isFinite(first) || !Number.isFinite(second)) return "Please enter valid numbers.";
  switch (operation) {
    case "add": return first + second;
    case "subtract": return first - second;
    case "multiply": return first * second;
    case "divide": return second === 0 ? "Cannot divide by zero." : first / second;
    case "percentage": return first * second / 100;
    case "power": return first ** second;
    case "remainder": return second === 0 ? "Cannot calculate remainder with zero." : first % second;
    default: return "Unknown operation.";
  }
}
$("calculateButton").addEventListener("click", () => {
  const firstText = $("calcFirst").value, secondText = $("calcSecond").value;
  if (firstText.trim() === "" || secondText.trim() === "") { $("calcResult").textContent = "Please fill in both numbers."; return; }
  const answer = calculate(Number(firstText), Number(secondText), $("calcOperation").value);
  $("calcResult").textContent = "Result: " + answer;
});

const billingInputs = ["consultation","registration","laboratory","medicines","discountPercent"];
function updateBill() {
  const values = billingInputs.map(id => Number($(id).value));
  const [consultation, registration, laboratory, medicines, discountPercent] = values;
  const validAmounts = values.slice(0,4).every(value => Number.isFinite(value) && value >= 0 && Number.isSafeInteger(Math.round(value * 100)));
  if (billingInputs.some(id => $(id).value.trim() === "") || !validAmounts || !Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
    $("billError").textContent = "Enter non-negative service amounts and a discount between 0% and 100%.";
    return;
  }
  const subtotalPaise = [consultation,registration,laboratory,medicines].reduce((sum,value)=>sum+Math.round(value*100),0);
  const discountPaise = Math.round(subtotalPaise * discountPercent / 100);
  $("billSubtotal").textContent = money(subtotalPaise);
  $("billDiscount").textContent = "−" + money(discountPaise);
  $("billFinal").textContent = money(subtotalPaise-discountPaise);
  $("billError").textContent = "Demo calculation only · fictional amounts";
}
billingInputs.forEach(id => $(id).addEventListener("input", updateBill));
updateBill();

function updateMathLab() {
  const raw = $("mathNumber").value;
  if (raw.trim() === "" || !Number.isFinite(Number(raw))) {
    ["roundResult","floorResult","ceilResult","absResult","sqrtResult"].forEach(id => $(id).textContent = "—");
    return;
  }
  const value = Number(raw);
  $("roundResult").textContent = String(Math.round(value));
  $("floorResult").textContent = String(Math.floor(value));
  $("ceilResult").textContent = String(Math.ceil(value));
  $("absResult").textContent = String(Math.abs(value));
  $("sqrtResult").textContent = value < 0 ? "Not a real number" : String(Math.sqrt(value));
}
$("mathNumber").addEventListener("input", updateMathLab);
$("randomButton").addEventListener("click", () => {
  const minText=$("randomMin").value,maxText=$("randomMax").value,min=Number(minText),max=Number(maxText);
  if(minText.trim()===""||maxText.trim()===""||!Number.isSafeInteger(min)||!Number.isSafeInteger(max)||min>max){$("randomResult").textContent="Enter whole-number limits with minimum ≤ maximum.";return;}
  $("randomResult").textContent="Random integer: "+(Math.floor(Math.random()*(max-min+1))+min);
});
const explanations=[
  "JavaScript's ordinary numeric type is number, including decimals.",
  "10 divided by 3 leaves a remainder of 1.",
  "The ** operator performs exponentiation. ^ is bitwise XOR.",
  "floor() rounds toward negative infinity, so 4.9 becomes 4.",
  "ceil() rounds toward positive infinity, so 4.1 becomes 5.",
  "The square root of 81 is 9 because 9 × 9 = 81.",
  "Number('hello') cannot produce a numeric value, so it returns NaN.",
  "parseInt() reads the integer prefix and discards the decimal portion.",
  "20/100 × 500 = 100.",
  "Math.random() returns a value from 0 inclusive up to 1 exclusive.",
  "Binary floating-point cannot represent every decimal fraction exactly.",
  "toFixed(2) formats the value as a string with two digits after the decimal."
];
const form=$("examForm");
form.addEventListener("submit",event=>{
  event.preventDefault();
  const questions=[...form.querySelectorAll(".question")];
  let score=0,answered=0;
  questions.forEach((q,i)=>{
    const selected=q.querySelector("input:checked"),correct=!!selected&&selected.value===q.dataset.answer;
    if(selected)answered++; if(correct)score++;
    q.classList.toggle("correct",correct);q.classList.toggle("incorrect",!!selected&&!correct);
    let note=q.querySelector(".explanation");
    if(!note){note=document.createElement("p");note.className="explanation";q.appendChild(note);}
    note.textContent=explanations[i];note.hidden=!selected;
  });
  const percent=Math.round(score/questions.length*100);
  $("examResult").textContent=answered<questions.length?"Answered "+answered+"/"+questions.length+" · Current score "+score+"/"+questions.length+" ("+percent+"%). Answer all questions and submit again.":"Score: "+score+"/"+questions.length+" ("+percent+"%). "+(score>=9?"Excellent — lesson passed!":"Keep practising. You need 9/12 to pass.");
});
$("retryExam").addEventListener("click",()=>{
  form.reset();form.querySelectorAll(".question").forEach(q=>{q.classList.remove("correct","incorrect");q.querySelector(".explanation")?.remove();});
  $("examResult").textContent="0/12 answered";
});
updateMathLab();
})();