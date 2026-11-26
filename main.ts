import { mkdirSync, writeFileSync } from "node:fs";

// One Word, One Username, One Reward — entry: the entrant's own make.fun
// username, one word and nothing else. The program writes exactly that
// single word to /output/entry.txt, with no trailing newline, no spaces,
// no explanation, no links and no pitch.
//
// The output is byte-exact on purpose: the gate accepts 1 to 30 UTF-8
// characters, and the judge compares the text as submitted, so the file
// must hold the username alone — "teguharifiant", 13 bytes, nothing more.
const username = "teguharifiant";
const outputPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, username, "utf8");
