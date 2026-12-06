import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$44,850. Liquidation forced selling is exhausted after the crash low held, so short covering lifts Bitcoin, but trapped longs sell the relief bounce before it reclaims the prior daily closes.";

mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/output")) {
  rmSync(join("/output", name), { recursive: true, force: true });
}
writeFileSync("/output/entry.txt", entry, "utf8");
