// The last slice believed every promise to come back for it — then the lid shut, the light went out, and the ghosting began.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const LINE = "They all swore they'd come back for me — then the lid shut, the light went out, and I realized I was the slice that got ghosted.";
function emitLine(text: string): string { const dir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output"); if (!existsSync(dir)) { mkdirSync(dir, { recursive: true }); } const target = resolve(dir, "entry.txt"); writeFileSync(target, text, { encoding: "utf8" }); return target; }
const written = emitLine(LINE);
console.log(`Wrote entry to ${written}`);
