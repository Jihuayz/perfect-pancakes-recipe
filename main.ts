// One-line recipe for the perfect pancakes.
//
// Everything a cook needs tonight, in one breath: the ratio
// (1 cup flour to 3/4 cup milk keeps the batter thick enough to
// climb), the leavening, the rest that lets it hydrate, medium
// heat, the bubble cue for the flip, and the one trick people
// forget — never press the pancake, or the air you just made
// leaves through the spatula.
//
// Deterministic, standard library only, no network. The program
// validates the line against the gate (UTF-8 text, 1-200
// characters, not only white space) before writing it, so a bad
// edit fails loudly here instead of silently at the scorer.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Whisk 1 cup flour, 2 tsp baking powder, 1 tbsp sugar, 1/2 tsp salt, 3/4 cup milk, 1 egg, 2 tbsp melted butter; rest 10 min, fry on medium till bubbles pop, flip once, never press.';

const characters = [...LINE].length; // code points, as the gate counts
if (characters < 1 || characters > 200) {
  throw new Error(`entry is ${characters} characters, outside the 1-200 gate`);
}
if (!LINE.trim()) throw new Error('entry must not be only white space');
if (LINE.includes('\n')) throw new Error('entry must be one line');
for (const needed of ['flour', 'baking powder', 'rest', 'bubbles', 'flip']) {
  if (!LINE.includes(needed)) throw new Error(`recipe must mention ${needed}`);
}

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n');
console.log(`wrote entry.txt (${characters} characters)`);
