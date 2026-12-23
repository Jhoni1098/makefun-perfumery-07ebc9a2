// Kitchen Perfumery: an inspired-by Santal 33 formula (Node stdlib only).
// Writes one concise recipe card to MAKEFUN_OUTPUT_DIR/entry.txt, or
// /output/entry.txt in the grader. Gate: UTF-8 text, 1-1000 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Note = { name: string; grams: number };
const tiers: Record<string, Note[]> = {
  Top: [
    { name: "cardamom EO", grams: 0.3 },
    { name: "bergamot FCF EO", grams: 0.2 },
    { name: "violet leaf abs. 10% in DPG", grams: 0.2 },
  ],
  Heart: [
    { name: "Hedione", grams: 1.2 },
    { name: "methyl ionone gamma", grams: 0.8 },
    { name: "orris butter 15% irones", grams: 0.1 },
  ],
  Base: [
    { name: "Javanol", grams: 1.5 },
    { name: "Sandalore", grams: 1.2 },
    { name: "Iso E Super", grams: 2.0 },
    { name: "Ambroxan", grams: 0.8 },
    { name: "Virginia cedarwood EO", grams: 0.7 },
    { name: "cypriol EO", grams: 0.2 },
    { name: "ethylene brassylate", grams: 0.6 },
    { name: "isobutyl quinoline 1% in DPG", grams: 0.2 },
  ],
};

const line = (label: string, notes: Note[]): string =>
  `${label}: ` + notes.map((n) => `${n.name} ${n.grams.toFixed(2)}g`).join(", ");

const total = Object.values(tiers).flat().reduce((s, n) => s + n.grams, 0);
if (Math.abs(total - 10) > 0.001) throw new Error(`concentrate must total 10.00g, got ${total}`);

const entry = [
  "Sandalwood 33, kitchen (10g concentrate)",
  line("Top", tiers.Top) + ".",
  line("Heart", tiers.Heart) + ".",
  line("Base", tiers.Base) + ".",
  "Dilute 18% EdP: 1.80g concentrate + 8.20g perfumer's alcohol (SDA 40B).",
  "On a 0.01g scale, weigh base-to-top in amber glass; pre-dissolve Ambroxan in alcohol (warm gently, no flame). Rest concentrate 48h, dilute, macerate 3-4 weeks dark, shake daily week 1. Chill, filter if hazy, rest 48h.",
  "Creamy sandalwood leads; cardamom/violet lift, ionones add powdery iris, cypriol/quinoline give dry papyrus-leather, not smoke.",
  "Patch test: 1 spray inner forearm, wait 24h; stop if red/itchy. Avoid eyes/broken skin; do not ingest; keep from children/flame. FCF bergamot limits phototoxicity; skip sun on fresh spray.",
].join("\n") + "\n";

const chars = [...entry].length;
if (chars < 1 || chars > 1000 || !entry.trim()) throw new Error(`gate: ${chars} chars`);
for (const need of ["Top:", "Heart:", "Base:", "18%", "macerate", "Patch test"]) {
  if (!entry.includes(need)) throw new Error(`missing ${need}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars, concentrate ${total.toFixed(2)}g)`);
