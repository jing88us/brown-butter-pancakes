// One-Line Recipe for the Perfect Pancakes
//
// A single sentence, at most 200 characters, that a cook can follow
// tonight: the flour-to-buttermilk ratio, baking powder for lift,
// a 10-minute rest, medium-low heat, and the bubble cue for flipping.
// The memorable part is doubled: brown butter for flavour and a
// whipped egg white folded in last for height, then never pressing
// the pancake flat in the pan.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Whisk 1 cup flour, 2 tsp baking powder, 1 tbsp sugar, ½ tsp salt, ¾ cup buttermilk, 1 yolk, 2 tbsp brown butter; fold in whipped white, rest 10 min, fry medium-low, flip when bubbles pop—never press.";

if (recipe.length > 200) {
  throw new Error(`recipe is ${recipe.length} characters, over the 200 limit`);
}
if (recipe.includes("\n")) {
  throw new Error("recipe must be one line");
}
if (recipe.trim() !== recipe || recipe.trim().length === 0) {
  throw new Error("recipe must be non-empty with no leading or trailing space");
}
if (!recipe.endsWith(".") || recipe.slice(0, -1).includes(".")) {
  throw new Error("recipe must be a single sentence ending in one period");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe + "\n", "utf8");
console.log(`${recipe} (${recipe.length}/200 characters)`);
