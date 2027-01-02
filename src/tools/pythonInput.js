// The page's side of public/python-input-sw.js.

const soon = (promise, ms) => Promise.race([promise, new Promise((_, no) => setTimeout(() => no(new Error("too slow")), ms))]);

/** Gets the service worker ready. False means this browser can't do it. */
export async function prepareInput() {
  const sw = typeof navigator !== "undefined" && navigator.serviceWorker;
  if (!sw) return false;
  try {
    await sw.register("/python-input-sw.js");
    const { active } = await soon(sw.ready, 5000);
    if (!sw.controller) {
      // First visit, or a hard reload: ask it to take charge of this page
      const taken = new Promise((yes) => sw.addEventListener("controllerchange", yes, { once: true }));
      active.postMessage({ type: "claim" });
      await soon(taken, 3000);
    }
    return true;
  } catch { return false; }
}

/** Sends what was typed to the waiting program. Call the result to stop resending. */
export function sendAnswer(id, value) {
  const send = async () => (await navigator.serviceWorker.ready).active.postMessage({ type: "answer", id, value });
  send();
  const again = setInterval(send, 1500); // in case the browser restarted the service worker
  return () => clearInterval(again);
}
