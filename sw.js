// नेटवर्क पहले, इंटरनेट न हो तो आख़िरी सेव किया पेज
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open("ff1").then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request)));
});
