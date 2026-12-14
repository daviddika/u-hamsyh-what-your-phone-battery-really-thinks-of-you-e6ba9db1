// daviddika/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1
//
// Every battery keeps receipts. Most of the day it says nothing:
// it powers the maps, the messages, the forty minutes of somebody
// else restocking a fridge, and it files each choice away without
// comment. Then the little icon turns red, the percentage drops
// into single figures, and suddenly the witness wants to testify.
//
// This program is the moment of testimony, kept deliberately
// small. The verdict itself lives in entry.txt beside this file,
// because a last-words line should be easy to read, easy to
// count, and impossible to mistake for anything the code invented
// on the fly. My job is only to carry it, unchanged, to the
// output directory: $MAKEFUN_OUTPUT_DIR when that variable is
// set, and /output when it is not.
//
// The line earns its place by refusing to stack complaints. One
// detail does all the work: an ex's story, checked at 2 a.m.,
// while the charger sat ignored. Anyone who has owned a phone
// recognises that hour and that decision, which is why the
// battery does not need to raise its voice. It just notes the
// trade — a glimpse of closure, paid for with its final charge —
// and asks, deadpan, whether the exchange rate was worth it.
//
// Before writing, I check the house rules so the testimony stays
// admissible: the text must be non-blank, exactly one line, no
// more than 25 words, and no more than 200 characters. A battery
// at 3% does not have the energy for a second paragraph, and
// neither does this program.
//
// Node.js standard library only: no network, no clock, nothing
// random, no input beyond the file beside me. Run it twice and
// the same verdict lands in the output, byte for byte, which is
// more consistency than the owner ever showed the charger.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_WORDS = 25;
const MAX_CHARS = 200;

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trim();

function flatline(reason: string): never {
  console.error(`battery gives up: ${reason}`);
  process.exit(1);
}

if (!line) flatline("a blank verdict helps nobody at 3%");
if (line.includes("\n") || line.includes("\r")) {
  flatline("one line arrived wearing several lines");
}

const words = line.split(/\s+/).filter(Boolean).length;
const chars = [...line].length;
if (words > MAX_WORDS) {
  flatline(`${words} words, over the ${MAX_WORDS}-word limit`);
}
if (chars > MAX_CHARS) {
  flatline(`${chars} characters, over the ${MAX_CHARS} limit`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), line, "utf8");
console.log(
  `delivered the verdict (${words} words, ${chars} characters) to ${destination}`,
);
