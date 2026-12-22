const version = "gs-tools-2";
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(version)
      .then((c) =>
        c.addAll([
          "./",
          "pomodoro/",
          "light/",
          "pills/",
          "app.js",
          "style.css",
          "192.png",
          "512.png",
          "app.webmanifest",
        ]),
      )
      .then(() => self.skipWaiting()),
  );
self.onactivate = (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith("gs-tools-") && key !== version)
          await caches.delete(key);
      await clients.claim();
    })(),
  );
self.onfetch = (e) => {
  if (
    e.request.method !== "GET" ||
    !e.request.url.startsWith(self.registration.scope)
  )
    return;
  let key = e.request.url
    .split("?")[0]
    .replace(/index\.html$/, "")
    .replace(/\/(light|pills|pomodoro)$/, "/$1/");
  e.respondWith(
    caches
      .open(version)
      .then(async (c) => (await c.match(key)) || fetch(e.request)),
  );
};
