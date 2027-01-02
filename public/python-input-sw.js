// Lets a Python program wait for the student to type.
//
// Python runs in a worker, and input() has to stop that worker until there is
// an answer. A worker can only stop like that on a slow request, so input()
// requests /__techlab-input/<id>, and this service worker holds the request
// until the page sends the answer. Nothing leaves the browser.
// All other requests are left alone: this doesn't cache anything.

const PATH = "/__techlab-input/";
const HOLD = 4000; // then the worker asks again, so the browser never sees a stuck request
const answers = new Map(), waiting = new Map();

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("message", (e) => {
  const { type, id, value } = e.data || {};
  if (type === "claim") e.waitUntil(self.clients.claim());
  if (type === "answer") {
    answers.set(id, value);
    waiting.get(id)?.();
  }
});

const reply = (body) => new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(PATH)) return;
  const id = url.pathname.slice(PATH.length);
  if (id === "check") { e.respondWith(reply({ ok: true })); return; }
  e.respondWith(new Promise((done) => {
    const finish = () => {
      clearTimeout(timer); waiting.delete(id);
      if (!answers.has(id)) { done(reply({ wait: true })); return; }
      const value = answers.get(id);
      answers.delete(id);
      done(reply({ value }));
    };
    const timer = setTimeout(finish, HOLD);
    waiting.set(id, finish);
    if (answers.has(id)) finish();
  }));
});
