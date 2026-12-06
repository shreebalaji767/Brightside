const $=id=>document.getElementById(id);
function add(a,b){return a+b}
function subtract(a,b){return a-b}
function multiply(a,b){return a*b}
function divide(a,b){if(b===0)return "Cannot divide by zero!";return a/b}
function runCalculator(){
 const a=Number($("calcA").value),b=Number($("calcB").value),op=$("calcOperation").value;
 if($("calcA").value.trim()===""||$("calcB").value.trim()===""||!Number.isFinite(a)||!Number.isFinite(b)){
  $("calcResult").textContent="Enter valid numbers";$("calcMessage").textContent="Both input fields need finite numbers.";return;
 }
 const operations={add,subtract,multiply,divide};
 const result=operations[op](a,b);
 $("calcResult").textContent=typeof result==="number"?String(Number(result.toPrecision(12))):result;
 $("calcMessage").textContent=op+"("+a+", "+b+") returned "+result+".";
}
["calcA","calcB","calcOperation"].forEach(id=>$(id).addEventListener("input",runCalculator));
$("resetCalculator").addEventListener("click",()=>{$("calcA").value=20;$("calcB").value=10;$("calcOperation").value="add";runCalculator()});
const form=$("examForm"),questions=[...document.querySelectorAll(".question")];
form.addEventListener("submit",event=>{event.preventDefault();let score=0,answered=0;questions.forEach(q=>{const chosen=q.querySelector("input:checked"),correct=!!chosen&&chosen.value===q.dataset.answer;q.classList.remove("correct","incorrect");q.classList.add("answered");if(chosen){answered++;if(correct)score++}q.classList.add(correct?"correct":"incorrect");q.querySelector(".explanation").textContent=(correct?"✓ Correct. ":"✗ Not quite. ")+q.dataset.explain});$("examResult").textContent="Your score: "+score+"/10 · "+answered+"/10 answered. "+(score===10?"Perfect score. Function wizard unlocked!":score>=7?"Great work. Lesson completed — review any missed explanations.":"Keep practising, review the explanations and try again.")});
$("retryExam").addEventListener("click",()=>{form.reset();questions.forEach(q=>{q.classList.remove("correct","incorrect","answered");q.querySelector(".explanation").textContent=""});$("examResult").textContent="The exam has been reset. Have another go!"});
runCalculator();