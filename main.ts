import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert";

const entry = "$49,240 next Friday: shorts piled in after Thursday's flush, so thin pre-holiday liquidity squeezes them back toward the breakdown level they sold.";

function gate(t: string): boolean {
  return t.length >= 1 && t.length <= 160 && /\$[0-9]/.test(t);
}

assert(gate(entry), "entry must pass gate");
assert(!gate(""), "empty must fail");
assert(!gate("$" + "9".repeat(200)), "overlong must fail");
assert(!gate("Bitcoin goes up next Friday because reasons"), "missing dollar figure must fail");
assert.strictEqual((entry.match(/\$/g) ?? []).length, 1, "exactly one dollar figure");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(dir + "/entry.txt", entry);
assert.strictEqual(readFileSync(dir + "/entry.txt", "utf8"), entry);
console.log(entry);
console.log(entry.length);
