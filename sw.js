/* VEGA 오프라인 캐시 */
const C='vega-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const cacheable=u.origin===location.origin||/cdn\.jsdelivr\.net|storage\.googleapis\.com|fonts\.(googleapis|gstatic)\.com|tfhub\.dev|kaggle/.test(u.host);
  if(!cacheable)return;
  e.respondWith((async()=>{const c=await caches.open(C);try{const res=await fetch(r);if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}catch(err){const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});if(hit)return hit;throw err}})());
});
