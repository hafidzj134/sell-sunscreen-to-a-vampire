import { mkdirSync, writeFileSync } from "node:fs";

// One line that sells sunscreen to a vampire: sunrise used to be the
// deadline, now it's just golden hour. 127 characters, inside the 1-199
// gate. Deterministic output, no network, no input.
const LINE =
  "Vampires, sunrise used to be your deadline — now it's just golden hour. One coat of SPF 50, and daylight finally works for you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
