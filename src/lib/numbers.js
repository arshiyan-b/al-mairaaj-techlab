// Conversions between denary, binary and hexadecimal, with the working.

export const BASES = { denary: 10, binary: 2, hexadecimal: 16 };
const MAX = 65535;

export function readNumber(text, base) {
  const clean = text.replace(/[\s_]/g, "").toUpperCase();
  if (!clean) throw new Error("Type a number to convert.");
  if (base === "denary" && /^-\d+$/.test(clean)) {
    const n = Number(clean);
    if (n < -128) throw new Error("Eight bits of two's complement only go down to -128.");
    return n;
  }
  const allowed = { denary: /^\d+$/, binary: /^[01]+$/, hexadecimal: /^[0-9A-F]+$/ }[base];
  if (!allowed.test(clean)) throw new Error({ denary: "Denary uses the digits 0 to 9.", binary: "Binary uses only 0 and 1.", hexadecimal: "Hexadecimal uses 0 to 9 and A to F." }[base]);
  const n = parseInt(clean, BASES[base]);
  if (n > MAX) throw new Error(`The largest number here is ${MAX}, which is 16 bits.`);
  return n;
}

export function convert(n) {
  const width = n < 0 || n < 256 ? 8 : 16;
  const binary = (n < 0 ? n + 256 : n).toString(2).padStart(width, "0");
  return {
    width, binary,
    hexadecimal: parseInt(binary, 2).toString(16).toUpperCase().padStart(width / 4, "0"),
    unsigned: parseInt(binary, 2),
    signed: binary[0] === "1" ? parseInt(binary, 2) - 2 ** width : parseInt(binary, 2),
  };
}

/** Dividing by 2 until nothing is left. The remainders read upwards are the binary. */
export function divisions(n) {
  const steps = [];
  do { steps.push({ n, half: Math.floor(n / 2), left: n % 2 }); n = Math.floor(n / 2); } while (n > 0);
  return steps;
}
