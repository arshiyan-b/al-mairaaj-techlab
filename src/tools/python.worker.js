// Runs Python away from the page, so a program that never ends can be stopped
// and input() can wait for an answer.
let ready, live = false;

/** One request to the service worker, which this worker waits for. */
function request(id) {
  const r = new XMLHttpRequest();
  r.open("GET", `/__techlab-input/${id}`, false);
  r.send();
  return JSON.parse(r.responseText);
}
const canWait = () => { try { return request("check").ok === true; } catch { return false; } };

// Set again for each run
let listed = [], write = () => {}, flush = () => {};

/** Called by Python for input(): shows the prompt and returns what was typed. */
function ask(prompt) {
  write(prompt);
  let value;
  if (live) {
    flush();
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    self.postMessage({ type: "ask", id });
    let failures = 0;
    while (value === undefined) {
      try { const r = request(id); failures = 0; if (!r.wait) value = r.value; } catch (e) { if (++failures > 20) throw e; }
    }
    self.postMessage({ type: "answered", id });
  } else if (listed.length) value = listed.shift();
  else return null;
  write(`${value}\n`);
  flush();
  return value;
}

const load = async (wantsLive) => {
  live = wantsLive && canWait();
  const base = `${self.location.origin}/pyodide/`;
  const { loadPyodide } = await import(/* @vite-ignore */ `${base}pyodide.mjs`);
  const py = await loadPyodide({ indexURL: base });
  py.registerJsModule("_techlab", { ask: (prompt) => ask(prompt) ?? undefined });
  py.runPython(`
import builtins, sys
from _techlab import ask as _ask
def _input(prompt="", /):
    sys.stdout.flush()
    value = _ask(str(prompt))
    if value is None:
        raise EOFError("The program asked for another input. Add one more line to the inputs box.")
    return value
builtins.input = _input
`);
  py.setStdin({ stdin: () => ask("") });
  return py;
};

const LIMIT = 100_000;
self.onmessage = async ({ data }) => {
  if (data.type === "load") {
    ready ??= load(data.live);
    try { await ready; self.postMessage({ type: "ready", live }); } catch (e) { self.postMessage({ type: "failed", message: String(e) }); }
    return;
  }
  const py = await ready;
  const decoder = new TextDecoder();
  let held = "", total = 0, last = 0;
  listed = [...data.inputs];
  flush = () => { if (held) self.postMessage({ type: "output", text: held }); held = ""; last = Date.now(); };
  write = (text) => {
    if (total < LIMIT) { held += text; total += text.length; if (total >= LIMIT) held += "\nOnly the first part of the output is shown."; }
    if (Date.now() - last > 80) flush();
  };
  const bytes = { write: (b) => { write(decoder.decode(b, { stream: true })); return b.length; } };
  py.setStdout(bytes); py.setStderr(bytes);
  const scope = py.toPy({ __name__: "__main__" });
  let error = null;
  try {
    await py.runPythonAsync(data.code, { globals: scope, filename: "program.py" });
  } catch (e) {
    const text = String(e.message || e);
    const found = [...text.matchAll(/File "program\.py", line (\d+)/g)];
    error = { line: found.length ? Number(found[found.length - 1][1]) : null, message: text.trim().split("\n").pop() };
  }
  py.runPython("import sys; sys.stdout.flush()");
  scope.destroy();
  flush();
  self.postMessage({ type: "done", error });
};
