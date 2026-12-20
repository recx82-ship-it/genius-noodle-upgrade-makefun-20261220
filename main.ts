// One Packet, One Genius Upgrade — one sentence, at most 180 characters. Revised after check.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Stir in a spoon of chili crisp, a soft egg and spring onions, and the broth turns glossy, fiery and rich enough to taste like a midnight ramen bar.";
if (line.length > 180) throw new Error(`Line is ${line.length} chars, limit is 180.`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
