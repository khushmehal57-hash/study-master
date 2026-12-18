(()=>{
 const $=id=>document.getElementById(id);
 const used=$('storageUsedValue'),quota=$('storageQuotaValue'),persist=$('storagePersistValue'),status=$('maintenanceStatus');
 if(!used||!quota||!persist||!status)return;
 const format=bytes=>{if(!Number.isFinite(bytes))return 'Unavailable';const units=['B','KB','MB','GB'];let n=bytes,i=0;while(n>=1024&&i<units.length-1){n/=1024;i++}return `${n.toFixed(i?1:0)} ${units[i]}`};
 async function refresh(){
   if(!navigator.storage?.estimate){used.textContent='Unavailable';quota.textContent='This browser does not report storage estimates.';}
   else{try{const e=await navigator.storage.estimate();used.textContent=format(e.usage||0);quota.textContent=`${format(e.quota||0)} estimated total quota`; }catch{used.textContent='Unavailable';quota.textContent='Could not read storage details.'}}
   if(navigator.storage?.persisted){try{persist.textContent=await navigator.storage.persisted()?'Protected':'Not protected';}catch{persist.textContent='Unknown'}}else persist.textContent='Not supported';
   status.textContent='Storage information refreshed. Study data has not been changed.';
 }
 $('refreshStorage')?.addEventListener('click',refresh);
 $('protectStorageBtn')?.addEventListener('click',async()=>{
   if(!navigator.storage?.persist){status.textContent='This browser does not support persistent storage requests.';return;}
   try{const granted=await navigator.storage.persist();persist.textContent=granted?'Protected':'Not granted';status.textContent=granted?'The browser granted persistent storage protection.':'The browser did not grant storage protection. Keep backups of important files.';}
   catch{status.textContent='Could not request storage protection. You can still create a backup in Progress.'}
 });
 $('refreshAppBtn')?.addEventListener('click',async()=>{
   if(!('serviceWorker' in navigator)){status.textContent='Service workers are not supported in this browser.';return;}
   status.textContent='Checking for an app update…';
   try{const reg=await navigator.serviceWorker.getRegistration();if(!reg){status.textContent='Offline app registration was not found. Open Study Master from its HTTPS website and try again.';return;}await reg.update();status.textContent='Update check completed. If a new version is available, close and reopen Study Master to load it.';}
   catch{status.textContent='Update check failed. Check your internet connection and try again.'}
 });
 refresh();
})();