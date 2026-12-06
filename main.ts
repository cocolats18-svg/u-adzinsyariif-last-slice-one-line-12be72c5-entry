// The slice was fought over yesterday, but tonight the lid closes like a crime scene — it is the witness, and the fridge light is its interrogation lamp.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const LINE = "Five hands fought over me yesterday; tonight they closed the lid like I was a witness, and the fridge light is my interrogation lamp.";
function emitLine(text: string): string { const dir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output"); if (!existsSync(dir)) { mkdirSync(dir, { recursive: true }); } const target = resolve(dir, "entry.txt"); writeFileSync(target, text, { encoding: "utf8" }); return target; }
const written = emitLine(LINE);
console.log(`Wrote entry to ${written}`);
