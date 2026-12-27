// Whitespace Squeezer: normalize the blanks of the one file in /input and
// write the result to the matching file in /output, as fast as possible.
//
// A blank is a space (0x20) or a tab (0x09) and a line ends at a newline
// (0x0A); every other byte is ordinary text. That includes every byte of a
// multi-byte UTF-8 character, so the work can be done on raw bytes without
// decoding: each run of blanks between two other characters of a line
// becomes one space, a run at the start or end of a line disappears, and
// the newlines themselves are kept exactly as they are.
//
// The output is never longer than the input, so the buffer is compacted in
// place: r reads, w writes, and w never passes r. The loops are split by
// state so the hot paths carry no state checks: at a line start blanks are
// skipped, inside text a tight loop copies ordinary bytes (anything above
// 0x20) until a byte at or below it needs a closer look, and a blank run
// is skipped in its own tight loop before deciding whether one space is
// owed. The lag r - w never shrinks (a blank run adds its length, the owed
// space takes back at most one), so while w still equals r the output so
// far is the input itself and text runs are only scanned, not copied; a
// lone space separator keeps that alignment, anything else ends it for
// good. Reading a[r] at r == n yields undefined, which fails every test
// below and stops each inner loop, so they need no bounds check.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input").find((entry) => entry.endsWith(".in"));
const a = readFileSync("/input/" + name);
const n = a.length;
let w = 0;
let r = 0;
outer: while (r < n) {
  let c = a[r];
  while (c === 32 || c === 9) c = a[++r];
  if (r >= n) break;
  if (c === 10) {
    a[w++] = 10;
    r++;
    continue;
  }
  for (;;) {
    if (w === r) {
      while (a[r] > 32) r++;
      w = r;
    } else {
      while (a[r] > 32) a[w++] = a[r++];
    }
    c = a[r];
    if (c === 32 || c === 9) {
      const blankStart = r;
      while (c === 32 || c === 9) c = a[++r];
      if (c > 32) {
        if (w === blankStart && r - blankStart === 1 && a[blankStart] === 32) {
          w = r;
        } else {
          a[w++] = 32;
        }
        continue;
      }
      if (r >= n) break outer;
      if (c === 10) {
        a[w++] = 10;
        r++;
        continue outer;
      }
      // An ordinary control byte after the blanks: the space is still owed.
      a[w++] = 32;
      a[w++] = c;
      r++;
    } else if (c === 10) {
      a[w++] = 10;
      r++;
      continue outer;
    } else if (r >= n) {
      break outer;
    } else {
      // An ordinary control byte (vertical tab, form feed, ...).
      a[w++] = c;
      r++;
    }
  }
}
writeFileSync("/output/" + name.slice(0, -3) + ".out", a.subarray(0, w));
