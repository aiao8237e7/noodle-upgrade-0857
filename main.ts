import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Crack a jammy soft-boiled egg over the steaming noodles and watch its golden yolk spill into the broth, turning the cheap packet into a rich, velvety, restaurant-grade ramen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
