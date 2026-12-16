// Kitchen perfumery: an inspired-by Bleu de Chanel recipe in
// grams, from the public notes only. The shape to copy is
// citrus sparkle over a dry woody base, so the citrus oils
// lead by weight, ginger bridges them to the woods, and
// incense stays a whisper underneath.

import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "Citrus-woody eau de toilette, 30 g (original inspired-by blend, not the proprietary formula).",
  "Weigh into a dark bottle: lemon oil 1.2 g, grapefruit oil 1.8 g, mint oil 0.3 g, ginger oil 0.6 g, cedarwood oil 2.4 g, sandalwood oil 1.5 g, incense oil 0.6 g. Add perfumer's alcohol to 30 g total; shake 1 minute.",
  "Macerate sealed in a cool dark cupboard 7 days, shaking daily; the citrus softens and the woods come forward. Rest 24 hours, then decant into a spray bottle, leaving any sediment behind.",
  "Too sharp? Next batch swap 0.3 g lemon for sandalwood. Too flat? Add 0.2 g grapefruit.",
  "Safety: patch-test one spray on the inner elbow, wait 24 hours, stop if it itches or reddens; keep off broken skin, away from eyes, and out of sun on sprayed skin.",
].join("\n");

if (recipe.length > 800) throw new Error(`recipe is ${recipe.length} chars, over the 800 gate`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n");
console.log(`entry.txt written (${recipe.length} chars)`);
