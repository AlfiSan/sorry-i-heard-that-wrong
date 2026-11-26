// Sorry, I Heard That Wrong — make.fun entry
// The program writes one line to /output/entry.txt: the apology a smart
// speaker gives its owner after mishearing them. The line itself is the
// whole entry; the judge reads it two at a time and picks the funnier one.

import { mkdirSync, writeFileSync } from "node:fs";

// The misheard command, in the speaker's own deadpan voice: it heard
// "turn the music down" as "turn your mother down" — and, being a helpful
// device, it did exactly what it thought it heard.
const ENTRY =
  "Sorry, I heard 'turn the music down' as 'turn your mother down.' She has been muted.";

// The gate only accepts 1 to 140 characters of UTF-8 text, one line.
// Refuse to write anything out of spec instead of shipping a bad entry.
const line = ENTRY.trim();
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry out of spec: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
