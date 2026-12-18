const $ = (id) => document.getElementById(id);
const DB_KEY = "studyMasterDataV1";
const emptyData = {tasks:[], lectures:[], sessions:[], notes:[], revisions:[]};
let data = loadData();
let installPrompt = null;

function loadData(){try{return {...emptyData,...JSON.parse(localStorage.getItem(DB_KEY)||"{}")}}catch{return {...emptyData}}}
function save(){localStorage.setItem(DB_KEY,JSON.stringify(data));window.studyMasterData=data;renderAll()}
function safe(text){return String(text).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function setPage(page){
 document.querySelectorAll(".page").forEach(el=>el.classList.toggle("active",el.id===`page-${page}`));
 document.querySelectorAll("[data-page]").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
 const titles={home:"Dashboard",lectures:"Lectures",timetable:"Timetable",notes:"Notes & PDFs",tests:"Tests & Revision",progress:"Progress",settings:"Settings"};
 $("pageTitle").textContent=titles[page]||"Dashboard";
 window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-page]"); if(nav){setPage(nav.dataset.page);return}
 const go=e.target.closest("[data-go]"); if(go)setPage(go.dataset.go);
});
function renderTasks(){
 $("taskList").innerHTML=data.tasks.length?data.tasks.map(t=>`<li><input type="checkbox" data-task="${t.id}" ${t.done?"checked":""}><span class="${t.done?"done":""}">${safe(t.text)}</span><button class="small-btn" data-delete-task="${t.id}">Delete</button></li>`).join(""):"<li class='empty-state'>No tasks yet. Add your first study task above.</li>";
}
function renderLectures(){
 window.studyMasterData=data;
 $("lectureList").className="item-list"+(data.lectures.length?"":" empty-state");
 $("lectureList").innerHTML=data.lectures.length?data.lectures.map(x=>`<div class="item-row"><div class="video-meta"><strong>${safe(x.title)}</strong><small>${safe(x.subject||"Uncategorised")} · YouTube ${x.url.includes("list=")?"playlist":"video"}</small></div><div class="item-actions"><button class="small-btn" data-play-youtube="${x.id}">Play here</button><button class="small-btn" data-delete-lecture="${x.id}">Delete</button></div></div>`).join(""):"No lectures saved yet.";
}
function renderSessions(){
 const sorted=[...data.sessions].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 $("sessionList").className="item-list"+(sorted.length?"":" empty-state");
 $("sessionList").innerHTML=sorted.length?sorted.map(x=>`<div class="item-row"><div><strong>${safe(x.subject)}</strong><small>${safe(x.date)} · ${safe(x.time)} · ${x.duration} min</small></div><button class="small-btn" data-delete-session="${x.id}">Delete</button></div>`).join(""):"No sessions planned yet.";
}
function renderNotes(){
 $("noteList").className="item-list"+(data.notes.length?"":" empty-state");
 $("noteList").innerHTML=data.notes.length?[...data.notes].reverse().map(x=>`<div class="item-row"><div><strong>${safe(x.title)}</strong><small>${safe(x.body).slice(0,110)}${x.body.length>110?"…":""}</small></div><button class="small-btn" data-delete-note="${x.id}">Delete</button></div>`).join(""):"No notes saved yet.";
}
function renderRevisions(){
 $("revisionList").innerHTML=data.revisions.length?data.revisions.map(x=>`<li><input type="checkbox" data-revision="${x.id}" ${x.done?"checked":""}><span class="${x.done?"done":""}">${safe(x.text)}</span><button class="small-btn" data-delete-revision="${x.id}">Delete</button></li>`).join(""):"<li class='empty-state'>Your revision list is clear.</li>";
}
function renderAll(){
 renderTasks();renderLectures();renderSessions();renderNotes();renderRevisions();
 const done=data.tasks.filter(t=>t.done).length;
 $("sessionCount").textContent=data.sessions.length;$("doneCount").textContent=done;$("taskTotal").textContent=`${data.tasks.length} total tasks`;$("lectureCount").textContent=data.lectures.length;$("noteCount").textContent=data.notes.length;
 $("progressSessions").textContent=data.sessions.length;$("progressDone").textContent=done;$("progressLectures").textContent=data.lectures.length;$("progressNotes").textContent=data.notes.length;
}
$("taskForm").addEventListener("submit",e=>{e.preventDefault();const text=$("taskInput").value.trim();if(!text)return;data.tasks.push({id:crypto.randomUUID(),text,done:false});$("taskInput").value="";save()});
$("lectureForm").addEventListener("submit",e=>{e.preventDefault();const title=$("lectureTitle").value.trim(),url=$("lectureUrl").value.trim(),subject=$("lectureSubject").value.trim();if(!title)return;if(url&&!/^https?:\/\//i.test(url)){alert("Please enter a valid web URL.");return}if(!window.studyMasterIsValidYouTube?.(url)){alert("Please enter a valid YouTube video or playlist URL.");return}data.lectures.push({id:crypto.randomUUID(),title,url,subject});e.target.reset();save()});
$("sessionForm").addEventListener("submit",e=>{e.preventDefault();data.sessions.push({id:crypto.randomUUID(),subject:$("sessionSubject").value.trim(),date:$("sessionDate").value,time:$("sessionTime").value,duration:$("sessionDuration").value});e.target.reset();$("sessionDate").value=new Date().toISOString().slice(0,10);save()});
$("noteForm").addEventListener("submit",e=>{e.preventDefault();data.notes.push({id:crypto.randomUUID(),title:$("noteTitle").value.trim(),body:$("noteBody").value.trim()});e.target.reset();save()});
$("revisionForm").addEventListener("submit",e=>{e.preventDefault();const text=$("revisionInput").value.trim();if(!text)return;data.revisions.push({id:crypto.randomUUID(),text,done:false});$("revisionInput").value="";save()});
document.addEventListener("change",e=>{
 if(e.target.dataset.task){const x=data.tasks.find(t=>t.id===e.target.dataset.task);if(x)x.done=e.target.checked;save()}
 if(e.target.dataset.revision){const x=data.revisions.find(t=>t.id===e.target.dataset.revision);if(x)x.done=e.target.checked;save()}
});
document.addEventListener("click",e=>{
 const d=e.target.dataset;
 if(d.deleteTask){data.tasks=data.tasks.filter(x=>x.id!==d.deleteTask);save()}
 if(d.deleteLecture){data.lectures=data.lectures.filter(x=>x.id!==d.deleteLecture);save()}
 if(d.deleteSession){data.sessions=data.sessions.filter(x=>x.id!==d.deleteSession);save()}
 if(d.deleteNote){data.notes=data.notes.filter(x=>x.id!==d.deleteNote);save()}
 if(d.deleteRevision){data.revisions=data.revisions.filter(x=>x.id!==d.deleteRevision);save()}

});
$("themeToggle").addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="light"?"dark":"light";document.documentElement.dataset.theme=next;localStorage.setItem("studyMasterTheme",next);$("themeToggle").textContent=next==="light"?"☾":"☼"});
const savedTheme=localStorage.getItem("studyMasterTheme")||"dark";document.documentElement.dataset.theme=savedTheme;$("themeToggle").textContent=savedTheme==="light"?"☾":"☼";
$("todayLabel").textContent=new Intl.DateTimeFormat(undefined,{weekday:"long",month:"long",day:"numeric"}).format(new Date()).toUpperCase();
$("sessionDate").value=new Date().toISOString().slice(0,10);
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("installBtn").hidden=false});
$("installBtn").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installBtn").hidden=true});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.error));
window.studyMasterData=data;
renderAll();
window.renderOfflineVideos?.();
