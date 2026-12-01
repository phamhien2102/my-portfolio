const sections = [
  ["topic", "Topic vocabulary", 12],
  ["phrasal-verbs", "Phrasal verbs", 6],
  ["prepositional-phrases", "Prepositional phrases", 5],
  ["word-formation", "Word formation", 9],
  ["word-patterns", "Word patterns", 8],
] as const;

export type VocabularyUnit = 3 | 6 | 9;

function chapters(unit: VocabularyUnit, topicId: string, exerciseGroups: readonly string[]) {
  return sections.map(([section, label, minutes], index) => ({
    section,
    id: section === "topic" ? topicId : `d1-u${unit}-${section}`,
    label,
    minutes,
    locked: false,
    hasExercises: Boolean(exerciseGroups[index]),
    exercises: exerciseGroups[index],
  }));
}

export const VOCABULARY_CHAPTERS = {
  3: chapters(3, "d1-u3-words", ["ABC", "D", "E", "FG", "HI"]),
  6: chapters(6, "d1-u6-school-words", ["ABC", "D", "E", "F", "GH"]),
  9: chapters(9, "d1-u9-travel", ["ABC", "DE", "F", "G", "H"]),
};
