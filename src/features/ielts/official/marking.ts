import { listeningBandFromRaw, readingBandFromRaw, type GapDef, type OfficialGroup } from "./types";

export type Answers = Record<number, string>;

/** Case, accents, outer spaces and stray punctuation do not count against spelling; decimal dots stay intact. */
export const normaliseAnswer = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/(?<!\d)\.|(?!\d)\.(?=\s|$)|[,;:!?'"“”‘’]/g, "")
    .replace(/\s+/g, " ");

export interface MarkedRow {
  n: number;
  section: number;
  given: string;
  correct: boolean;
  expected: string;
  why: string;
}

function matchGap(gap: GapDef, given: string, wordBank?: { key: string; label: string }[]) {
  if (wordBank) {
    const key = gap.answer[0];
    const choice = wordBank.find((c) => c.key === key);
    return {
      correct: given.trim().toUpperCase() === key.toUpperCase(),
      expected: choice ? `${key}  ${choice.label}` : key,
    };
  }
  return {
    correct:
      !!given.trim() && gap.answer.some((a) => normaliseAnswer(a) === normaliseAnswer(given)),
    expected: gap.answer.join(" / "),
  };
}

export function markSections(
  sections: { groups: OfficialGroup[] }[],
  answers: Answers,
  kind: "listening" | "reading",
) {
  const rows: MarkedRow[] = [];

  sections.forEach((sec, section) => {
    for (const g of sec.groups) {
      if (g.kind === "tf") {
        for (const q of g.questions) {
          const given = answers[q.n] ?? "";
          rows.push({
            n: q.n,
            section,
            given,
            correct: given === q.answer,
            expected: q.answer,
            why: q.why,
          });
        }
      } else if (g.kind === "mcq") {
        for (const q of g.questions) {
          const given = answers[q.n] ?? "";
          const opt = q.options.find((o) => o.key === q.answer);
          rows.push({
            n: q.n,
            section,
            given,
            correct: given === q.answer,
            expected: opt ? `${q.answer}  ${opt.label}` : q.answer,
            why: q.why,
          });
        }
      } else if (g.kind === "mcq2") {
        // Official "IN EITHER ORDER" marking: each right letter earns 1 mark regardless of slot.
        const [n1, n2] = g.numbers;
        const picked = Array.from(
          new Set(
            [answers[n1] ?? "", answers[n2] ?? ""]
              .map((x) => x.trim().toUpperCase())
              .filter(Boolean),
          ),
        );
        const expectedSet = g.answers.map((x) => x.toUpperCase());
        const rightPicks = picked.filter((x) => expectedSet.includes(x));
        const wrongPicks = picked.filter((x) => !expectedSet.includes(x));
        const missed = expectedSet.filter((x) => !picked.includes(x));
        const labelFor = (key: string) => {
          const opt = g.options.find((o) => o.key === key);
          return opt ? `${key}  ${opt.label}` : key;
        };

        const slot1Right = rightPicks[0];
        rows.push({
          n: n1,
          section,
          given: slot1Right ?? wrongPicks[0] ?? "",
          correct: !!slot1Right,
          expected: `${labelFor(slot1Right ?? missed[0])} (either order: ${g.answers.join(" & ")})`,
          why: g.why,
        });

        const slot2Right = rightPicks[1];
        const slot2Wrong = slot1Right ? wrongPicks[0] : wrongPicks[1];
        const slot2Missed = slot1Right ? missed[0] : missed[1];
        rows.push({
          n: n2,
          section,
          given: slot2Right ?? slot2Wrong ?? "",
          correct: !!slot2Right,
          expected: `${labelFor(slot2Right ?? slot2Missed)} (either order: ${g.answers.join(" & ")})`,
          why: g.why,
        });
      } else if (g.kind === "match") {
        for (const q of g.questions) {
          const given = answers[q.n] ?? "";
          const choice = g.choices.find((c) => c.key === q.answer);
          rows.push({
            n: q.n,
            section,
            given,
            correct: given === q.answer,
            expected: choice?.label ? `${q.answer}  ${choice.label}` : q.answer,
            why: q.why,
          });
        }
      } else if (g.kind === "notes") {
        for (const s of g.sections) {
          for (const item of s.items) {
            if (item.kind !== "gap") continue;
            const given = answers[item.n] ?? "";
            const res = matchGap(item, given);
            rows.push({
              n: item.n,
              section,
              given,
              correct: res.correct,
              expected: res.expected,
              why: item.why,
            });
          }
        }
      } else if (g.kind === "table") {
        for (const gap of g.gaps) {
          const given = answers[gap.n] ?? "";
          const res = matchGap(gap, given);
          rows.push({
            n: gap.n,
            section,
            given,
            correct: res.correct,
            expected: res.expected,
            why: gap.why,
          });
        }
      } else if (g.kind === "summary") {
        for (const gap of g.gaps) {
          const given = answers[gap.n] ?? "";
          const res = matchGap(gap, given, g.choices);
          rows.push({
            n: gap.n,
            section,
            given,
            correct: res.correct,
            expected: res.expected,
            why: gap.why,
          });
        }
      }
    }
  });

  rows.sort((a, b) => a.n - b.n);
  const raw = rows.filter((r) => r.correct).length;
  const band = kind === "listening" ? listeningBandFromRaw(raw) : readingBandFromRaw(raw);
  return { rows, raw, total: rows.length, band };
}
