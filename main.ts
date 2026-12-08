// Funniest CAPTCHA One-Liner — make.fun
// Writes a single line (<= 200 chars) that a CAPTCHA challenge says to a human
// proving they are not a robot, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the CAPTCHA inverts its own test — it is the one doing the
// selecting, politely, while the human is still proving themselves.
const LINE =
  "Please select all images containing a human. Take your time — I have already selected you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
