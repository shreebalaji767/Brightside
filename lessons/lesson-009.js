(() => {
 const $ = id => document.getElementById(id);
 const choices = $("dotChoices");
 if (choices) choices.addEventListener("click", event => {
  const button = event.target.closest("button[data-answer]");
  if (!button) return;
  choices.querySelectorAll("button").forEach(item => item.classList.remove("correct","incorrect"));
  const correct = button.dataset.answer === "right";
  button.classList.add(correct ? "correct" : "incorrect");
  $("dotFeedback").textContent = correct ? "Correct! hospital.beds is 50. beds is the label; 50 is its value." : "Not quite. beds is the property key, and its value is 50. Try again!";
 });
 const fieldIds = ["objName","objAge","objDepartment","objBill"];
 const readObject = () => {
  const ageRaw = $("objAge").value.trim(), billRaw = $("objBill").value.trim();
  return {name:$("objName").value.trim(),age:ageRaw === "" ? NaN : Number(ageRaw),department:$("objDepartment").value,bill:billRaw === "" ? NaN : Number(billRaw)};
 };
 const valid = p => p.name.length > 0 && Number.isInteger(p.age) && p.age >= 0 && p.age <= 125 && Number.isFinite(p.bill) && p.bill >= 0;
 const update = () => {
  const p = readObject(), okay = valid(p);
  $("objectPreview").textContent = JSON.stringify({name:p.name || "(required)",age:Number.isFinite(p.age) ? p.age : "Invalid number",department:p.department,bill:Number.isFinite(p.bill) ? p.bill : "Invalid number"},null,2);
  $("objectStatus").textContent = okay ? "Valid demo record. Your object is ready." : "Check the name, age (0–125) and non-negative bill.";
  const key = $("propertySelect").value;
  $("propertyOutput").textContent = okay ? String(p[key]) : "Fix the fields to inspect a valid object.";
  $("billDisplay").textContent = Number.isFinite(p.bill) ? "₹" + p.bill.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}) : "—";
  $("objectCopy").disabled = !okay;
 };
 fieldIds.forEach(id => $(id).addEventListener("input",update));
 $("propertySelect").addEventListener("change",update);
 $("objectReset").addEventListener("click",() => {$("objName").value="Rahul";$("objAge").value="35";$("objDepartment").value="Medicine";$("objBill").value="500";update();});
 $("objectCopy").addEventListener("click",async () => {
  const p=readObject(); if(!valid(p)) return;
  try { await navigator.clipboard.writeText(JSON.stringify(p,null,2)); $("objectStatus").textContent="JSON copied to clipboard."; }
  catch { $("objectStatus").textContent="Clipboard access was blocked. Copy the preview manually."; }
 });
 update();
 const form=$("examForm");
 if(form){
  form.addEventListener("change",()=>{$("examResult").textContent=form.querySelectorAll(".question input:checked").length+"/10 answered";});
  form.addEventListener("submit",event=>{
   event.preventDefault();
   const questions=[...form.querySelectorAll(".question")],answered=questions.filter(q=>q.querySelector("input:checked")).length;
   if(answered<questions.length){$("examResult").textContent=answered+"/10 answered. Complete every question before submitting.";const missing=questions.find(q=>!q.querySelector("input:checked"));if(missing)missing.scrollIntoView({behavior:"smooth",block:"center"});return;}
   let score=0;
   questions.forEach(q=>{const correct=q.querySelector("input:checked").value===q.dataset.answer;if(correct)score++;q.classList.toggle("correct",correct);q.classList.toggle("incorrect",!correct);q.classList.add("answered");});
   const passed=score>=7;
   $("examResult").textContent="Your score: "+score+"/10 — "+(passed?"PASSED! Lesson 009 completed. Excellent work!":"Not passed yet. Review the explanations and try again.");
   if(passed&&window.AcademyProgress)window.AcademyProgress.markChallenge("lesson-009-exam");
  });
  $("retryExam").addEventListener("click",()=>{form.reset();form.querySelectorAll(".question").forEach(q=>q.classList.remove("correct","incorrect","answered"));$("examResult").textContent="0/10 answered";$("exam").scrollIntoView({behavior:"smooth",block:"start"});});
 }
})();