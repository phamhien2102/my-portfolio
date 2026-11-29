// node src/features/ielts/official/check.mjs — verifies official Listening & Reading question numbering and keys.
import { readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

const dataDir = path.join(path.dirname(new URL(import.meta.url).pathname), "data");
const problems = [];
const bad = (ctx, msg) => problems.push(`${ctx}: ${msg}`);

function collectNumbers(groups, ctx) {
  const nums = [];
  for (const g of groups) {
    if (g.kind === "tf" || g.kind === "mcq" || g.kind === "match") {
      for (const q of g.questions) {
        nums.push(q.n);
        if (!q.why || q.why.length < 8) bad(ctx, `Q${q.n} missing explanation`);
      }
    } else if (g.kind === "mcq2") {
      nums.push(...g.numbers);
      if (g.answers.length !== 2) bad(ctx, `${g.title} must have 2 answers`);
      for (const a of g.answers) {
        if (!g.options.some((o) => o.key === a)) bad(ctx, `${g.title} answer ${a} not in options`);
      }
    } else if (g.kind === "notes") {
      for (const s of g.sections) {
        for (const item of s.items) {
          if (item.kind !== "gap") continue;
          nums.push(item.n);
          if (!item.text.includes("____")) bad(ctx, `Q${item.n} note missing ____`);
          if (!item.answer?.length) bad(ctx, `Q${item.n} missing answer`);
        }
      }
    } else if (g.kind === "table") {
      const joined = g.rows.flat().join(" ");
      for (const gap of g.gaps) {
        nums.push(gap.n);
        if (!joined.includes(`{{${gap.n}}}`))
          bad(ctx, `Q${gap.n} placeholder {{${gap.n}}} missing in table`);
      }
    } else if (g.kind === "summary") {
      const joined = g.paragraphs.join(" ");
      for (const gap of g.gaps) {
        nums.push(gap.n);
        if (!joined.includes(`{{${gap.n}}}`))
          bad(ctx, `Q${gap.n} placeholder {{${gap.n}}} missing in summary`);
        if (g.choices && !g.choices.some((c) => c.key === gap.answer[0]))
          bad(ctx, `Q${gap.n} answer ${gap.answer[0]} not in choices`);
      }
    }
  }
  return nums;
}

for (const file of readdirSync(dataDir).filter((f) => f.endsWith("-listening.ts"))) {
  const mod = await import(pathToFileURL(path.join(dataDir, file)).href);
  const test = Object.values(mod).find((v) => v && v.parts);
  const nums = test.parts.flatMap((p) => collectNumbers(p.groups, `${file} P${p.part}`));
  nums.sort((a, b) => a - b);
  if (nums.length !== 40 || nums.some((n, i) => n !== i + 1))
    bad(file, `expected 1..40, got ${nums.join(",")}`);
  console.log(`${file}: ${nums.length} Listening questions OK`);
}

for (const file of readdirSync(dataDir).filter((f) => f.endsWith("-reading.ts"))) {
  const mod = await import(pathToFileURL(path.join(dataDir, file)).href);
  const test = Object.values(mod).find((v) => v && v.passages);
  const nums = test.passages.flatMap((p, i) => collectNumbers(p.groups, `${file} P${i + 1}`));
  nums.sort((a, b) => a - b);
  if (nums.length !== 40 || nums.some((n, i) => n !== i + 1))
    bad(file, `expected 1..40, got ${nums.join(",")}`);
  console.log(`${file}: ${nums.length} Reading questions OK`);
}

if (problems.length) {
  console.error("\nPROBLEMS:\n" + problems.join("\n"));
  process.exit(1);
}
console.log("All official papers OK");
