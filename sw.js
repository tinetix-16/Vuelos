// Service worker: red primero (siempre lo último si hay conexión) y copia guardada si no la hay.
// Rodalies y Viajes comparten dominio con esta web, así que solo se tocan las copias que empiezan por "vuelos-".
const CACHE="vuelos-v12";
const SHELL=['./','en.html','nombres-en.js','privacidad.html','privacy.html','ciudades.js','mapa.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('vuelos-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.searchParams.has('comprobar'))return;
  const page=r.mode==='navigate',f=u.pathname.split('/').pop(),key=page?/^(en|privacidad|privacy)\.html$/.test(f)?f:'./':r; // cada idioma guarda su página
  const saved=()=>caches.open(CACHE).then(c=>c.match(key,{ignoreSearch:true}));
  const net=fetch(page?new Request(r.url,{cache:'no-cache'}):r).then(res=>{if(res.ok){const cp=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,cp)))}return res});
  const slow=new Promise(ok=>setTimeout(ok,4000)).then(saved).then(m=>m||net);
  e.respondWith(Promise.race([net,slow]).catch(()=>saved().then(m=>m||Response.error())));
});
// Notificaciones de precio: las manda el servidor de avisos. Al tocarlas se abre ese aviso.
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
  e.waitUntil(self.registration.showNotification(d.t||'Bubble Trip',{body:d.b||(/^es/.test(self.navigator.language)?'Hay novedades en tus avisos.':'There is news in your alerts.'),tag:d.id||'bubble',icon:'icon-192.png',badge:'icon-192.png',data:{id:d.id||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const id=e.notification.data?.id||'',base=self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{const c=l.find(x=>x.url.startsWith(base));if(c){await c.focus().catch(()=>{});c.postMessage({aviso:id})}else await self.clients.openWindow(base+'?aviso='+encodeURIComponent(id))}))});
