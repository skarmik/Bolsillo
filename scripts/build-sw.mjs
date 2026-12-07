import { createHash } from "node:crypto";
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT_DIR = path.resolve("out");
const SW_PATH = path.join(OUT_DIR, "sw.js");

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

const files = await walk(OUT_DIR);

const precache = [];
const fingerprint = [];
for (const file of files) {
  const relative = path.relative(OUT_DIR, file).split(path.sep).join("/");
  if (relative === "sw.js" || relative.endsWith(".map")) continue;

  const info = await stat(file);
  fingerprint.push(`${relative}:${info.size}`);

  if (relative === "index.html") {
    precache.push("/");
  } else {
    precache.push(`/${relative}`);
  }
}

const version = createHash("sha256").update(fingerprint.sort().join("|")).digest("hex").slice(0, 10);
const cacheName = `bolsillo-${version}`;

const sw = `/* Bolsillo service worker — generated ${new Date().toISOString()} */
const CACHE_NAME = ${JSON.stringify(cacheName)};
const PRECACHE = ${JSON.stringify(precache, null, 2)};

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(PRECACHE);
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key.startsWith("bolsillo-") && key !== CACHE_NAME).map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const network = await fetch(request);
          if (network && network.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, network.clone());
          }
          return network;
        } catch {
          const cached = await caches.match(request);
          if (cached) return cached;
          const shell = await caches.match("/");
          if (shell) return shell;
          return new Response(
            "<!doctype html><meta charset='utf-8'><title>Bolsillo sin conexión</title><style>body{font-family:system-ui;background:#f5f6f3;color:#18211c;display:grid;place-items:center;height:100vh;margin:0}div{text-align:center;padding:24px}p{color:#5c6a62}</style><div><h1>Bolsillo</h1><p>No hay una copia disponible. Abre la app una vez con conexión.</p></div>",
            { headers: { "Content-Type": "text/html; charset=utf-8" }, status: 200 }
          );
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(request);
      if (cached) return cached;

      try {
        const response = await fetch(request);
        if (response && response.ok && response.type === "basic") {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone());
        }
        return response;
      } catch {
        return new Response("", { status: 504, statusText: "Offline" });
      }
    })()
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    (async () => {
      const allClients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      for (const client of allClients) {
        if (new URL(client.url).origin === self.location.origin) {
          await client.focus();
          return;
        }
      }
      await self.clients.openWindow("/");
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});
`;

await writeFile(SW_PATH, sw, "utf8");

const sizeKb = (Buffer.byteLength(sw) / 1024).toFixed(1);
console.log(`[bolsillo] sw.js generado: ${precache.length} archivos precargados, ${sizeKb} kB (${cacheName})`);
