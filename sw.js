// يحفظ الصفحة عشان تفتح بدون نت
const N="dhikri-v1",F=["./","index.html","https://cdn.jsdelivr.net/npm/adhan@4.4.3/lib/bundles/adhan.umd.min.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F))));
self.addEventListener("fetch",e=>e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(N).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request))));
