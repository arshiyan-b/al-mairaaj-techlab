// Runs Python away from the page, so a program that never ends can be stopped.
let ready;
const load = async () => {
  const base = `${self.location.origin}/pyodide/`;
  const { loadPyodide } = await import(/* @vite-ignore */ `${base}pyodide.mjs`);
  const py = await loadPyodide({ indexURL: base });
  await py.runPythonAsync(`
import builtins
_waiting = []
def _input(prompt=""):
    if not _waiting:
        raise EOFError("The program asked for another input. Add one more line to the inputs box.")
    value = _waiting.pop(0)
    print(str(prompt) + value)
    return value
builtins.input = _input
`);
  return py;
};

const LIMIT = 100_000;
self.onmessage = async ({ data }) => {
  if (data.type === "load") { ready ??= load(); try { await ready; self.postMessage({ type: "ready" }); } catch (e) { self.postMessage({ type: "failed", message: String(e) }); } return; }
  const py = await ready;
  const decoder = new TextDecoder();
  let waiting = "", total = 0, last = 0;
  const flush = () => { if (waiting) self.postMessage({ type: "output", text: waiting }); waiting = ""; last = Date.now(); };
  const write = (bytes) => {
    const text = decoder.decode(bytes, { stream: true });
    if (total < LIMIT) { waiting += text; total += text.length; if (total >= LIMIT) waiting += "\nOnly the first part of the output is shown."; }
    if (Date.now() - last > 80) flush();
    return bytes.length;
  };
  py.setStdout({ write }); py.setStderr({ write });
  const scope = py.toPy({ __name__: "__main__" });
  let error = null;
  try {
    const lines = py.toPy(data.inputs);
    py.globals.get("_waiting").clear(); py.globals.get("_waiting").extend(lines); lines.destroy();
    await py.runPythonAsync(data.code, { globals: scope, filename: "program.py" });
    py.runPython("import sys; sys.stdout.flush()");
  } catch (e) {
    const text = String(e.message || e);
    const found = [...text.matchAll(/File "program\.py", line (\d+)/g)];
    error = { line: found.length ? Number(found[found.length - 1][1]) : null, message: text.trim().split("\n").pop() };
  }
  scope.destroy();
  flush();
  self.postMessage({ type: "done", error });
};
