import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Drop a soft-boiled egg onto the steaming noodles and let its runny golden yolk melt into the broth, turning the cheap packet into a silky, restaurant-grade ramen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
