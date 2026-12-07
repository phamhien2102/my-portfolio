/** Data for Cambridge Vocab · Unit 23 (Academic Writing Task 1). */

export const UNIT_23_SECTION_TITLES = {
  data: "Data, graphs and tables",
  diagrams: "Diagrams and processes",
} as const;

// ------------------------------
// Opening tips (book p.118)
// ------------------------------

export const UNIT_23_TEST_TIP_OPEN =
  "Before you start writing, look carefully at the information you are given. Pay particular attention to any headings or information about the types of measurement used, e.g. millions / percentages. You should write about the most significant changes and differences. Don’t copy words and phrases directly from the question. Use your own words. Try not to repeat the same words and phrases.";

// ------------------------------
// 1.1 / Match labels to illustrations (book p.118)
// ------------------------------

export const UNIT_23_EX_1_1 = [
  { id: "1", prompt: "pie chart", answers: ["C"] as const },
  { id: "2", prompt: "table", answers: ["F"] as const },
  { id: "3", prompt: "bar chart / bar graph", answers: ["A"] as const },
  { id: "4", prompt: "graph", answers: ["E"] as const },
  { id: "5", prompt: "diagram", answers: ["D"] as const },
  { id: "6", prompt: "flowchart", answers: ["B"] as const },
] as const;

export const UNIT_23_EX_1_1_CHOICES = ["A", "B", "C", "D", "E", "F"] as const;

// ------------------------------
// 1.2 / Writing task graph (book p.119) — reflection / open
// ------------------------------

export const UNIT_23_WRITING_TASK_PROMPT =
  "The graph below shows how much waste is collected and recycled in the US.";

export const UNIT_23_EX_1_2_PROMPT =
  "Look at this writing task. Which data do you think is the most significant?";

// ------------------------------
// 1.3 / Non-significant sentences (book p.119)
// ------------------------------

export const UNIT_23_EX_1_3 = [
  {
    id: "1",
    text: "The amount of waste being recycled rose from 30% to 32% between 2000 and 2005.",
  },
  {
    id: "2",
    text: "The amount of waste material being recycled reached a peak in 1990.",
  },
  {
    id: "3",
    text: "The amount of garbage being collected annually rose from approximately 10 million tonnes to 55 million tonnes between 1990 and 1995.",
  },
  {
    id: "4",
    text: "The amount of garbage being produced each year rose from 5.6 to 8 million tonnes between 1960 and 1970.",
  },
  {
    id: "5",
    text: "The percentage of rubbish being recycled rose from 6.8% to 33.2% between 1970 and 1990.",
  },
] as const;

/** Two sentences that do NOT refer to significant information. */
export const UNIT_23_EX_1_3_ANSWERS = ["1", "4"] as const;

// ------------------------------
// 1.4 / Trend vocabulary sort (book p.119)
// ------------------------------

export const UNIT_23_TREND_POOL = [
  "unchanged",
  "fall",
  "rise",
  "drop",
  "remain steady",
  "reach a high",
  "fluctuate",
  "plunge",
  "upward trend",
  "downward trend",
  "plateau",
  "sharp",
  "steep",
  "unpredictable",
  "static",
  "significant",
  "wildly",
  "constant",
  "reach a low",
  "steadily",
  "rapidly",
  "fixed",
  "peak",
] as const;

export type Unit23TrendColumnId = "fall" | "rise" | "unchanged" | "fluctuate";

export const UNIT_23_TREND_COLUMNS: readonly {
  id: Unit23TrendColumnId;
  label: string;
  example: string;
  words: readonly string[];
}[] = [
  {
    id: "fall",
    label: "↓ fall",
    example: "fall",
    words: [
      "fall",
      "drop",
      "plunge",
      "downward trend",
      "sharp",
      "steep",
      "significant",
      "reach a low",
      "steadily",
      "rapidly",
    ],
  },
  {
    id: "rise",
    label: "↑ rise",
    example: "rise",
    words: [
      "rise",
      "upward trend",
      "sharp",
      "steep",
      "significant",
      "reach a high",
      "steadily",
      "rapidly",
      "peak",
    ],
  },
  {
    id: "unchanged",
    label: "→ unchanged",
    example: "unchanged",
    words: ["unchanged", "remain steady", "constant", "plateau", "fixed", "static"],
  },
  {
    id: "fluctuate",
    label: "↕ fluctuate",
    example: "fluctuate",
    words: ["fluctuate", "unpredictable", "wildly"],
  },
];

// ------------------------------
// 1.5 / Preposition mistakes (book p.120)
// ------------------------------

export const UNIT_23_EX_1_5 = [
  {
    id: "1",
    text: "The amount of garbage being recycled rose by 32% between 1995 and 2005.",
    strike: "by",
    answers: ["to"] as const,
    example: true,
  },
  {
    id: "2",
    text: "The amount of garbage being recycled rose significantly in 1970 and 1990.",
    strike: "in",
    answers: ["between"] as const,
  },
  {
    id: "3",
    text: "The percentage of garbage being recycled rose from 3% between 1970 and 1980.",
    strike: "from",
    answers: ["by"] as const,
  },
  {
    id: "4",
    text: "The amount of garbage being produced rose to 16.2 million tonnes between 1995 and 2005.",
    strike: "to",
    answers: ["from"] as const,
  },
] as const;

// ------------------------------
// 1.6 / Adj+noun ↔ verb+adverb (book p.120)
// ------------------------------

export const UNIT_23_EX_1_6 = [
  {
    id: "1",
    prompt: "There was a significant increase in the number of birds in 1994.",
    answers: [
      "The number of birds increased significantly in 1994.",
      "The number of birds increased significantly in 1994",
    ] as const,
  },
  {
    id: "2",
    prompt: "The number of people attending fell considerably in 2002.",
    answers: [
      "There was a considerable fall in the number of people attending in 2002.",
      "There was a considerable fall in the number of people attending in 2002",
    ] as const,
  },
  {
    id: "3",
    prompt: "The percentage of female students rose dramatically in 1990.",
    answers: [
      "There was a dramatic rise in the percentage of female students in 1990.",
      "There was a dramatic rise in the percentage of female students in 1990",
    ] as const,
  },
  {
    id: "4",
    prompt: "There was a noticeable drop in temperatures between 1880 and 1885.",
    answers: [
      "The temperatures dropped noticeably between 1880 and 1885.",
      "Temperatures dropped noticeably between 1880 and 1885.",
      "The temperatures dropped noticeably between 1880 and 1885",
    ] as const,
  },
  {
    id: "5",
    prompt: "The figures changed constantly between 2001 and 2006.",
    answers: [
      "There was a constant change in the figures between 2001 and 2006.",
      "There was a constant change in the figures between 2001 and 2006",
    ] as const,
  },
  {
    id: "6",
    prompt: "There was a slight increase in temperatures in 1909.",
    answers: [
      "The temperatures increased slightly in 1909.",
      "Temperatures increased slightly in 1909.",
      "The temperatures increased slightly in 1909",
    ] as const,
  },
] as const;

// ------------------------------
// 1.7 / Graph description cloze (book p.120)
// ------------------------------

export const UNIT_23_EX_1_7_BANK = [
  "between",
  "static",
  "compare",
  "rise",
  "peak",
  "dramatic",
  "from",
  "to",
  "increase",
  "steady",
  "fall",
  "in",
  "gradual",
  "by",
] as const;

export const UNIT_23_EX_1_7 = [
  { id: "1", answers: ["between"] as const, example: true },
  { id: "2", answers: ["static", "steady", "low"] as const },
  { id: "3", answers: ["rose", "increased"] as const },
  { id: "4", answers: ["peaked"] as const },
  { id: "5", answers: ["dramatically"] as const },
  { id: "6", answers: ["from"] as const },
  { id: "7", answers: ["to"] as const },
  { id: "8", answers: ["increase", "rise"] as const },
  { id: "9", answers: ["steadily", "gradually"] as const },
  { id: "10", answers: ["fell"] as const },
  { id: "11", answers: ["in"] as const },
  { id: "12", answers: ["gradually", "steadily"] as const },
  { id: "13", answers: ["by"] as const },
  { id: "14", answers: ["compared"] as const },
] as const;

export const UNIT_23_EX_1_7_TEXT = `The graph shows the amount of garbage collected and recycled annually in America {{1}} 1960 and 2005. From 1960 to 1970 the amount of waste being recycled remained fairly {{2}} at just over 6%. However, this figure {{3}} significantly from 1970 to 1990 when it {{4}} at approximately 32% of the total waste collected. On the other hand, the amount of waste being produced increased {{5}} at around the same time, growing {{6}} approximately 10 million tonnes per year {{7}} 55 million tonnes within five years. Following this sharp {{8}} the amount of waste collected has risen {{9}}, while the percentage of waste being recycled actually {{10}} from 32% to 26% {{11}} 1995. Fortunately, recycling has {{12}} increased and {{13}} 2005 it had again reached the same figure as in 1990. However, this figure is still disappointing {{14}} to the total amount of waste that is thrown away.`;

// ------------------------------
// 2.1 / Process diagram questions (book p.121)
// ------------------------------

export const UNIT_23_TEST_TIP_PROCESS =
  "When you are describing a process you need to organise the steps logically. To help signal this, you should use words such as: First, then, next, after this, finally. If you use the conjunction when, be careful to use the simple present tense: The machine switches off when the bag is full. NOT when the bag will be full.";

export const UNIT_23_EX_2_1 = [
  {
    id: "1",
    prompt: "At what stage is something added?",
    answers: [
      "After the gum is strained (flavourings, softeners and sweeteners are added).",
      "After the gum is strained",
      "blending",
      "After straining / at the blending stage",
    ] as const,
  },
  {
    id: "2",
    prompt: "At what stage is something separated?",
    answers: [
      "The liquid is separated from the solid when it is strained.",
      "when it is strained",
      "straining",
      "When the gum is strained",
    ] as const,
  },
  {
    id: "3",
    prompt: "How many different stages are there altogether?",
    answers: ["seven", "7"] as const,
  },
] as const;

// ------------------------------
// 2.2 / Process description cloze (book p.121)
// ------------------------------

export const UNIT_23_NOTE_NO_CONCLUSION =
  "You do not need to write a conclusion in Writing Task 1.";

export const UNIT_23_EX_2_2_BANK = [
  "add",
  "container",
  "first",
  "finally",
  "heat",
  "ingredients",
  "liquid",
  "machine",
  "mixture",
  "next",
  "pass",
  "pieces",
  "place",
  "shapes",
  "show",
  "then",
  "travel",
] as const;

export const UNIT_23_EX_2_2 = [
  { id: "1", answers: ["shows"] as const, example: true },
  { id: "2", answers: ["First"] as const },
  { id: "3", answers: ["pieces"] as const },
  { id: "4", answers: ["container"] as const },
  { id: "5", answers: ["heated"] as const },
  { id: "6", answers: ["then"] as const },
  { id: "7", answers: ["liquid"] as const },
  { id: "8", answers: ["Next", "Then"] as const },
  { id: "9", answers: ["placed"] as const },
  { id: "10", answers: ["container"] as const },
  { id: "11", answers: ["added"] as const },
  { id: "12", answers: ["mixture"] as const },
  { id: "13", answers: ["ingredients"] as const },
  { id: "14", answers: ["passes", "travels"] as const },
  { id: "15", answers: ["machine"] as const },
  { id: "16", answers: ["Next", "Then"] as const },
  { id: "17", answers: ["shapes", "pieces"] as const },
  { id: "18", answers: ["pieces"] as const },
  { id: "19", answers: ["Finally"] as const },
  { id: "20", answers: ["travels", "passes"] as const },
] as const;

export const UNIT_23_EX_2_2_TEXT = `The diagram (1) {{1}} how chewing gum is produced. (2) {{2}} the (3) {{3}} of gum are put into a (4) {{4}} and (5) {{5}} until they form a single mass. This is (6) {{6}} strained until all of the (7) {{7}} has been eliminated. (8) {{8}} the gum is (9) {{9}} into another (10) {{10}} and the desired flavourings, sweeteners and softeners are (11) {{11}}. This (12) {{12}} is blended until all of the (13) {{13}} are mixed together. The gum then (14) {{14}} to a different (15) {{15}} which uses rollers to flatten out the gum. (16) {{16}} the thin sheets of gum are cut into rectangular (17) {{17}} and broken into separate (18) {{18}}. (19) {{19}} the gum (20) {{20}} along a conveyor belt where it is enclosed in packaging ready for distribution.`;
