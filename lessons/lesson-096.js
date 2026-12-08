(() => {
"use strict";
const $ = id => document.getElementById(id);
const factorial = n => { let r=1n; for(let i=2n;i<=BigInt(n);i++) r*=i; return r; };
function combinations(n,r) {
 if(!Number.isInteger(n)||!Number.isInteger(r)||n<0||r<0||r>n||n>170) throw new Error("Use integers with 0 ≤ r ≤ n ≤ 170.");
 r=Math.min(r,n-r); let result=1n;
 for(let i=1;i<=r;i++) result=result*BigInt(n-r+i)/BigInt(i);
 return result;
}
function updateCombination() {
 const n=Number($("combN").value),r=Number($("combR").value);
 try { const value=combinations(n,r); $("combResult").textContent=value.toString(); $("combMessage").textContent="C("+n+", "+r+") = "+value.toString()+" possible selections."; }
 catch(e){ $("combResult").textContent="—"; $("combMessage").textContent=e.message; }
}
["combN","combR"].forEach(id=>$(id).addEventListener("input",updateCombination));
function analyze() {
 const raw=$("latencyData").value.split(",").map(x=>x.trim()).filter(Boolean);
 const values=raw.map(Number);
 if(!values.length||values.some(x=>!Number.isFinite(x)||x<0)){ $("latMessage").textContent="Enter one or more finite, non-negative numbers separated by commas."; return; }
 const sorted=[...values].sort((a,b)=>a-b),mean=values.reduce((s,x)=>s+x,0)/values.length;
 const mid=Math.floor(sorted.length/2),median=sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2;
 const variance=values.reduce((s,x)=>s+(x-mean)**2,0)/values.length;
 const slow=values.filter(x=>x>300).length/values.length*100;
 $("latMean").textContent=mean.toFixed(2)+" ms"; $("latMedian").textContent=median.toFixed(2)+" ms";
 $("latMax").textContent=Math.max(...values).toFixed(2)+" ms"; $("latStd").textContent=Math.sqrt(variance).toFixed(2)+" ms";
 $("latSlow").textContent=slow.toFixed(1)+"%"; $("latMessage").textContent=values.length+" observations analyzed using population standard deviation.";
}
$("analyzeLatency").addEventListener("click",analyze);
function updateVector(){const x=Number($("vecX").value),y=Number($("vecY").value);$("vecResult").textContent=Number.isFinite(x)&&Number.isFinite(y)?Math.hypot(x,y).toFixed(3):"Enter valid numbers";}
["vecX","vecY"].forEach(id=>$(id).addEventListener("input",updateVector));
function updateProbability(){const p=Number($("successProb").value);$("probLabel").textContent=p+"%";$("failureResult").textContent=(100-p).toFixed(1)+"%";}
$("successProb").addEventListener("input",updateProbability);
function updateFactorial(){const n=Number($("factN").value);if(!Number.isInteger(n)||n<0||n>170){$("factResult").textContent="Use an integer from 0 to 170";return;}$("factResult").textContent=factorial(n).toString();}
$("factN").addEventListener("input",updateFactorial);
const form=$("examForm");
form.addEventListener("submit",event=>{
 event.preventDefault();const questions=[...form.querySelectorAll(".question")];let answered=0,score=0;
 questions.forEach(q=>{const selected=q.querySelector("input:checked");if(selected){answered++;if(selected.value===q.dataset.answer)score++;}});
 if(answered<questions.length){$("examResult").textContent=answered+" / "+questions.length+" answered. Please answer every question.";return;}
 $("examResult").textContent="Your score: "+score+" / "+questions.length+". "+(score>=7?"Lesson 096 completed — excellent work!":"Review the lesson and try again. You need at least 7 / 10.");
 if(score>=7&&window.AcademyProgress)window.AcademyProgress.markLesson("096",{score,total:questions.length});
});
updateCombination();updateVector();updateProbability();updateFactorial();analyze();
})();