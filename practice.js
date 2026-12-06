const challenges=[
{title:"Say hello to JavaScript",description:"Print a greeting in the output panel. Change the name to your own.",hint:'Use console.log("Your message here"). Text needs quotation marks.',code:'console.log("Hello, JavaScript!");\nconsole.log("I am learning to code.");',check:o=>o.some(x=>x.includes("Hello, JavaScript"))&&o.some(x=>x.includes("learning to code"))},
{title:"Potato maths",description:"Create two number variables and print their sum, difference and product.",hint:"Use let or const to store the numbers. The operators are +, - and *.",code:'const potatoes = 12;\nconst bonusPotatoes = 8;\n\nconsole.log("Total:", potatoes + bonusPotatoes);\nconsole.log("Difference:", potatoes - bonusPotatoes);\nconsole.log("Potato multiplication:", potatoes * bonusPotatoes);',check:o=>o.some(x=>/Total:\s*20\b/.test(x))&&o.some(x=>/Difference:\s*4\b/.test(x))&&o.some(x=>/Potato multiplication:\s*96\b/.test(x))},
{title:"Build a patient card",description:"Create a patient object and print the patient's name and age.",hint:"An object uses curly braces and key: value pairs. Access properties with patient.name.",code:'const patient = {\n  name: "Amit",\n  age: 35,\n  city: "Hansi",\n  admitted: true\n};\n\nconsole.log("Patient:", patient.name);\nconsole.log("Age:", patient.age);',check:o=>o.some(x=>x.includes("Patient: Amit"))&&o.some(x=>/Age:\s*35\b/.test(x))},
{title:"Even or odd?",description:"Use the remainder operator (%) to find out whether a number is even or odd. Try changing the number.",hint:"If number % 2 equals 0, it is even. Otherwise it is odd. Use if/else.",code:'const number = 17;\n\nif (number % 2 === 0) {\n  console.log(number, "is even");\n} else {\n  console.log(number, "is odd");\n}',check:o=>o.some(x=>/\bis (even|odd)\b/.test(x))},
{title:"Explore an array",description:"Print the first and third names, then print how many names are in the list.",hint:"Array indexes start at zero. Use names[0], names[2] and names.length.",code:'const names = ["Amit", "Ravi", "Priya", "Neha"];\n\nconsole.log("First:", names[0]);\nconsole.log("Third:", names[2]);\nconsole.log("Total names:", names.length);',check:o=>o.some(x=>x.includes("First: Amit"))&&o.some(x=>x.includes("Third: Priya"))&&o.some(x=>/Total names:\s*4\b/.test(x))}
];

const editor=document.getElementById("codeEditor");
const output=document.getElementById("output");
const hintBox=document.getElementById("hintBox");
const challengeResult=document.getElementById("challengeResult");
let selected=0,runId=0,currentFrame=null,currentTimer=null,currentHandler=null;
const draftKey="jsu_practice_drafts_v1";

const getDrafts=()=>{
  try {
    const value=JSON.parse(localStorage.getItem(draftKey)||"{}");
    return value && typeof value==="object" && !Array.isArray(value) ? value : {};
  } catch { return {}; }
};
const saveDraft=()=>{
  if(!editor)return;
  const drafts=getDrafts();
  drafts[selected]=editor.value;
  try { localStorage.setItem(draftKey,JSON.stringify(drafts)); } catch {}
};

function stopCurrentRun(){
  if(currentTimer)clearTimeout(currentTimer);
  if(currentHandler)window.removeEventListener("message",currentHandler);
  if(currentFrame)currentFrame.remove();
  currentTimer=null;
  currentHandler=null;
  currentFrame=null;
}

function refreshSaved(){
  const list=document.getElementById("savedExerciseList");
  if(!list||!window.AcademyProgress)return;
  const saved=window.AcademyProgress.get().saved||[];
  list.replaceChildren();
  if(!saved.length){
    list.textContent="No saved exercises yet. Use “Save exercise” to keep your code.";
    return;
  }
  saved.forEach(item=>{
    const row=document.createElement("div");
    row.className="saved-exercise-item";
    const label=document.createElement("span");
    const title=document.createElement("b");
    title.textContent=item.title;
    label.title=String(item.code||"").slice(0,160);
    label.append(title);
    const actions=document.createElement("div");
    actions.className="saved-exercise-actions";
    const open=document.createElement("button");
    open.type="button";
    open.textContent="Open";
    open.addEventListener("click",()=>{
      editor.value=item.code;
      document.getElementById("taskTitle").textContent=item.title;
      document.getElementById("taskDescription").textContent="Saved exercise loaded. Edit it and press Run code.";
      challengeResult.textContent="Saved code loaded. Run it to test your work.";
    });
    const remove=document.createElement("button");
    remove.type="button";
    remove.textContent="Delete";
    remove.addEventListener("click",()=>{
      window.AcademyProgress.deleteExercise(item.id);
      refreshSaved();
    });
    actions.append(open,remove);
    row.append(label,actions);
    list.append(row);
  });
}

function loadChallenge(index){
  if(!Number.isInteger(index)||!challenges[index])return;
  saveDraft();
  stopCurrentRun();
  selected=index;
  const challenge=challenges[index];
  const draft=getDrafts()[index];
  document.querySelectorAll(".challenge").forEach((button,i)=>{
    button.classList.toggle("active",i===index);
    button.classList.toggle("completed",!!window.AcademyProgress?.get().challenges?.[i]);
  });
  document.getElementById("taskNumber").textContent="CHALLENGE 0"+(index+1);
  document.getElementById("taskTitle").textContent=challenge.title;
  document.getElementById("taskDescription").textContent=challenge.description;
  editor.value=typeof draft==="string"?draft:challenge.code;
  hintBox.hidden=true;
  challengeResult.className="challenge-result";
  challengeResult.textContent=window.AcademyProgress?.get().challenges?.[index]
    ?"✓ Challenge previously completed. Run again to improve your code."
    :"Automatic checker: complete the task, then run your code to test it.";
  output.textContent="Challenge loaded. Press Run code ▶ when ready.";
}

document.querySelectorAll(".challenge").forEach(button=>
  button.addEventListener("click",()=>loadChallenge(Number(button.dataset.challenge)))
);
document.getElementById("hintButton").addEventListener("click",()=>{
  hintBox.textContent="💡 Hint: "+challenges[selected].hint;
  hintBox.hidden=!hintBox.hidden;
});
document.getElementById("resetButton").addEventListener("click",()=>{
  editor.value=challenges[selected].code;
  saveDraft();
  output.textContent="Starter code restored.";
  challengeResult.textContent="Starter code restored. Run it when ready.";
});
document.getElementById("clearButton").addEventListener("click",()=>output.textContent="Output cleared.");
editor.addEventListener("input",saveDraft);

document.getElementById("saveExerciseButton").addEventListener("click",()=>{
  const title=prompt("Name this coding exercise:",document.getElementById("taskTitle").textContent||"My JavaScript exercise");
  if(title===null)return;
  window.AcademyProgress.saveExercise(title.trim()||"My JavaScript exercise",editor.value);
  refreshSaved();
  challengeResult.textContent="✓ Exercise saved in this browser. You can reopen it from Saved coding exercises.";
});

document.getElementById("runButton").addEventListener("click",()=>{
  saveDraft();
  stopCurrentRun();
  const thisRun=++runId;
  const challengeAtStart=selected;
  output.textContent="Running…";
  challengeResult.className="challenge-result";
  challengeResult.textContent="Checking your solution…";

  const payload=JSON.stringify(editor.value);
  const frame=document.createElement("iframe");
  frame.setAttribute("sandbox","allow-scripts");
  frame.title="JavaScript code execution sandbox";
  frame.setAttribute("aria-hidden","true");
  frame.style.cssText="position:absolute;width:1px;height:1px;border:0;opacity:0;pointer-events:none";

  const runner='<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\' \'unsafe-eval\'; connect-src \'none\'; img-src data:; style-src \'unsafe-inline\'; font-src data:; object-src \'none\'; base-uri \'none\'; form-action \'none\'"></head><body><script>let sent=0,truncated=false;const send=(type,value)=>{if(type!=="done"&&sent>=200){if(!truncated){truncated=true;parent.postMessage({practiceLab:true,run:'+thisRun+',type:"error",value:"Output limited to 200 messages."},"*");}return;}if(type!=="done")sent++;parent.postMessage({practiceLab:true,run:'+thisRun+',type,value:String(value).slice(0,2000)},"*");};const fmt=v=>{if(v===undefined)return "undefined";if(v===null)return "null";if(typeof v==="string")return v;if(typeof v==="object"){try{return JSON.stringify(v)}catch(e){return "[Object]"}}return String(v)};console.log=(...a)=>send("log",a.map(fmt).join(" "));console.error=(...a)=>send("error",a.map(fmt).join(" "));window.onerror=(m)=>{send("error",m);return true};window.onunhandledrejection=e=>{send("error","Unhandled promise rejection: "+fmt(e.reason));};try{const result=new Function('+payload+')();Promise.resolve(result).then(()=>send("done",""),e=>{send("error",e.name+": "+e.message);send("done","");});}catch(e){send("error",e.name+": "+e.message);send("done","");}<\\/script></body></html>';

  const logs=[];
  let finished=false,hasError=false;
  const finish=()=>{
    if(finished)return;
    finished=true;
    stopCurrentRun();
    const passed=!hasError&&challenges[challengeAtStart].check(logs);
    if(passed){
      window.AcademyProgress.markChallenge(challengeAtStart);
      document.querySelectorAll(".challenge")[challengeAtStart].classList.add("completed");
      challengeResult.className="challenge-result passed";
      challengeResult.textContent="✓ Challenge passed! Your output meets the task checks. Progress saved on this browser.";
    }else{
      challengeResult.className="challenge-result failed";
      challengeResult.textContent=hasError
        ?"Your code produced an error. Fix it and run again."
        :"Not quite yet. Compare your output with the task requirements, use a hint if needed, then run it again.";
    }
    if(!logs.length&&!hasError)output.textContent="Code ran successfully. No console output yet — add console.log() so the checker can inspect your result.";
  };

  currentHandler=event=>{
    if(event.source!==frame.contentWindow||!event.data||!event.data.practiceLab||event.data.run!==thisRun)return;
    if(event.data.type==="log"||event.data.type==="error"){
      if(event.data.type==="error")hasError=true;
      if(logs.length<200) logs.push(String(event.data.value).slice(0,2000));
      const joined=logs.join("\n");
      output.textContent=joined.length>12000?joined.slice(-12000)+"\n…output trimmed":joined;
    }
    if(event.data.type==="done")finish();
  };

  window.addEventListener("message",currentHandler);
  document.body.appendChild(frame);
  frame.srcdoc=runner;
  currentTimer=setTimeout(()=>{
    if(thisRun!==runId||finished)return;
    stopCurrentRun();
    finished=true;
    output.textContent=(output.textContent==="Running…"? "":output.textContent+"\n")+"Execution stopped after 2 seconds.";
    challengeResult.className="challenge-result failed";
    challengeResult.textContent="Execution timed out. Check for an infinite loop or a slow asynchronous task and try again.";
  },2000);
});

editor.addEventListener("keydown",event=>{
  if(event.key==="Tab"){
    event.preventDefault();
    const start=editor.selectionStart,end=editor.selectionEnd;
    editor.setRangeText("  ",start,end,"end");
    saveDraft();
  }
  if((event.ctrlKey||event.metaKey)&&event.key==="Enter"){
    event.preventDefault();
    document.getElementById("runButton").click();
  }
});

loadChallenge(0);
refreshSaved();
