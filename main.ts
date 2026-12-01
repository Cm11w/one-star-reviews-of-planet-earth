// One-Star Reviews of Planet Earth
// (u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
//
// Writes one plain-text line to entry.txt in the output directory: a
// 1-star review of Planet Earth. The review follows the pattern of the
// strongest one-star reviews in sibling make.fun bounties: a star
// rating up front, one specific consumer complaint with a concrete
// detail, and a short closing punch. Here the complaint is Earth's
// water cycle: the same water has been recycled since the dinosaurs,
// so a paid-for glass of it was once dinosaur pee, and the planet
// still calls it fresh.
//
// Node 22, standard library only. The line is a fixed string, so every
// run writes exactly the same bytes: no input, no clock, no random
// value, and no network.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "★☆☆☆☆ Earth has recycled the same water since the dinosaurs, so the glass I just paid for was once dinosaur pee. 'Fresh', apparently.";

// The competition gate: entry.txt must be UTF-8 text of 1 to 159
// characters, not only white space. Refuse to write anything the gate
// would reject. The checks below hold the line to stricter limits
// than the gate itself, so no counting method can disagree with the
// verdict: the star glyphs are three UTF-8 bytes each, so the byte
// length is capped at 159 as well as the code-point count; the text
// must be a single line with no newline or carriage return; it must
// open with the 1-star rating so it reads as a review from the first
// glyph; and it must survive a UTF-8 encode/decode round trip
// unchanged, which proves the bytes written are valid UTF-8 for
// exactly this text.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 159) {
  throw new Error(`entry must be 1-159 characters, got ${codePoints}`);
}
const utf8Bytes = new TextEncoder().encode(LINE).length;
if (utf8Bytes > 159) {
  throw new Error(`entry must be at most 159 UTF-8 bytes, got ${utf8Bytes}`);
}
if (LINE.includes('\n') || LINE.includes('\r')) {
  throw new Error('entry must be a single line');
}
if (LINE.trim().length === 0) {
  throw new Error('entry must not be only white space');
}
if (!LINE.startsWith('★☆☆☆☆ ')) {
  throw new Error('entry must open with the 1-star rating');
}
if (new TextDecoder('utf-8', { fatal: true }).decode(new TextEncoder().encode(LINE)) !== LINE) {
  throw new Error('entry must round-trip through UTF-8 unchanged');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), LINE, 'utf8');
