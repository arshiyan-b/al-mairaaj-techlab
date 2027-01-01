// Python runs in the browser with Pyodide. Its files are large and never
// change between releases, so they are copied to public/pyodide at build time
// instead of being kept in git.
import { cp, mkdir } from "node:fs/promises";

const from = new URL("../node_modules/pyodide/", import.meta.url);
const to = new URL("../public/pyodide/", import.meta.url);
await mkdir(to, { recursive: true });
for (const file of ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"]) await cp(new URL(file, from), new URL(file, to));
