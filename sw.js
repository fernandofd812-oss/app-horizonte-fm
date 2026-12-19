const CACHE_NAME = "horizonte-fm-v5";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./config.js",
  "./app.js",
  "./manifest.json",
  "./fundo.jpg",
  "./logo.png",
  "./logo-192.png",
  "./logo-512.png"
];
const NETWORK_FIRST_URLS = new Set(
  ["index.html", "config.js", "styles.css", "app.js"]
    .map(path => new URL(`./${path}`, self.registration.scope).href)
);
const CONFIG_URL = new URL("./config.js", self.registration.scope).href;

function fetchLatest(request) {
  let fetchUrl = request.url;
  if (fetchUrl === CONFIG_URL) {
    const configUrl = new URL(CONFIG_URL);
    configUrl.searchParams.set("v", String(Date.now()));
    fetchUrl = configUrl.href;
  }

  if (request.mode === "navigate") {
    return fetch(new Request(fetchUrl, {
      cache: "no-store",
      credentials: "same-origin",
      headers: { Accept: request.headers.get("Accept") || "text/html" }
    }));
  }
  return fetch(new Request(fetchUrl, {
    cache: "no-store",
    credentials: "same-origin",
    headers: { Accept: request.headers.get("Accept") || "*/*" }
  }));
}

function networkFirst(request, fallbackUrl) {
  return fetchLatest(request)
    .then(response => {
      if (!response.ok || response.type !== "basic") return response;
      return caches.open(CACHE_NAME)
        .then(cache => cache.put(request, response.clone()))
        .catch(error => {
          console.warn("Não foi possível atualizar o cache do app shell.", error);
        })
        .then(() => response);
    })
    .catch(networkError => caches.match(request).then(cached => {
      if (cached) return cached;
      if (!fallbackUrl) throw networkError;
      return caches.match(fallbackUrl).then(fallback => {
        if (fallback) return fallback;
        throw networkError;
      });
    }));
}

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("horizonte-fm-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  const accept = request.headers.get("accept") || "";
  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    url.port === "8612" ||
    request.destination === "audio" ||
    request.headers.has("range") ||
    accept.toLowerCase().includes("audio/mpeg")
  ) return;

  const shellRequest = APP_SHELL.some(path => new URL(path, self.registration.scope).href === url.href);
  const shouldUseNetworkFirst = request.mode === "navigate" || NETWORK_FIRST_URLS.has(url.href);
  if (shouldUseNetworkFirst) {
    const indexUrl = new URL("./index.html", self.registration.scope).href;
    const isIndexRequest = url.href === indexUrl;
    event.respondWith(networkFirst(request, request.mode === "navigate" || isIndexRequest ? indexUrl : undefined));
  } else if (shellRequest) {
    event.respondWith(networkFirst(request));
  }
});
