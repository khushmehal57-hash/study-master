// Study Master Phase 3: local PDF shelf and focus timer. PDF files never leave this device.
const PDFStore = (() => {
  const DB = 'StudyMasterPDFDB', STORE = 'pdfs'; let opening;
  function open(){return opening||(opening=new Promise((resolve,reject)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(STORE))r.result.createObjectStore(STORE,{keyPath:'id'})};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)}))}
  async function run(mode,fn){const db=await open();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,mode),req=fn(tx.objectStore(STORE));tx.oncomplete=()=>resolve(req?.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
  const all=async()=>{const db=await open();return new Promise((resolve,reject)=>{const r=db.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>resolve(r.result.sort((a,b)=>b.addedAt-a.addedAt));r.onerror=()=>reject(r.error)})};
  const get=id=>run('readonly',s=>s.get(id)), put=x=>run('readwrite',s=>s.put(x)), remove=id=>run('readwrite',s=>s.delete(id));
  return {all,get,put,remove};
})();
const pdfEl=id=>document.getElementById(id);
const pdfSafe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pdfSize=n=>{const u=['B','KB','MB','GB'];let i=0;while(n>=1024&&i<3){n/=1024;i++}return `${n.toFixed(i?1:0)} ${u[i]}`};
let currentPdfUrl=null;
async function refreshPDFs(){const files=await PDFStore.all(),list=pdfEl('pdfList');pdfEl('pdfCount').textContent=`${files.length} PDF${files.length===1?'':'s'}`;list.className='item-list'+(files.length?'':' empty-state');list.innerHTML=files.length?files.map(f=>`<div class="item-row"><div class="video-meta"><strong>${pdfSafe(f.name)}</strong><small>${pdfSize(f.size)} · Added ${new Date(f.addedAt).toLocaleDateString()}</small></div><div class="item-actions"><button class="small-btn" data-open-pdf="${f.id}">Open</button><button class="small-btn" data-download-pdf="${f.id}">Save copy</button><button class="small-btn" data-delete-pdf="${f.id}">Delete</button></div></div>`).join(''):'No PDFs imported yet.'}
async function importPDFs(files){for(const file of files){if(file.type!=='application/pdf'&&!file.name.toLowerCase().endsWith('.pdf'))continue;try{await PDFStore.put({id:crypto.randomUUID(),name:file.name,size:file.size,type:'application/pdf',blob:file,addedAt:Date.now()})}catch(e){alert(`Could not store ${file.name}. Your device/browser storage may be full.`);break}}await refreshPDFs()}
async function openPDF(id,download=false){const file=await PDFStore.get(id);if(!file)return;const url=URL.createObjectURL(file.blob);if(download){const a=document.createElement('a');a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}else{if(currentPdfUrl)URL.revokeObjectURL(currentPdfUrl);currentPdfUrl=url;const w=window.open(url,'_blank','noopener');if(!w){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.click()}}}
pdfEl('pdfFiles').addEventListener('change',e=>{importPDFs([...e.target.files]);e.target.value=''});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.openPdf)openPDF(b.dataset.openPdf);if(b.dataset.downloadPdf)openPDF(b.dataset.downloadPdf,true);if(b.dataset.deletePdf&&confirm('Delete this PDF from Study Master? The original file on your phone will not be deleted.')){await PDFStore.remove(b.dataset.deletePdf);await refreshPDFs()}});
refreshPDFs().catch(e=>{console.error(e);pdfEl('pdfList').textContent='PDF storage is unavailable in this browser.'});

// Focus timer: runs only while the app is open; no background alarm is promised.
let timerRemaining=25*60,timerEnd=0,timerHandle=null;
const display=pdfEl('timerDisplay'),status=pdfEl('timerStatus'),start=pdfEl('timerStart'),minutes=pdfEl('timerMinutes');
function paintTimer(){const m=Math.floor(timerRemaining/60),s=timerRemaining%60;display.textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`}
function stopTimer(){if(timerHandle)clearInterval(timerHandle);timerHandle=null;start.textContent='Start'}
function tick(){timerRemaining=Math.max(0,Math.ceil((timerEnd-Date.now())/1000));paintTimer();if(timerRemaining===0){stopTimer();status.textContent='Focus session complete. Take a short break!';try{if('Notification'in window&&Notification.permission==='granted')new Notification('Study Master',{body:'Your focus session is complete.'})}catch{}}}
start.addEventListener('click',()=>{if(timerHandle){stopTimer();status.textContent='Timer paused.';return}if(timerRemaining<=0)timerRemaining=Number(minutes.value)*60;timerEnd=Date.now()+timerRemaining*1000;start.textContent='Pause';status.textContent='Stay focused. You can pause any time.';timerHandle=setInterval(tick,250)});
pdfEl('timerReset').addEventListener('click',()=>{stopTimer();timerRemaining=Number(minutes.value)*60;paintTimer();status.textContent='Timer reset.'});
minutes.addEventListener('change',()=>{if(!timerHandle){timerRemaining=Number(minutes.value)*60;paintTimer();status.textContent='Ready when you are.'}});
paintTimer();
