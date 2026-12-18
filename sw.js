const C='jugido-v12';
const A=['./','./index.html','./lib/mindar-image.prod.js','./lib/controller-mGt1s8dJ.js','./lib/ui-fBadYuor.js','./lib/jsQR.js','./lib/qrcode.js','./targets/targets.mind'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const u=new URL(q.url),mine=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!mine&&!font)return;
  const put=r=>{if(r&&r.ok){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r};
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(put).catch(()=>caches.match('./index.html')));return}
  e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q).then(put)));
});
