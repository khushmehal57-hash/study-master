// Phase 4: local MCQ practice, answer review and score history. No AI or server connection.
(()=>{
 const $=id=>document.getElementById(id), KEY='studyMasterTestsV1';
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let store={questions:[],history:[],incorrect:[]},run=null;
 try{store={...store,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
 store.questions=Array.isArray(store.questions)?store.questions:[];store.history=Array.isArray(store.history)?store.history:[];store.incorrect=Array.isArray(store.incorrect)?store.incorrect:[];
 const persist=()=>{localStorage.setItem(KEY,JSON.stringify(store));render()};
 function render(){
  $('mcqCount').textContent=`${store.questions.length} question${store.questions.length===1?'':'s'}`;
  $('startTest').disabled=!store.questions.length;
  $('mcqList').className='item-list'+(store.questions.length?'':' empty-state');
  $('mcqList').innerHTML=store.questions.length?store.questions.map((q,i)=>`<div class="item-row"><div><strong>${i+1}. ${esc(q.text)}</strong><small>Correct answer: ${'ABCD'[q.correct]}</small></div><button class="small-btn" data-remove-mcq="${q.id}">Delete</button></div>`).join(''):'No questions yet. Add your first MCQ above.';
  $('incorrectList').className='item-list'+(store.incorrect.length?'':' empty-state');
  $('incorrectList').innerHTML=store.incorrect.length?store.incorrect.map(q=>`<div class="item-row"><div><strong>${esc(q.text)}</strong><small>Correct: ${'ABCD'[q.correct]}. ${esc(q.options[q.correct])}</small>${q.explanation?`<small>${esc(q.explanation)}</small>`:''}</div><button class="small-btn" data-clear-incorrect="${q.id}">Reviewed</button></div>`).join(''):'No incorrect answers saved yet.';
  $('testHistory').className='item-list'+(store.history.length?'':' empty-state');
  $('testHistory').innerHTML=store.history.length?[...store.history].reverse().slice(0,20).map(h=>`<div class="item-row"><div><strong>${h.score}% · ${h.correct}/${h.total} correct</strong><small>${new Date(h.date).toLocaleString()} · ${h.wrong} incorrect · ${h.blank} unanswered</small></div></div>`).join(''):'No tests completed yet.';
  $('progressTests').textContent=store.history.length;
  $('progressAverage').textContent=store.history.length?`${Math.round(store.history.reduce((a,h)=>a+h.score,0)/store.history.length)}%`:'—';
 }
 $('mcqForm').addEventListener('submit',e=>{e.preventDefault();const text=$('mcqQuestion').value.trim(),options=['A','B','C','D'].map(k=>$('mcq'+k).value.trim());if(!text||options.some(x=>!x))return;store.questions.push({id:crypto.randomUUID(),text,options,correct:Number($('mcqCorrect').value),explanation:$('mcqExplanation').value.trim()});e.target.reset();persist()});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-remove-mcq]');if(b){store.questions=store.questions.filter(q=>q.id!==b.dataset.removeMcq);persist()}const c=e.target.closest('[data-clear-incorrect]');if(c){store.incorrect=store.incorrect.filter(q=>q.id!==c.dataset.clearIncorrect);persist()}});
 function showQuestion(){const q=run.items[run.index],selected=run.answers[q.id];$('testProgress').textContent=`Question ${run.index+1}`;$('testCounter').textContent=`${run.index+1} / ${run.items.length}`;$('testQuestionArea').innerHTML=`<h3 class="test-question">${esc(q.text)}</h3><div class="test-options">${q.options.map((o,i)=>`<label class="test-option"><input type="radio" name="currentAnswer" value="${i}" ${selected===i?'checked':''}><span><b>${'ABCD'[i]}.</b> ${esc(o)}</span></label>`).join('')}</div>`;$('testPrev').disabled=run.index===0;$('testNext').hidden=run.index===run.items.length-1;$('submitTest').hidden=run.index!==run.items.length-1}
 $('testQuestionArea').addEventListener('change',e=>{if(e.target.name==='currentAnswer'){const q=run.items[run.index];run.answers[q.id]=Number(e.target.value)}});
 $('startTest').addEventListener('click',()=>{run={items:[...store.questions].sort(()=>Math.random()-.5),answers:{},index:0};$('testResult').hidden=true;$('testRunner').hidden=false;showQuestion();$('testRunner').scrollIntoView({behavior:'smooth',block:'start'})});
 $('testPrev').addEventListener('click',()=>{if(run&&run.index>0){run.index--;showQuestion()}});
 $('testNext').addEventListener('click',()=>{if(run&&run.index<run.items.length-1){run.index++;showQuestion()}});
 function submit(){if(!run)return;let correct=0,wrong=0,blank=0;run.items.forEach(q=>{const a=run.answers[q.id];if(a===undefined)blank++;else if(a===q.correct)correct++;else wrong++});const total=run.items.length,score=Math.round(correct/total*100);run.items.forEach(q=>{if(run.answers[q.id]!==undefined&&run.answers[q.id]!==q.correct&&!store.incorrect.some(x=>x.id===q.id))store.incorrect.push(q)});store.history.push({date:Date.now(),total,correct,wrong,blank,score});persist();$('resultHeadline').textContent=score>=80?'Excellent work!':score>=50?'Good effort — keep practising.':'Keep learning. Every attempt helps.';$('resultScore').textContent=score+'%';$('resultCorrect').textContent=correct;$('resultWrong').textContent=wrong;$('resultBlank').textContent=blank;$('answerReview').innerHTML='<h3>Answer review</h3>'+run.items.map((q,i)=>{const a=run.answers[q.id],ok=a===q.correct;return `<article class="review-item"><b>${i+1}. ${esc(q.text)}</b><p class="${ok?'review-good':'review-bad'}">Your answer: ${a===undefined?'Not answered':`${'ABCD'[a]}. ${esc(q.options[a])}`} · Correct: ${'ABCD'[q.correct]}. ${esc(q.options[q.correct])}</p>${q.explanation?`<p class="helper">${esc(q.explanation)}</p>`:''}</article>`}).join('');$('testRunner').hidden=true;$('testResult').hidden=false;$('testResult').scrollIntoView({behavior:'smooth',block:'start'});run=null}
 $('submitTest').addEventListener('click',()=>{if(confirm('Submit this test and see your result?'))submit()});
 $('newTest').addEventListener('click',()=>{$('testResult').hidden=true;$('startTest').scrollIntoView({behavior:'smooth',block:'center'})});
 render();
})();
