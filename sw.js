const V='chess-v593';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','whowins/index.html','whowins/art.js','whowins/art2.js','whowins/art3.js','whowins/art4.js','whowins/art5.js','whowins/art6.js','whowins/art7.js','whowins/art8.js','whowins/art9.js','whowins/art10.js','whowins/art11.js','whowins/art12.js','whowins/data.js','whowins/data2.js','whowins/data3.js','whowins/data4.js','whowins/data5.js','whowins/data6.js','whowins/data7.js','whowins/data8.js','algakki/index.html','algakki/guard.js','bowling/index.html','racing/index.html','drone/index.html','ski/index.html','golf/index.html','golf/clubs/pt.png','golf/clubs/wd.png','golf/clubs/ir.png','golf/clubs/wg.png','golf/clubs/dr.png','truck/index.html','multiply/index.html','multiply/digits.json','music/index.html','uno/index.html','chess/index.html','memory/index.html','daily/index.html','robot/index.html','robot/three.min.js','fonts/fonts.css','fonts/lilita.woff2','fonts/bh108.woff','fonts/bh109.woff','fonts/bh112.woff','fonts/bh117.woff','fonts/bh118.woff','fonts/bh119.woff'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  /* 인터넷이 되면 항상 최신 파일을 받고, 안 될 때만 저장된 파일을 써요 */
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){ const cp=res.clone(); caches.open(V).then(c=>c.put(e.request,cp)); }
    return res;
  }).catch(()=>caches.match(e.request).then(hit=>hit||caches.match('./'))));
});
