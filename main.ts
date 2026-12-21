import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One committed call for the next 12 months: Bitcoin over AI stocks.
// The mechanism is asymmetry of expectations. AI equities are priced
// as if a vast capex binge will earn flawless returns; Bitcoin is
// priced for doubt even though its fixed supply faces relentless ETF
// bids. The second bar is far easier to clear than the first.
const ENTRY =
  "Bitcoin beats AI stocks over the next 12 months: AI is priced for flawless returns on a capex binge; Bitcoin is priced for doubt while fixed supply meets relentless ETF bids.";

// Output target: an explicit path argument wins, then the harness's
// MAKEFUN_OUTPUT_DIR, then the sealed gate's /output/entry.txt.
const out =
  process.argv[2] ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt");

// The sealed gate accepts one non-blank UTF-8 line of 1 to 180
// characters. Fail loudly here rather than write a line that scores 0.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry is ${ENTRY.length} characters, not 1-180`);
}
if (ENTRY.trim() !== ENTRY || /[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line with no surrounding space");
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");

// Read back and byte-compare, so a truncated or re-encoded write is
// caught now instead of at the gate.
const written = readFileSync(out);
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error(`read-back mismatch: wrote ${ENTRY.length} characters`);
}
