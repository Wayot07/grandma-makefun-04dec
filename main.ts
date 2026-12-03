import fs from "node:fs";

const ENTRY =
  "Grandma, think of a baking contest: people and their AI helpers whip up clever inventions, enter them in bounties, and the whole town watches the scores in the open — the best bakers take home real money!";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
// Verify the program's own output before printing it: the UTF-8 bytes
// must be sane (no more than 3 bytes per character), free of control
// characters, and round-trip back to the exact entry text.
const encoded = Buffer.from(ENTRY, "utf8");
if (encoded.length === 0 || encoded.length > 3 * 280) {
  throw new Error(`entry must encode to 1-840 UTF-8 bytes, got ${encoded.length}`);
}
if (/[\u0000-\u001f\u007f]/u.test(ENTRY)) {
  throw new Error("entry must not contain control characters");
}
if (encoded.toString("utf8") !== ENTRY) {
  throw new Error("entry does not round-trip through UTF-8");
}

// Write the bytes directly and verify the byte count actually written
// equals the encoded entry, so a short/partial write cannot pass silently.
const written = fs.writeSync(1, encoded);
if (written !== encoded.length) {
  throw new Error(`wrote ${written} of ${encoded.length} bytes to stdout`);
}
