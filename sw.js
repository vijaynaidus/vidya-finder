// Keeps opened pages working without internet. Fresh copies are used whenever there is a connection.
const C='vidya-v2',CORE=['./','host.js','content.js','guides.js','plusdata.js','mapdata.js','index-data.js','land.js','tools.js','plus.js','extra.js','coursedata.js','courses.js','app.js','shell.js','live.js','icon.svg','manifest.webmanifest'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.includes('/api/'))return;
const key=e.request.mode=='navigate'?'./':e.request;
e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);const net=fetch(e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r});if(!old)return net;net.catch(()=>{});return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),u.pathname.includes('/data/')?300:2500))])})())});
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./#my'))});
