const name="danyfit-gh-70af267b1454", files=["./192.png","./512.png","./app.css","./app.js","./font-license.txt","./font.woff2","./index.html","./licenses.txt","./manifest.webmanifest","./mark.svg","./img/111-0.jpg","./img/111-1.jpg","./img/112-0.jpg","./img/112-1.jpg","./img/41-0.jpg","./img/41-1.jpg","./img/422-0.jpg","./img/422-1.jpg","./img/430-0.jpg","./img/430-1.jpg","./img/431-0.jpg","./img/431-1.jpg","./img/460-0.jpg","./img/460-1.jpg","./img/468-0.jpg","./img/468-1.jpg","./img/469-0.jpg","./img/469-1.jpg","./img/470-0.jpg","./img/470-1.jpg","./img/472-0.jpg","./img/472-1.jpg","./img/634-0.jpg","./img/634-1.jpg","./img/643-0.jpg","./img/643-1.jpg","./img/646-0.jpg","./img/646-1.jpg","./img/659-0.jpg","./img/659-1.jpg","./img/667-0.jpg","./img/667-1.jpg","./img/837-0.jpg","./img/837-1.jpg","./img/847-0.jpg","./img/847-1.jpg","./img/848-0.jpg","./img/848-1.jpg","./img/881-0.jpg","./img/881-1.jpg"];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(name)
      .then((c) =>
        c.addAll(files.map((f) => new Request(f, { cache: "reload" }))),
      )
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((ns) =>
        Promise.all(
          ns
            .filter((n) => n.startsWith("danyfit-gh-") && n !== name)
            .map((n) => caches.delete(n)),
        ),
      )
      .then(() => clients.claim()),
  ),
);
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (
    !url.href.startsWith(self.registration.scope) ||
    url.pathname.startsWith("/__/") ||
    e.request.method != "GET"
  )
    return;
  e.respondWith(
    caches
      .open(name)
      .then(
        async (c) =>
          (await c.match(
            url.pathname.endsWith("/") ? "./index.html" : e.request,
            { ignoreSearch: true },
          )) || fetch(e.request),
      ),
  );
});
