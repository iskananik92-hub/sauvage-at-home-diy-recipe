// Sauvage at Home: One DIY Recipe
// make.fun competition u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82
// Writes one short DIY recipe recreating the Dior Sauvage scent at home
// from its public notes to /output/entry.txt (or ./output/entry.txt
// when /output is not writable locally). No network, no secrets, no inputs.

import { mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join } from "node:path";

const ENTRY = `Sauvage at Home — 10 ml concentrate

Top: Calabrian bergamot essential oil, 18 drops. Heart: lavender essential oil, 12 drops; Sichuan pepper CO2 extract, 6 drops; star anise essential oil, 2 drops — no more. Base: ambroxan 10% dilution, 10 drops; vanilla absolute, 4 drops.

Mix in a 15 ml amber bottle, in this order: base first, then heart, bergamot last, so the fresh top sits on the spicy heart. Swirl 30 seconds.

Macerate 14 days in a dark cupboard at room temperature, shaking it once a day. Then dilute: add 8 ml perfumer's alcohol to the 2 ml concentrate to make a 20% eau de parfum. Rest 48 hours more before wearing.

Safety: patch test — one drop on the inner forearm, wait 48 hours before wearing it. Perfumer's alcohol is flammable: mix away from flames, open a window for ventilation, and store the bottle upright in a cool dark place, away from children. One extra drop of star anise turns it from fresh to liquorice — measure twice.`;

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. Enforce it here and fail loudly.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(
    `entry length ${chars} characters is outside the 1-1000 gate range`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

// Prefer /output (the grader's path); fall back to ./output locally.
function pickOutputDir(): string {
  for (const dir of ["/output", join(process.cwd(), "output")]) {
    try {
      mkdirSync(dir, { recursive: true });
      accessSync(dir, constants.W_OK);
      return dir;
    } catch {
      // Not writable here; try the next candidate.
    }
  }
  throw new Error("no writable output directory (/output or ./output)");
}

const outDir = pickOutputDir();
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify what was actually written, not just what we intended.
const written = (await import("node:fs")).readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry.txt does not match the entry text");
}
const writtenChars = [...written].length;
if (writtenChars < 1 || writtenChars > 1000 || written.trim().length === 0) {
  throw new Error(
    `written entry.txt fails the gate: ${writtenChars} characters`,
  );
}
console.log(`wrote ${outPath} (${writtenChars} characters)`);
