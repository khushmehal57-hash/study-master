// Phase 5: derived study analytics. Reads existing local records; does not add AI.
(()=>{
 const $=id=>document.getElementById(id);
 function refresh(){
  let d={},t={};try{d=JSON.parse(localStorage.getItem('studyMasterDataV1')||'{}')}catch{}try{t=JSON.parse(localStorage.getItem('studyMasterTestsV1')||'{}')}catch{}
  const tasks=Array.isArray(d.tasks)?d.tasks:[],sessions=Array.isArray(d.sessions)?d.sessions:[],questions=Array.isArray(t.questions)?t.questions:[],history=Array.isArray(t.history)?t.history:[],incorrect=Array.isArray(t.incorrect)?t.incorrect:[];
  const scores=history.map(x=>Number(x.score)||0);const best=scores.length?Math.max(...scores):null;const latest=history.length?Number(history[history.length-1].score)||0:null;
  const minutes=sessions.reduce((sum,x)=>sum+(Number(x.duration)||0),0);const done=tasks.filter(x=>x.done).length;const completion=tasks.length?Math.round(done/tasks.length*100):0;
  $('analyticsBest').textContent=best===null?'—':best+'%';$('analyticsLatest').textContent=latest===null?'—':latest+'%';$('analyticsHours').textContent=(minutes/60).toFixed(1)+' h';$('analyticsCompletion').textContent=completion+'%';$('analyticsQuestions').textContent=questions.length;$('analyticsIncorrect').textContent=incorrect.length;
  $('analyticsTip').textContent=history.length?(latest>=80?'Great work. Keep revising missed questions to maintain your score.': 'Use your incorrect-answer notebook and try another practice test to improve your latest score.'):'Your analytics will become more useful after your first practice test.';
 }
 window.studyMasterRefreshAnalytics=refresh;window.addEventListener('storage',refresh);refresh();
})();