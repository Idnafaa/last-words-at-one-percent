// Last Words at One Percent
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — a phone battery's last words at 1% — to entry.txt in the
// output directory, where the contest's sealed gate checks it is UTF-8
// text of 1 to 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The line, picked from the eight candidates scored in CANDIDATES.md
// against the published judge brief. The brief weighs first that the line
// really is a dying battery's last words, then the laugh, then how
// painfully true it feels — so the line is built in three beats: the
// sacrifice every owner has watched (a phone holding at 1% far longer
// than physics allows), the painfully true payoff (the message it died
// for was "lol", typed and deleted), and a farewell that death itself
// cuts off mid-word, the oldest last-words gag there is.
const LINE = [
  "I held 1% for twenty minutes so you could finish that message.",
  "You typed 'lol' and deleted it. Worth it. Tell the charger I—",
].join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
