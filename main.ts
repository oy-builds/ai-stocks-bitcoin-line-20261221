import { mkdirSync, writeFileSync } from "node:fs";

// Final call: AI must earn a perfection premium already in the price,
// while Bitcoin's fixed scarcity only has to outlast lingering doubt.
const line =
  "Bitcoin beats AI stocks over the next 12 months: AI is priced for perfection it must now earn, Bitcoin is priced for doubt scarcity will erase.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line.length, line);
