import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of Planet Earth: the weather, filed as a broken thermostat.
const review =
  "One star. The thermostat is stuck on 'surprise' — snow in April, a heatwave in October — and the landlord calls it character.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
