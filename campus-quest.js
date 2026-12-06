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
  const readProgress = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "{}");
      const visited = Array.isArray(stored.visited)
        ? [...new Set(stored.visited.map(Number).filter(index => Number.isInteger(index) && index >= 0 && index < missions.length))]
        : [];
      return {visited,stars:visited.length*10};
    } catch { return {visited:[],stars:0}; }
  };
  let data = readProgress();
  let current = missions.findIndex((_,index)=>!data.visited.includes(index));
  if (current < 0) current = missions.length - 1;
  const save = () => { try { localStorage.setItem(storageKey,JSON.stringify(data)); } catch {} };
  const render = () => {
    const complete = data.visited.length === missions.length;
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
  };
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
  $("#cqReset").addEventListener("click",()=>{
    data={visited:[],stars:0};current=0;save();render();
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