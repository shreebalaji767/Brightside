const challenges=[
{title:"Say hello to JavaScript",description:"Print a greeting in the output panel. Change the name to your own.",hint:"Use console.log(\"Your message here\"). Text needs quotation marks.",code:'console.log("Hello, JavaScript!");\nconsole.log("I am learning to code.");'},
{title:"Potato maths",description:"Create two number variables and print their sum, difference and product.",hint:"Use let or const to store the numbers. The operators are +, - and *.",code:'const potatoes = 12;\nconst bonusPotatoes = 8;\n\nconsole.log("Total:", potatoes + bonusPotatoes);\nconsole.log("Difference:", potatoes - bonusPotatoes);\nconsole.log("Potato multiplication:", potatoes * bonusPotatoes);'},
{title:"Build a patient card",description:"Create a patient object and print the patient's name and age.",hint:"An object uses curly braces and key: value pairs. Access properties with patient.name.",code:'const patient = {\n  name: "Amit",\n  age: 35,\n  city: "Hansi",\n  admitted: true\n};\n\nconsole.log("Patient:", patient.name);\nconsole.log("Age:", patient.age);'},
{title:"Even or odd?",description:"Use the remainder operator (%) to find out whether a number is even or odd. Try changing the number.",hint:"If number % 2 equals 0, it is even. Otherwise it is odd. For now, use an if/else statement.",code:'const number = 17;\n\nif (number % 2 === 0) {\n  console.log(number, "is even");\n} else {\n  console.log(number, "is odd");\n}'},
{title:"Explore an array",description:"Print the first and third names, then print how many names are in the list.",hint:"Array indexes start at zero. Use names[0], names[2] and names.length.",code:'const names = ["Amit", "Ravi", "Priya", "Neha"];\n\nconsole.log("First:", names[0]);\nconsole.log("Third:", names[2]);\nconsole.log("Total names:", names.length);'}
];
const editor=document.getElementById("codeEditor"),output=document.getElementById("output"),hintBox=document.getElementById("hintBox");
let selected=0;
function loadChallenge(index){selected=index;const c=challenges[index];document.querySelectorAll(".challenge").forEach((b,i)=>b.classList.toggle("active",i===index));document.getElementById("taskNumber").textContent="CHALLENGE 0"+(index+1);document.getElementById("taskTitle").textContent=c.title;document.getElementById("taskDescription").textContent=c.description;editor.value=c.code;hintBox.hidden=true;output.textContent="Challenge loaded. Press Run code ▶ when ready."}
document.querySelectorAll(".challenge").forEach(b=>b.addEventListener("click",()=>loadChallenge(Number(b.dataset.challenge))));
document.getElementById("hintButton").addEventListener("click",()=>{hintBox.textContent="💡 Hint: "+challenges[selected].hint;hintBox.hidden=!hintBox.hidden});
document.getElementById("resetButton").addEventListener("click",()=>{editor.value=challenges[selected].code;output.textContent="Starter code restored."});
document.getElementById("clearButton").addEventListener("click",()=>output.textContent="Output cleared.");
document.getElementById("runButton").addEventListener("click",()=>{
 output.textContent="Running…";
 const userCode=editor.value.replace(/<\/script/gi,"<\\/script");
 const payload=JSON.stringify(userCode);
 const frame=document.createElement("iframe");
 frame.setAttribute("sandbox","allow-scripts");frame.title="JavaScript code execution sandbox";
 frame.style.display="none";
 const runner='<!doctype html><html><body><script>const send=(type,value)=>parent.postMessage({practiceLab:true,type,value}, "*");const format=v=>{try{return typeof v==="string"?v:JSON.stringify(v)}catch(e){return String(v)}};console.log=(...a)=>send("log",a.map(format).join(" "));console.error=(...a)=>send("error",a.map(format).join(" "));window.onerror=(m)=>send("error",m);try{new Function('+payload+')()}catch(e){send("error",e.name+": "+e.message)}send("done","");<\/script></body></html>';
 const receive=e=>{if(e.source!==frame.contentWindow||!e.data||!e.data.practiceLab)return;if(e.data.type==="log")output.textContent+=(output.textContent==="Running…"?"":"\n")+e.data.value;if(e.data.type==="error")output.textContent+="\n❌ "+e.data.value;if(e.data.type==="done"&&output.textContent==="Running…")output.textContent="Code ran successfully. No console output yet — try adding console.log().";};
 window.addEventListener("message",receive);
 frame.onload=()=>{};document.body.appendChild(frame);frame.srcdoc=runner;
 setTimeout(()=>{window.removeEventListener("message",receive);frame.remove()},1200);
});
editor.addEventListener("keydown",e=>{if(e.key==="Tab"){e.preventDefault();const start=editor.selectionStart,end=editor.selectionEnd;editor.setRangeText("  ",start,end,"end")}if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();document.getElementById("runButton").click()}});
