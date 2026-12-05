export type VocabularyUnit = 3 | 6 | 9;

export const VOCABULARY_PRACTICE_LETTERS: Readonly<Record<VocabularyUnit, string>> = {
  3: "ABCDEFGHI",
  6: "ABCDEFGH",
  9: "ABCDEFGH",
};

const UNIT_META = {
  3: { topic: "Fun and games", letters: VOCABULARY_PRACTICE_LETTERS[3] },
  6: { topic: "Learning and doing", letters: VOCABULARY_PRACTICE_LETTERS[6] },
  9: { topic: "Coming and going", letters: VOCABULARY_PRACTICE_LETTERS[9] },
} as const;

function chapters(unit: VocabularyUnit) {
  return [
    {
      id: `d1-u${unit}-overview`,
      label: "Overview",
      minutes: 12,
      locked: false,
      hasExercises: false,
      isPractice: false,
    },
    {
      id: `d1-u${unit}-practice`,
      label: "Practice",
      minutes: 25,
      locked: false,
      hasExercises: true,
      isPractice: true,
      exercises: UNIT_META[unit].letters,
    },
  ] as const;
}

export const VOCABULARY_CHAPTERS = {
  3: chapters(3),
  6: chapters(6),
  9: chapters(9),
};
