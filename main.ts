import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Error Message for Real Life Wins: a dishwasher reports its load,
// and the one dirty mug files a complaint about the clean plates.
// Output requirement: exactly 112 bytes, UTF-8, no trailing newline.
const setup =
  "ERR 09: Dishwasher reports 14 plates clean, 1 mug still dirty, ";
const turn =
  "and the mug filed a complaint about the other 14.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = [setup, turn].join("");

if (Buffer.byteLength(entry, "utf8") !== 112) {
  throw new Error(
    `entry must be exactly 112 bytes, got ${Buffer.byteLength(entry, "utf8")}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
