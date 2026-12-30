self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
e.respondWith(caches.open('auto-v1').then(async c=>{try{const r=await fetch(e.request);c.put(e.request,r.clone());return r}catch(x){return await c.match(e.request)||Response.error()}}))});
