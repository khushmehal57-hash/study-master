// Phase 7: app settings and foreground study reminders.
(()=>{
 const $=id=>document.getElementById(id), KEY='studyMasterSettingsV1';
 const defaults={reminders:false,time:'19:00',theme:localStorage.getItem('studyMasterTheme')||'dark'};
 let settings;try{settings={...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{settings={...defaults}}
 const status=$('reminderStatus');
 function save(){localStorage.setItem(KEY,JSON.stringify(settings));}
 function paint(){ $('reminderEnabled').checked=!!settings.reminders;$('reminderTime').value=settings.time;$('settingsTheme').value=settings.theme;$('notificationSupport').textContent=('Notification' in window)?'Notifications are supported by this browser.':'Notifications are not supported by this browser.';status.textContent=settings.reminders?'Reminder is enabled. Keep Study Master open for an on-time reminder.':'Reminder is turned off.'; }
 $('settingsTheme').addEventListener('change',e=>{settings.theme=e.target.value;document.documentElement.dataset.theme=settings.theme;localStorage.setItem('studyMasterTheme',settings.theme);$('themeToggle').textContent=settings.theme==='light'?'☾':'☼';save()});
 $('reminderTime').addEventListener('change',e=>{settings.time=e.target.value||'19:00';save()});
 $('reminderEnabled').addEventListener('change',async e=>{
   if(e.target.checked){if(!('Notification' in window)){e.target.checked=false;status.textContent='This browser does not support notifications.';return;}let permission=Notification.permission;if(permission==='default')permission=await Notification.requestPermission();if(permission!=='granted'){e.target.checked=false;settings.reminders=false;status.textContent='Notification permission was not granted. You can enable it in browser settings.';return;}}
   settings.reminders=e.target.checked;save();paint();
 });
 function checkReminder(){if(!settings.reminders||Notification.permission!=='granted'||document.visibilityState==='hidden')return;const now=new Date(),hh=String(now.getHours()).padStart(2,'0'),mm=String(now.getMinutes()).padStart(2,'0'),day=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;if(`${hh}:${mm}`===settings.time&&localStorage.getItem('studyMasterReminderSent')!==day){new Notification('Study Master',{body:'Your study reminder is here. Time for a focused session!'});localStorage.setItem('studyMasterReminderSent',day);}}
 setInterval(checkReminder,20000);document.addEventListener('visibilitychange',checkReminder);
 $('resetPreferences').addEventListener('click',()=>{if(!confirm('Reset theme and reminder preferences? Your study data, notes, tests and videos will not be deleted.'))return;settings={...defaults};save();document.documentElement.dataset.theme=settings.theme;localStorage.setItem('studyMasterTheme',settings.theme);$('themeToggle').textContent=settings.theme==='light'?'☾':'☼';paint();});
 $('checkAppStatus').addEventListener('click',async()=>{const secure=location.protocol==='https:'||location.hostname==='localhost';let sw='Not available';if('serviceWorker' in navigator){try{const reg=await navigator.serviceWorker.getRegistration();sw=reg?'Registered':'Not registered yet';}catch{sw='Check failed';}}$('appStatus').textContent=`Secure context: ${secure?'Yes':'No'} · Service worker: ${sw} · Browser: ${navigator.userAgent.includes('Android')?'Android':'Other device'}`;});
 paint();
})();
