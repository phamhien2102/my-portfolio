export type CvChapterMeta = {
  id: string;
  label: string;
  locked: boolean;
  hasExercises?: boolean;
  isPractice?: boolean;
  /** Topic section vs end-of-unit test practice. */
  kind?: "topic" | "test";
};

export type CvPart = {
  id: string;
  number: string;
  name: string;
  kind: "Unit" | "Test";
  chapters: readonly CvChapterMeta[];
};

/** Pauline Cullen — Cambridge Vocabulary for IELTS (with answers). */
/** Titles from the book Map of the book. */
export const CV_UNIT_TITLES: readonly string[] = [
  "Growing up",
  "Mental and physical development",
  "Keeping fit",
  "Lifestyles",
  "Student life",
  "Effective communication",
  "On the move",
  "Through the ages",
  "The natural world",
  "Reaching for the skies",
  "Design and innovation",
  "Information technology",
  "The modern world",
  "Urbanisation",
  "The green revolution",
  "The energy crisis",
  "Talking business",
  "The law",
  "The media",
  "The arts",
  "Language building 1",
  "Language building 2",
  "Academic Writing Task 1",
  "Academic Writing Task 2",
  "General Training Writing",
];

type UnitMap = {
  topics: readonly string[];
  /** Optional Map-of-the-book Topics line (when it differs from joining `topics`). */
  subtitle?: string;
  testPractice?: string;
};

/**
 * Map of the book — each topic becomes its own sidebar section;
 * test practice (when present) is a final section.
 */
export const CV_UNIT_MAP: readonly UnitMap[] = [
  {
    topics: ["Relationships", "Families and early learning"],
    subtitle: "Relationships, families and early learning",
    testPractice: "Listening Section 1",
  },
  {
    topics: ["The body", "The mind"],
    testPractice: "Speaking Part 2 · GT Writing Task 1",
  },
  {
    topics: ["Diet", "Health and exercise"],
    testPractice: "Academic Reading",
  },
  {
    topics: ["Life", "Leisure"],
    testPractice: "Listening Section 2",
  },
  {
    topics: ["Study", "Education", "Research"],
    testPractice: "GT Reading Section 2",
  },
  {
    topics: ["Language", "Linguistics"],
    testPractice: "Academic Reading",
  },
  {
    topics: ["Tourism", "Travel"],
    testPractice: "GT Reading Section 1",
  },
  {
    topics: ["Time", "History"],
    testPractice: "Listening Section 4",
  },
  {
    topics: ["Flora and fauna", "Agriculture"],
    testPractice: "Academic / GT Reading Section 3",
  },
  {
    topics: ["Space", "The planets"],
    testPractice: "Listening Section 3",
  },
  {
    topics: ["Building", "Engineering"],
    testPractice: "Academic Reading",
  },
  {
    topics: ["Telecommunications", "Computers and technology"],
    testPractice: "Speaking Parts 1–3",
  },
  {
    topics: ["Globalisation", "Changing attitudes and trends"],
    testPractice: "Academic Writing Task 1",
  },
  {
    topics: ["Problems and solutions", "Big city life"],
    testPractice: "Academic / GT Reading Section 3",
  },
  {
    topics: ["The environment", "Climate change and pollution"],
    testPractice: "Academic Writing Task 1 (process)",
  },
  {
    topics: ["Natural resources", "Alternative fuels"],
    testPractice: "Academic Reading",
  },
  {
    topics: ["Employment", "Management and marketing"],
    testPractice: "GT Writing Task 1 · Academic Writing Task 2",
  },
  {
    topics: ["Crime", "Punishment"],
    testPractice: "GT Writing Task 2",
  },
  {
    topics: ["The news", "Fame"],
    testPractice: "Academic Writing Task 2",
  },
  {
    topics: ["Art appreciation", "The performing arts"],
    testPractice: "Academic Reading",
  },
  { topics: ["Using a dictionary", "Word families"] },
  { topics: ["Learning vocabulary", "Collocation"] },
  { topics: ["Data, graphs and tables", "Diagrams and processes"] },
  { topics: ["Linking words", "Opinion words", "Register"] },
  { topics: ["Writing Task 1", "Writing Task 2"] },
];

function slugify(label: string) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function unitPart(n: number, locked: boolean): CvPart {
  const map = CV_UNIT_MAP[n - 1] ?? { topics: ["Practice"] };
  const chapters: CvChapterMeta[] = map.topics.map((label, index) => ({
    id: `cv-u${n}-${slugify(label) || `topic-${index + 1}`}`,
    label,
    locked,
    hasExercises: !locked,
    isPractice: true,
    kind: "topic",
  }));
  if (map.testPractice) {
    chapters.push({
      id: `cv-u${n}-test`,
      label: `Test practice · ${map.testPractice}`,
      locked,
      hasExercises: !locked,
      isPractice: true,
      kind: "test",
    });
  }
  return {
    id: `cv-unit-${n}`,
    number: String(n),
    name: CV_UNIT_TITLES[n - 1] ?? `Unit ${n}`,
    kind: "Unit",
    chapters,
  };
}

const TEST_ORDINALS = ["One", "Two", "Three", "Four", "Five"] as const;

function testPart(n: number, locked: boolean): CvPart {
  const ordinal = TEST_ORDINALS[n - 1] ?? String(n);
  const from = (n - 1) * 5 + 1;
  const to = n * 5;
  return {
    id: `cv-test-${n}`,
    number: `T${n}`,
    name: `Test ${ordinal}`,
    kind: "Test",
    chapters: [
      {
        id: `cv-t${n}`,
        label: `Test ${ordinal} (Units ${from}–${to})`,
        locked,
        hasExercises: !locked,
        isPractice: true,
        kind: "test",
      },
    ],
  };
}

/** Units 1–25 with a progress test after every five units. Units 1–25 + Tests 1–5 unlocked. */
export const CV_PARTS: readonly CvPart[] = [
  unitPart(1, false),
  unitPart(2, false),
  unitPart(3, false),
  unitPart(4, false),
  unitPart(5, false),
  testPart(1, false),
  unitPart(6, false),
  unitPart(7, false),
  unitPart(8, false),
  unitPart(9, false),
  unitPart(10, false),
  testPart(2, false),
  unitPart(11, false),
  unitPart(12, false),
  unitPart(13, false),
  unitPart(14, false),
  unitPart(15, false),
  testPart(3, false),
  unitPart(16, false),
  unitPart(17, false),
  unitPart(18, false),
  unitPart(19, false),
  unitPart(20, false),
  testPart(4, false),
  unitPart(21, false),
  unitPart(22, false),
  unitPart(23, false),
  unitPart(24, false),
  unitPart(25, false),
  testPart(5, false),
];

export const CV_TITLE = "Cambridge Vocabulary for IELTS";

/** Stable ids for Unit 1 sections (used by chapter components). */
export const CV_U1 = {
  relationships: "cv-u1-relationships",
  families: "cv-u1-families-and-early-learning",
  test: "cv-u1-test",
} as const;

/** Stable ids for Unit 2 sections (used by chapter components). */
export const CV_U2 = {
  body: "cv-u2-the-body",
  mind: "cv-u2-the-mind",
  test: "cv-u2-test",
} as const;

/** Stable ids for Unit 3 sections (used by chapter components). */
export const CV_U3 = {
  diet: "cv-u3-diet",
  health: "cv-u3-health-and-exercise",
  test: "cv-u3-test",
} as const;

/** Stable ids for Unit 4 sections (used by chapter components). */
export const CV_U4 = {
  life: "cv-u4-life",
  leisure: "cv-u4-leisure",
  test: "cv-u4-test",
} as const;

/** Stable ids for Unit 5 sections (used by chapter components). */
export const CV_U5 = {
  study: "cv-u5-study",
  education: "cv-u5-education",
  research: "cv-u5-research",
  test: "cv-u5-test",
} as const;

/** Stable ids for Unit 6 sections (used by chapter components). */
export const CV_U6 = {
  language: "cv-u6-language",
  linguistics: "cv-u6-linguistics",
  test: "cv-u6-test",
} as const;

/** Stable ids for Unit 7 sections (used by chapter components). */
export const CV_U7 = {
  tourism: "cv-u7-tourism",
  travel: "cv-u7-travel",
  test: "cv-u7-test",
} as const;

/** Stable ids for Unit 8 sections (used by chapter components). */
export const CV_U8 = {
  time: "cv-u8-time",
  history: "cv-u8-history",
  test: "cv-u8-test",
} as const;

/** Stable ids for Unit 9 sections (used by chapter components). */
export const CV_U9 = {
  flora: "cv-u9-flora-and-fauna",
  agriculture: "cv-u9-agriculture",
  test: "cv-u9-test",
} as const;

/** Stable ids for Unit 10 sections (used by chapter components). */
export const CV_U10 = {
  space: "cv-u10-space",
  planets: "cv-u10-the-planets",
  test: "cv-u10-test",
} as const;

/** Stable ids for Unit 11 sections (used by chapter components). */
export const CV_U11 = {
  building: "cv-u11-building",
  engineering: "cv-u11-engineering",
  test: "cv-u11-test",
} as const;

/** Stable ids for Unit 12 sections (used by chapter components). */
export const CV_U12 = {
  telecom: "cv-u12-telecommunications",
  computers: "cv-u12-computers-and-technology",
  test: "cv-u12-test",
} as const;

/** Stable ids for Unit 13 sections (used by chapter components). */
export const CV_U13 = {
  globalisation: "cv-u13-globalisation",
  trends: "cv-u13-changing-attitudes-and-trends",
  test: "cv-u13-test",
} as const;

/** Stable ids for Unit 14 sections (used by chapter components). */
export const CV_U14 = {
  problems: "cv-u14-problems-and-solutions",
  city: "cv-u14-big-city-life",
  test: "cv-u14-test",
} as const;

/** Stable ids for Unit 15 sections (used by chapter components). */
export const CV_U15 = {
  environment: "cv-u15-the-environment",
  climate: "cv-u15-climate-change-and-pollution",
  test: "cv-u15-test",
} as const;

/** Stable ids for Unit 16 sections (used by chapter components). */
export const CV_U16 = {
  resources: "cv-u16-natural-resources",
  fuels: "cv-u16-alternative-fuels",
  test: "cv-u16-test",
} as const;

/** Stable ids for Unit 17 sections (used by chapter components). */
export const CV_U17 = {
  employment: "cv-u17-employment",
  marketing: "cv-u17-management-and-marketing",
  test: "cv-u17-test",
} as const;

/** Stable ids for Unit 18 sections (used by chapter components). */
export const CV_U18 = {
  crime: "cv-u18-crime",
  punishment: "cv-u18-punishment",
  test: "cv-u18-test",
} as const;

/** Stable ids for Unit 19 sections (used by chapter components). */
export const CV_U19 = {
  news: "cv-u19-the-news",
  fame: "cv-u19-fame",
  test: "cv-u19-test",
} as const;

/** Stable ids for Unit 20 sections (used by chapter components). */
export const CV_U20 = {
  appreciation: "cv-u20-art-appreciation",
  performing: "cv-u20-the-performing-arts",
  test: "cv-u20-test",
} as const;

/** Stable ids for Unit 21 sections (used by chapter components). */
export const CV_U21 = {
  usingDictionary: "cv-u21-using-a-dictionary",
  wordFamilies: "cv-u21-word-families",
} as const;

/** Stable ids for Unit 22 sections (used by chapter components). */
export const CV_U22 = {
  learning: "cv-u22-learning-vocabulary",
  collocation: "cv-u22-collocation",
} as const;

/** Stable ids for Unit 23 sections (used by chapter components). */
export const CV_U23 = {
  data: "cv-u23-data-graphs-and-tables",
  diagrams: "cv-u23-diagrams-and-processes",
} as const;

/** Stable ids for Unit 24 sections (used by chapter components). */
export const CV_U24 = {
  linking: "cv-u24-linking-words",
  opinion: "cv-u24-opinion-words",
  register: "cv-u24-register",
} as const;

/** Stable ids for Unit 25 sections (used by chapter components). */
export const CV_U25 = {
  letters: "cv-u25-writing-task-1",
  essays: "cv-u25-writing-task-2",
} as const;

/** Book Map subtitle under the unit title (topics joined, or test practice label). */
export function cvUnitSubtitle(unitNumber: string | number): string {
  const n = typeof unitNumber === "string" ? Number(unitNumber) : unitNumber;
  if (!Number.isFinite(n) || n < 1) return "";
  const map = CV_UNIT_MAP[n - 1];
  if (!map) return "";
  if (map.subtitle) return map.subtitle;
  if (map.topics.length) return map.topics.join(", ");
  return map.testPractice ?? "";
}
