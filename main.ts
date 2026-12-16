// Save the Oversalted Soup — a deterministic rescue plan for a full pot
// of oversalted vegetable soup, with guests arriving in 20 minutes.
// Node 22, standard library only: no network, no randomness, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The plan itself. Three ideas do the real work, in order of impact:
//   1. Remove some salty broth (and keep it — it is free seasoning later),
//      so dilution does not turn the pot into a thin, overflowing soup.
//   2. Replace that volume with hot water plus unsalted bulk that cooks
//      fast; mashing a little potato puts back the body dilution took.
//   3. Only then balance what is left with acid, fat, and a pinch of
//      sugar, which soften how salty each spoonful tastes.
const plan = [
  "1. Ladle 2 cups salty broth into a jar; freeze later as seasoning, so nothing is wasted.",
  "2. Add 3 cups hot water, 2 small-diced potatoes (or 1 cup rice), and 2 finely chopped carrots. Simmer 12 minutes until tender; mash some potato in the pot to restore body.",
  "3. Stir in 1 tablespoon lemon juice or vinegar, 1 tablespoon olive oil or butter, and a pinch of sugar. Taste.",
  "4. Still salty? Add 1 more cup hot water, simmer 3 minutes, then serve with plain bread. Total: about 15 minutes.",
  "Why it works: extra water and unsalted vegetables dilute salt, while acid and fat soften its bite.",
].join("\n");

// Gate checks: the whole entry must be 1-780 characters and at most
// 120 words. Fail loudly rather than write an entry that cannot pass.
const wordCount = plan.split(/\s+/).filter(Boolean).length;
if (plan.length < 1 || plan.length > 780) {
  throw new Error(`entry is ${plan.length} characters; must be 1-780`);
}
if (wordCount > 120) {
  throw new Error(`entry is ${wordCount} words; must be at most 120`);
}

// Write to the grader's output path, falling back to a local file and
// finally to stdout alone if the filesystem refuses both.
const candidates = ["/output/entry.txt", "./entry.txt"];
let written = false;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, plan + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Try the next candidate; stdout below is the last resort.
  }
}
if (!written) {
  // Nothing else to do — the printed plan is the fallback delivery.
}
console.log(plan);
