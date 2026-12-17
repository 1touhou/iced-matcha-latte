import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Iced Matcha Latte in Grams
4g ceremonial matcha
40g water, 75°C
12g honey
150g cold milk
100g ice
1. Sift matcha into a bowl, add water, whisk in a fast W motion 20-30s until smooth and frothy.
2. Whisk in honey until dissolved.
3. Add ice to a glass, pour in milk, then slowly pour matcha over the ice for clean layers. Stir to drink.
Tip: whisk at 75°C, never boiling — hotter water makes matcha bitter (1:10 matcha:water).`;

if (entry.length < 1 || entry.length > 500) {
  throw new Error(`Entry must be 1-500 characters, got ${entry.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
