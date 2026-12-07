(() => {
  const byId = id => document.getElementById(id);
  const num = id => Math.max(0, Number(byId(id)?.value) || 0);
  function updateContext() {
    const used = ["ctxInstructions","ctxHistory","ctxDocuments","ctxInput","ctxOutput"].reduce((s,id)=>s+num(id),0);
    const limit = num("contextLimit"), remaining = limit-used;
    const node = byId("contextResult");
    if (node) node.textContent = "Used: "+used.toLocaleString()+" tokens · Remaining: "+remaining.toLocaleString()+" · "+(limit?(used/limit*100).toFixed(1):"—")+"% · "+(remaining>=0?"Within illustrative budget":"Over budget");
  }
  function updateCost() {
    const daily = num("requestsDay")*(num("inputTokens")/1e6*num("inputRate")+num("outputTokens")/1e6*num("outputRate"));
    const node = byId("costResult");
    if (node) node.textContent = "Daily cost: $"+daily.toFixed(2)+" · Monthly estimate (30 days): $"+(daily*30).toFixed(2);
  }
  ["contextLimit","ctxInstructions","ctxHistory","ctxDocuments","ctxInput","ctxOutput"].forEach(id=>byId(id)?.addEventListener("input",updateContext));
  ["requestsDay","inputTokens","outputTokens","inputRate","outputRate"].forEach(id=>byId(id)?.addEventListener("input",updateCost));
  byId("resetContext")?.addEventListener("click",()=>{
    const values={contextLimit:100000,ctxInstructions:5000,ctxHistory:20000,ctxDocuments:30000,ctxInput:2000,ctxOutput:4000};
    Object.entries(values).forEach(([id,value])=>{byId(id).value=value;}); updateContext();
  });
  updateContext(); updateCost();
  byId("examForm")?.addEventListener("submit",event=>{
    event.preventDefault();
    const questions=[...event.currentTarget.querySelectorAll(".question")];
    let score=0;
    questions.forEach(q=>{const selected=q.querySelector("input:checked");if(selected&&selected.value===q.dataset.answer)score++;});
    const result=byId("quizResult");
    if(result)result.textContent="Score: "+score+"/"+questions.length+" ("+Math.round(score/questions.length*100)+"%). "+(score/questions.length>=.7?"Passed — lesson completion recorded.":"Review the lesson and try again.");
  });
})();