/* keeps the gallery on the phone, so it opens even without internet */
const C='gallery-v1';
const ROOT=new URL('./',self.registration.scope).href;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add(ROOT).catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function late(p,ms){return new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('slow')),ms);p.then(r=>{clearTimeout(t);ok(r)},er=>{clearTimeout(t);no(er)})})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.href===ROOT){
    const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(ROOT,cp))}return res});
    e.respondWith(caches.match(ROOT).then(hit=>hit?late(net,3500).catch(()=>hit):net).catch(()=>caches.match(ROOT)));return}
  if(/\.(bin|png|jpg|ico)$/.test(u.pathname)){e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));return}});
