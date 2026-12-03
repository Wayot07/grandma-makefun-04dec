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

process.stdout.write(ENTRY);
