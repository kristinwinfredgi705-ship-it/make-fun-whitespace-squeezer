# make-fun-whitespace-squeezer

[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/kristinwinfredgi705-ship-it/make-fun-whitespace-squeezer/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/kristinwinfredgi705-ship-it/make-fun-whitespace-squeezer/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Reads the single file in `/input`, squeezes every run of spaces and tabs
inside a line to one space, trims blanks from both ends of every line,
keeps the newline structure byte for byte, and writes the result to the
matching file in `/output`. Only space (0x20) and tab (0x09) are blanks
and only LF (0x0A) ends a line; every other byte — vertical tabs, form
feeds, Unicode spaces, byte-order marks, multi-byte UTF-8 — is ordinary
text and passes through unchanged, so the program works on raw bytes
with no decoding. Node.js 22, built-in modules only, tuned for least CPU
time: `main.ts` is a one-line import of `main.mjs` (skipping type
stripping on the real code), which makes a single in-place pass over the
input buffer with state-split loops (line-start blank skip / tight text
copy / blank-run skip), scanning without copying while the output still
equals the input prefix, and allocating nothing beyond the input itself.
