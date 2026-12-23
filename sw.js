const C='jugido-v28';
const A=['./','./index.html','./lib/mindar-image.prod.js','./lib/controller-mGt1s8dJ.js','./lib/ui-fBadYuor.js','./lib/jsQR.js','./lib/qrcode.js','./lib/three.module.min.js','./targets/targets.mind','./img/c0.webp','./img/c1.webp','./img/c2.webp','./img/c3.webp','./img/c4.webp','./img/c5.webp','./img/c6.webp','./img/r0.webp','./img/r1.webp','./img/r2.webp','./img/r3.webp','./img/r4.webp','./img/r5.webp','./img/rs0.webp','./img/rs1.webp','./img/rs2.webp','./img/rs3.webp','./img/rs4.webp','./img/rs5.webp','./img/bg_castle.webp','./img/bg_throne.webp','./img/hw.webp','./img/crown.webp','./img/map.webp','./img/hwk.webp'];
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
