import type { DestChapterMeta, DestPart, UnitKind } from "../data";
import type { UnitSpec } from "./types";
import { UNITS_REST } from "./units-rest";

const COLORS = ["#8fb4d6", "#1f9d8f", "#5b6fd6", "#2f86ce", "#4aa3e8", "#17a8a0"] as const;

/** Units 7–42 + Reviews R1–R14 (data-driven lessons). */
export const REST_SPECS: readonly UnitSpec[] = UNITS_REST;

/** Catalog order: unit blocks with their review after each group of three units. */
export function orderedRestSpecs(): readonly UnitSpec[] {
  const byKey = new Map(REST_SPECS.map((spec) => [String(spec.key), spec]));
  const order: string[] = [];
  for (let n = 7; n <= 42; n++) {
    order.push(String(n));
    if (n % 3 === 0) order.push(`R${n / 3}`);
  }
  // R1–R2 cover units 1–6 (hand-authored); include them before unit 7 in the sidebar.
  return [
    byKey.get("R1")!,
    byKey.get("R2")!,
    ...order.map((key) => byKey.get(key)!).filter(Boolean),
  ];
}

export function chaptersFromSpec(spec: UnitSpec): readonly DestChapterMeta[] {
  return spec.chapters.map((chapter) => ({
    id: chapter.id,
    label: /^d1-(?:u(?:7|8|9|10)|r[123])-mixed$/.test(chapter.id)
      ? "Workbook practice"
      : chapter.label,
    minutes: chapter.minutes,
    locked: false,
  }));
}

export function partsFromRestSpecs(startColorIndex = 6): readonly DestPart[] {
  return orderedRestSpecs().map((spec, i) => {
    const isReview = typeof spec.key === "string";
    return {
      id: isReview ? `d1-review-${String(spec.key).slice(1)}` : `d1-unit-${spec.key}`,
      number: String(spec.key).replace(/^R/, "R"),
      name: spec.name,
      kind: spec.kind as UnitKind,
      color: COLORS[(startColorIndex + i) % COLORS.length],
      chapters: chaptersFromSpec(spec),
    };
  });
}

export { UnitFromSpec } from "./render-unit";
