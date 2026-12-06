(()=> {
  if (window.__campusQuestReady) return;
  const pathname = window.location.pathname;
  const isQuestPage = /\/campus-quest\.html$/.test(pathname);
  const isLessonPage = /\/lessons\//.test(pathname);
  const questHref = isLessonPage ? "../campus-quest.html" : "campus-quest.html";
  const root = document.createElement("div");
  root.id = "campusQuest";
  if (isQuestPage) root.classList.add("cq-page");
  const launcher = isQuestPage ? "" : `
    <a class="cq-launch" href="${questHref}" target="_blank" rel="noopener noreferrer"
       aria-label="Open Campus Quest in a new tab">
      <span class="cq-orb" aria-hidden="true">✦</span><span>Campus Quest</span>
      <span class="cq-pulse" aria-hidden="true"></span>
    </a>`;
  root.innerHTML = launcher + (isQuestPage ? `
    <section class="cq-panel" id="cqPanel" aria-label="Campus Quest game">
      <header class="cq-head"><div><small>JAVASCRIPT UNIVERSITY · MINI GAME</small><h2>Campus Quest</h2><p>Explore the campus. Collect stars. Unlock your next stop.</p></div><a class="cq-back" href="index.html">← Back to learning</a></header>
      <div class="cq-score" aria-live="polite"><div><b id="cqStars">0</b><small>STARS</small></div><div><b id="cqStops">0/5</b><small>CHECKPOINTS</small></div><b id="cqRank">ROOKIE</b></div>
      <div class="cq-progress" role="progressbar" aria-label="Quest completion" aria-valuemin="0" aria-valuemax="5" aria-valuenow="0"><span id="cqProgress"></span></div>
      <div class="cq-world"><span class="cq-sun" aria-hidden="true"></span><span class="cq-cloud cq-cloud-a" aria-hidden="true"></span><span class="cq-cloud cq-cloud-b" aria-hidden="true"></span><div class="cq-track" aria-hidden="true"></div><div class="cq-avatar" aria-hidden="true">◡</div>
        <div class="cq-stops" aria-label="Choose a checkpoint">
          <button class="cq-stop" type="button" data-stop="0" aria-label="Checkpoint 1: Welcome campus" aria-pressed="false"><i aria-hidden="true">⌂</i><b>Welcome</b><small>Campus</small><em aria-hidden="true">★</em></button>
          <button class="cq-stop" type="button" data-stop="1" aria-label="Checkpoint 2: Learning progress" aria-pressed="false"><i aria-hidden="true">◈</i><b>Progress</b><small>Record</small><em aria-hidden="true">★</em></button>
          <button class="cq-stop" type="button" data-stop="2" aria-label="Checkpoint 3: Lessons curriculum" aria-pressed="false"><i aria-hidden="true">▤</i><b>Lessons</b><small>Curriculum</small><em aria-hidden="true">★</em></button>
          <button class="cq-stop" type="button" data-stop="3" aria-label="Checkpoint 4: Practice Lab" aria-pressed="false"><i aria-hidden="true">⚡</i><b>Practice</b><small>Lab</small><em aria-hidden="true">★</em></button>
          <button class="cq-stop" type="button" data-stop="4" aria-label="Checkpoint 5: Mission 1, Lesson 001" aria-pressed="false"><i aria-hidden="true">⌘</i><b>Mission 1</b><small>Lesson 001</small><em aria-hidden="true">★</em></button>
        </div>
      </div>
      <div class="cq-mission" aria-live="polite"><div><small id="cqMissionLabel">NEXT CHECKPOINT · 01 / 05</small><b id="cqTitle"></b><p id="cqText"></p></div><button id="cqGo" type="button">Collect 10 stars &amp; go ↗</button></div>
      <section class="cq-extra" aria-label="Bonus activities">
        <div class="cq-daily"><div><small>DAILY LOGIN BONUS</small><b id="cqDailyText">Claim your daily 5-star bonus</b></div><button id="cqDaily" type="button">Claim +5 ★</button></div>
        <div class="cq-achievements"><div class="cq-extra-heading"><div><small>YOUR TROPHY SHELF</small><b>Achievements</b></div><span id="cqAchievementCount">0 / 5 unlocked</span></div><div id="cqBadges" class="cq-badges" aria-live="polite"></div></div>
        <div class="cq-quiz"><div class="cq-extra-heading"><div><small>KNOWLEDGE POWER-UP</small><b>JavaScript mini challenge</b></div><span id="cqQuizCount">0 / 5 correct</span></div><p id="cqQuestion"></p><div id="cqAnswers" class="cq-answers"></div><div class="cq-quiz-actions"><span id="cqFeedback" aria-live="polite">Answer correctly to earn 5 bonus stars.</span><button id="cqCheck" type="button">Check answer</button><button id="cqNext" type="button" hidden>Next question</button></div></div>
        <div class="cq-settings"><span>Game sounds</span><button id="cqSound" type="button" aria-pressed="false">Sound: off</button></div>
      </section>
      <footer class="cq-footer"><span>Come back anytime to continue.</span><button id="cqReset" type="button">Reset progress</button></footer>
    </section>` : "");
  const mount = isQuestPage ? document.getElementById("cqMount") : document.body;
  if (!mount) return;
  mount.append(root);
  window.__campusQuestReady = true;
  if (!isQuestPage) return;
  const $ = selector => root.querySelector(selector);
  const storageKey = "jsu_campus_quest_v1";
  const missions = [
    {title:"Visit the welcome gate",description:"Take a look around the campus.",href:"index.html#top"},
    {title:"Check your learning record",description:"See your completed lessons and progress.",href:"index.html#my-progress"},
    {title:"Enter the lesson trail",description:"Browse the curriculum and choose a topic.",href:"index.html#curriculum"},
    {title:"Power up in the Practice Lab",description:"Try coding challenges and experiment safely.",href:"practice.html"},
    {title:"Begin your first mission",description:"Open Lesson 001 and start from absolute zero.",href:"lessons/lesson-001.html"}
  ];
  const questions = [
    {id:"q1",q:"Which keyword declares a variable that can be reassigned?",a:["const","let","return"],correct:1,why:"let declares a block-scoped variable that can be reassigned."},
    {id:"q2",q:"What does 2 + " + "`3`" + " produce in JavaScript?",a:["5","23","NaN"],correct:1,why:"When one operand is a string, + performs concatenation: \"2\" + \"3\"."},
    {id:"q3",q:"Which array method adds an item to the end?",a:["push()","pop()","shift()"],correct:0,why:"push() adds one or more items to the end of an array."},
    {id:"q4",q:"What is the result of Boolean(0)?",a:["true","false","undefined"],correct:1,why:"Zero is a falsy value, so Boolean(0) is false."},
    {id:"q5",q:"Which symbol checks strict equality?",a:["=","==","==="],correct:2,why:"=== compares value and type without automatic type conversion."}
  ];
  const today = () => {const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
  const readProgress = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "{}");
      const visited = Array.isArray(stored.visited)
        ? [...new Set(stored.visited.map(Number).filter(index => Number.isInteger(index) && index >= 0 && index < missions.length))]
        : [];
      const bonusDates = Array.isArray(stored.bonusDates) ? [...new Set(stored.bonusDates.filter(v=>typeof v==="string"&&/^\\d{4}-\\d{2}-\\d{2}$/.test(v)))] : [];
      const quizCorrect = Array.isArray(stored.quizCorrect) ? [...new Set(stored.quizCorrect.filter(id=>questions.some(q=>q.id===id)))] : [];
      const quizDone = Array.isArray(stored.quizDone) ? [...new Set(stored.quizDone.filter(id=>questions.some(q=>q.id===id)))] : [];
      return {visited,bonusDates,quizCorrect,quizDone,stars:visited.length*10+bonusDates.length*5+quizCorrect.length*5};
    } catch { return {visited:[],bonusDates:[],quizCorrect:[],quizDone:[],stars:0}; }
  };
  let data = readProgress();
  let selectedAnswer = -1;
  let activeQuestionId = null;
  let soundEnabled = false;
  let current = missions.findIndex((_,index)=>!data.visited.includes(index));
  if (current < 0) current = missions.length - 1;
  const save = () => { try { localStorage.setItem(storageKey,JSON.stringify(data)); } catch {} };
  const render = () => {
    const complete = data.visited.length === missions.length;
    data.stars=data.visited.length*10+data.bonusDates.length*5+data.quizCorrect.length*5;
    $("#cqStars").textContent=String(data.stars);
    $("#cqStops").textContent=data.visited.length+"/"+missions.length;
    $("#cqRank").textContent=complete?"CAMPUS LEGEND":data.visited.length>=3?"CODE EXPLORER":data.visited.length?"RISING ROOKIE":"ROOKIE";
    root.querySelectorAll("[data-stop]").forEach((button,index)=>{
      button.classList.toggle("visited",data.visited.includes(index));
      button.classList.toggle("current",current===index);
      button.setAttribute("aria-pressed",String(current===index));
      button.title=missions[index].title;
    });
    $("#cqProgress").style.width=(data.visited.length/missions.length*100)+"%";
    $(".cq-progress").setAttribute("aria-valuenow",String(data.visited.length));
    $("#cqMissionLabel").textContent=complete?"ALL CHECKPOINTS COMPLETE · 05 / 05":"NEXT CHECKPOINT · "+String(current+1).padStart(2,"0")+" / 05";
    $(".cq-avatar").style.left=(7+current*21.5)+"%";
    $("#cqTitle").textContent=complete?"Campus legend unlocked!":missions[current].title;
    $("#cqText").textContent=complete?"You explored every checkpoint. Choose any stop to revisit it, or reset to play again.":missions[current].description;
    $("#cqGo").textContent=(data.visited.includes(current)?"Visit checkpoint":"Collect 10 stars & go")+" ↗";
    $("#cqGo").disabled=false;
    const claimed=data.bonusDates.includes(today());
    $("#cqDailyText").textContent=claimed?"Today's bonus has been collected. Come back tomorrow!":"Claim 5 bonus stars once a day.";
    $("#cqDaily").disabled=claimed;
    $("#cqDaily").textContent=claimed?"Collected ✓":"Claim +5 ★";
    $("#cqQuizCount").textContent=data.quizCorrect.length+" / "+questions.length+" correct";
    const badges=[
      ["first-step","First Steps","Complete your first checkpoint",data.visited.length>=1],
      ["trailblazer","Trailblazer","Complete all five checkpoints",data.visited.length===5],
      ["daily-player","Daily Player","Claim a daily bonus",data.bonusDates.length>=1],
      ["quick-thinker","Quick Thinker","Answer three quiz questions correctly",data.quizCorrect.length>=3],
      ["javascript-pro","JavaScript Pro","Answer all five quiz questions correctly",data.quizCorrect.length===5]
    ];
    $("#cqAchievementCount").textContent=badges.filter(b=>b[3]).length+" / "+badges.length+" unlocked";
    $("#cqBadges").innerHTML=badges.map(b=>'<div class="cq-badge '+(b[3]?"unlocked":"locked")+'"><span aria-hidden="true">'+(b[3]?"🏆":"◇")+'</span><div><b>'+b[1]+'</b><small>'+b[2]+'</small></div></div>').join("");
    renderQuiz();
  };
  function renderQuiz(){
    const q=questions.find(item=>item.id===activeQuestionId)||questions.find(item=>!data.quizDone.includes(item.id));
    if(q)activeQuestionId=q.id;
    const allDone=!q;
    const active=q||questions[questions.length-1];
    $("#cqQuestion").textContent=allDone?"Challenge complete! You mastered all five questions.":active.q;
    $("#cqAnswers").innerHTML=allDone?"":active.a.map((answer,index)=>'<button type="button" class="cq-answer '+(selectedAnswer===index?"selected":"")+'" data-answer="'+index+'" aria-pressed="'+(selectedAnswer===index)+'">'+answer+'</button>').join("");
    const alreadyDone=!allDone&&data.quizDone.includes(active.id);
    $("#cqCheck").hidden=allDone||alreadyDone;
    $("#cqNext").hidden=allDone||!alreadyDone;
    $("#cqFeedback").textContent=allDone?"All questions completed. You earned "+(data.quizCorrect.length*5)+" quiz stars.":alreadyDone?(data.quizCorrect.includes(active.id)?"Correct! "+active.why:"Not quite. "+active.why):"Choose an answer, then check it to earn 5 stars.";
    if(!allDone&&alreadyDone) $("#cqAnswers").innerHTML=active.a.map((answer,index)=>'<div class="cq-answer-result '+(index===active.correct?"correct":"")+'">'+answer+(index===active.correct?" ✓":"")+'</div>').join("");
  }
  function playTone(freq=660){
    if(!soundEnabled)return;
    try{const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;const ctx=new Ctx();const osc=ctx.createOscillator();const gain=ctx.createGain();osc.frequency.value=freq;gain.gain.setValueAtTime(.06,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.16);osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.17);osc.onended=()=>ctx.close();}catch{}
  }
  root.querySelectorAll("[data-stop]").forEach(button=>button.addEventListener("click",()=>{
    current=Number(button.dataset.stop);render();
  }));
  $("#cqGo").addEventListener("click",()=>{
    const mission=missions[current];if(!mission)return;
    if(!data.visited.includes(current)){
      data.visited.push(current);data.visited.sort((a,b)=>a-b);
      data.stars=data.visited.length*10;save();render();
    }
    window.location.assign(mission.href);
  });
  $("#cqDaily").addEventListener("click",()=>{
    if(data.bonusDates.includes(today()))return;
    data.bonusDates.push(today());data.stars+=5;save();render();playTone(880);
    $("#cqFeedback").textContent="Daily bonus collected: +5 stars. Nice!";
  });
  $("#cqAnswers").addEventListener("click",event=>{
    const button=event.target.closest("[data-answer]");if(!button)return;
    selectedAnswer=Number(button.dataset.answer);renderQuiz();
  });
  $("#cqCheck").addEventListener("click",()=>{
    const q=questions.find(item=>!data.quizDone.includes(item.id));if(!q||selectedAnswer<0)return;
    data.quizDone.push(q.id);
    const correct=selectedAnswer===q.correct;
    if(correct)data.quizCorrect.push(q.id);
    save();render();playTone(correct?880:240);
    $("#cqFeedback").textContent=correct?"Correct! +5 stars. "+q.why:"Not quite. "+q.why;
    $("#cqNext").hidden=false;$("#cqCheck").hidden=true;
    $("#cqAnswers").innerHTML=q.a.map((answer,index)=>'<div class="cq-answer-result '+(index===q.correct?"correct":"")+'">'+answer+(index===q.correct?" ✓":"")+'</div>').join("");
  });
  $("#cqNext").addEventListener("click",()=>{selectedAnswer=-1;activeQuestionId=null;renderQuiz();});
  $("#cqSound").addEventListener("click",()=>{
    soundEnabled=!soundEnabled;$("#cqSound").setAttribute("aria-pressed",String(soundEnabled));
    $("#cqSound").textContent="Sound: "+(soundEnabled?"on":"off");playTone();
  });
  $("#cqReset").addEventListener("click",()=>{
    data={visited:[],bonusDates:[],quizCorrect:[],quizDone:[],stars:0};current=0;selectedAnswer=-1;activeQuestionId=null;save();render();
  });
  window.addEventListener("storage",event=>{
    if(event.key===storageKey){
      data=readProgress();
      if(!data.visited.includes(current)){
        const next=missions.findIndex((_,index)=>!data.visited.includes(index));
        if(next>=0)current=next;
      }
      render();
    }
  });
  render();
})();