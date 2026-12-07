/** Unit 14 · Urbanisation — Problems and solutions, big city life, Reading Section 3. */

export const UNIT_14_EX_1_1 = [
  "time",
  "traffic",
  "people",
  "money",
  "space",
  "work",
  "rubbish",
] as const;

/** Book key: uncountable → too much/little; countable → too many/few. */
export const UNIT_14_EX_1_1_NOTE =
  "Too much / too little with uncountable nouns (traffic, time, money, space, work, rubbish). Too many / too few with countable nouns (people).";

export const UNIT_14_EX_1_2_TOPICS = [
  "time",
  "traffic",
  "people",
  "money",
  "space",
  "work",
  "rubbish",
] as const;

/** Key: work and traffic (and to a limited extent, time). */
export const UNIT_14_EX_1_2_ANSWERS = ["work", "traffic"] as const;

/** Verbs used with problem/issue in 14a (key order). */
export const UNIT_14_EX_1_3_ANSWERS = [
  "face",
  "deal with",
  "cause",
  "tackle",
  "address",
  "raise",
  "resolve",
  "present",
  "identify",
] as const;

export const UNIT_14_EX_1_4 = [
  {
    id: "1",
    before: "One of the biggest problems ",
    after: " the world today is poverty.",
    answers: ["facing"],
  },
  {
    id: "2",
    before: "Your problems won't go away if you ignore them, you need to ",
    after: " them.",
    answers: ["address", "resolve", "deal with", "tackle"],
  },
  {
    id: "3",
    before: "The problem was ",
    after: " by a blocked pipe, which eventually burst.",
    answers: ["caused"],
  },
  {
    id: "4",
    before: "Here is a list of the issues that will be ",
    after: " during the meeting.",
    answers: ["raised", "addressed", "tackled"],
  },
  {
    id: "5",
    before: "Unfortunately we were unable to ",
    after: " the issue, even after two days of talks.",
    answers: ["resolve"],
  },
  {
    id: "6",
    before: "The main speaker did not arrive, which ",
    after: " an awkward problem for the organisers of the conference.",
    answers: ["presented", "posed"],
  },
] as const;

/**
 * Column A verbs → Column B letter (book order of nouns).
 * Book links find → a solution (= E).
 */
export const UNIT_14_EX_1_5 = [
  { verb: "find", answers: ["E"], example: true },
  { verb: "overcome", answers: ["D"] },
  { verb: "solve", answers: ["F"] },
  { verb: "remedy", answers: ["C"] },
  { verb: "resolve", answers: ["B", "F"] },
  { verb: "reach", answers: ["A"] },
] as const;

/** Book column B nouns, lettered A–F for matching. */
export const UNIT_14_EX_1_5_DEFS = [
  { id: "A", label: "a compromise" },
  { id: "B", label: "an issue" },
  { id: "C", label: "a situation" },
  { id: "D", label: "a difficulty" },
  { id: "E", label: "a solution" },
  { id: "F", label: "a problem" },
] as const;

export const UNIT_14_EX_1_5_LETTERS = ["A", "B", "C", "D", "E", "F"] as const;

/** Follow-up: which two verbs with problem / compromise. */
export const UNIT_14_EX_1_5_FOLLOW = {
  problem: ["solve", "resolve"] as const,
  compromise: ["reach", "find"] as const,
};

export const UNIT_14_EX_1_6 = [
  {
    id: "1",
    wrong: "solve the issue",
    prompt: "I am not sure we will ever [[solve the issue]] of unemployment.",
    answers: ["solve the problem", "resolve the issue"],
    example: true,
  },
  {
    id: "2",
    wrong: "resolve a solution",
    prompt: "We need to [[resolve a solution]] to this situation as soon as possible.",
    answers: ["find a solution", "resolve the situation"],
  },
  {
    id: "3",
    wrong: "solve this difficulty",
    prompt: "What can we do to [[solve this difficulty]]?",
    answers: ["overcome this difficulty", "overcome the difficulty"],
  },
  {
    id: "4",
    wrong: "solution the problems",
    prompt: "At last scientists have [[solution the problems]] associated with solar-powered cars.",
    answers: [
      "solved the problems",
      "resolved the problems",
      "found a solution",
      "found a solution to the problems",
    ],
  },
  {
    id: "5",
    wrong: "solve a compromise",
    prompt:
      "Finally, the members of the city council were able to [[solve a compromise]] and the building work was allowed to start.",
    answers: ["reach a compromise", "find a compromise"],
  },
] as const;

export const UNIT_14_EX_1_7 = [
  {
    prompt: "PROBLEM",
    options: ["difficulty", "dilemma", "benefit", "challenge", "obstacle"],
    answers: ["benefit"],
    example: true,
  },
  {
    prompt: "SOLUTION",
    options: ["answer", "key", "remedy", "resolution", "setback"],
    answers: ["setback"],
  },
  {
    prompt: "WORSEN",
    options: ["compound", "deteriorate", "enhance", "exacerbate"],
    answers: ["enhance"],
  },
  {
    prompt: "IMPROVE",
    options: ["advance", "aggravate", "flourish", "progress", "reform"],
    answers: ["aggravate"],
  },
  {
    prompt: "CHANGE",
    options: ["acclimatise", "adapt", "adjust", "amend", "linger", "modify", "transform"],
    answers: ["linger"],
  },
] as const;

export const UNIT_14_EX_1_8_A = ["double", "long", "short", "one"] as const;
export const UNIT_14_EX_1_8_B = ["edged", "sighted", "sided", "term"] as const;

export const UNIT_14_EX_1_8 = [
  {
    id: "1",
    before: "We need a ",
    after: " plan for our transport systems that will take into account future growth.",
    answers: ["long-term"],
  },
  {
    id: "2",
    before: "A warning sign was put at the site of the accident as a ",
    after: " measure until a new wall was built.",
    answers: ["short-term"],
  },
  {
    id: "3",
    before: "This argument appears to be a little ",
    after: ". I'd like to hear the other side as well.",
    answers: ["one-sided"],
  },
  {
    id: "4",
    before:
      "The management agreed to employ five more members of staff, which in hindsight was a very ",
    after: " decision because within a few weeks we were still understaffed.",
    answers: ["short-sighted"],
  },
  {
    id: "5",
    before: "Globalisation is a ",
    after: " sword. It promotes multiculturalism while it erodes the local culture.",
    answers: ["double-edged"],
  },
] as const;

export const UNIT_14_EX_2_1_BANK = [
  "adequate",
  "basic",
  "booming",
  "catastrophic",
  "decent",
  "enormous",
  "pressing",
  "staggering",
] as const;

export const UNIT_14_EX_2_1 = [
  { id: "1", answers: ["booming", "enormous", "staggering"] },
  { id: "2", answers: ["staggering"] },
  { id: "3", answers: ["enormous"] },
  { id: "4", answers: ["basic"] },
  { id: "5", answers: ["adequate", "decent"] },
  { id: "6", answers: ["decent", "basic", "adequate"] },
  { id: "7", answers: ["pressing", "enormous", "catastrophic"] },
  { id: "8", answers: ["catastrophic"] },
] as const;

export const UNIT_14_EX_2_1_TEXT = `The world's population is {{1}}, no more so than in its cities. Today, there are 21 megacities, each containing more than 10 million inhabitants, three-quarters of them in developing nations. By 2020, there are expected to be at least 27 megacities. Such a {{2}} rate of urbanisation brings its own problems, especially in developing nations, where the majority of the megacities will be found.

Employment and educational opportunities are the main attraction of urban centres. But hopes for a better life are often dashed as overpopulation puts an {{3}} strain on the infrastructure of the cities and their ability to provide {{4}} necessities such as clean water and a place to live.

Many rural migrants fail to find {{5}} work, and therefore cannot afford {{6}} housing. In some megacities up to 50 per cent of the residents live in slums. This problem is {{7}}, with the United Nations predicting that half the world's population will be living in cities by next year. If the infrastructure within those cities does not grow at the same rate the result will be {{8}}.`;

export const UNIT_14_EX_2_2 = [
  {
    id: "1",
    prompt: "People that live in a particular place",
    answers: ["inhabitants"],
  },
  {
    id: "2",
    prompt: "Areas of the world that are poorer and have less advanced industries",
    answers: ["developing nations"],
  },
  {
    id: "3",
    prompt: "The process by which more people leave the countryside to live in the city",
    answers: ["urbanisation", "urbanization"],
  },
  {
    id: "4",
    prompt: "The problem of having too many people",
    answers: ["overpopulation"],
  },
  {
    id: "5",
    prompt: "The basic systems and services of a city",
    answers: ["infrastructure"],
  },
  {
    id: "6",
    prompt: "Very poor and crowded areas of a city",
    answers: ["slums"],
  },
] as const;

/**
 * Book §2.3 — noun / verb / adjective.
 * Fixed cells match the printed seeds; row 6 verb is “take …… responsibility”.
 */
export type Unit14WbRow = {
  noun: string;
  verb: string;
  adjective: string;
  nounFixed?: boolean;
  verbFixed?: boolean;
  adjFixed?: boolean;
  /** Printed after the verb gap (book: …… responsibility). */
  verbAfter?: string;
  /** Accept these for the verb gap when verbAfter is set (e.g. take). */
  verbGapAnswers?: readonly string[];
};

export const UNIT_14_WORD_BUILDING: readonly Unit14WbRow[] = [
  { noun: "competition", verb: "compete", adjective: "competing", nounFixed: true },
  { noun: "exclusion", verb: "exclude", adjective: "excluded", adjFixed: true },
  { noun: "inclusion", verb: "include", adjective: "inclusive", verbFixed: true },
  { noun: "isolation", verb: "isolate", adjective: "isolated", verbFixed: true },
  { noun: "poverty", verb: "—", adjective: "poor", adjFixed: true },
  {
    noun: "responsibility",
    verb: "take responsibility",
    adjective: "responsible",
    nounFixed: true,
    verbAfter: "responsibility",
    verbGapAnswers: ["take"],
  },
  { noun: "tolerance", verb: "tolerate", adjective: "tolerant", adjFixed: true },
];

export const UNIT_14_EX_3_1 = [
  "What are the main problems associated with living in a big city?",
  "Can anything be done to solve those problems?",
  "Whose responsibility is it to solve these problems?",
] as const;

/** Book §3.2 — first-letter seeds on each gap (c… / p… / i…). */
export const UNIT_14_EX_3_2 = [
  {
    id: "1",
    template: `Big cities can be overcrowded, so there are a lot of people {{1}} for each job and for accommodation. The lack of jobs usually means that there is a lot of {{2}} in big cities. And although there are a lot of people around you, many people feel very {{3}} in big cities and it's particularly difficult for the elderly.`,
    gaps: [
      { id: "1", seed: "c", answers: ["competing"] },
      { id: "2", seed: "p", answers: ["poverty"] },
      { id: "3", seed: "i", answers: ["isolated"] },
    ],
  },
  {
    id: "2",
    template: `I think we need to be more {{1}} of each other. I think it helps if we try to create small communities within the bigger city so we should try to {{2}} people rather than {{3}} them.`,
    gaps: [
      { id: "1", seed: "t", answers: ["tolerant"] },
      { id: "2", seed: "i", answers: ["include"] },
      { id: "3", seed: "e", answers: ["exclude"] },
    ],
  },
  {
    id: "3",
    template: `Well, we all have to {{1}} for these problems and we can all do something to help. But the government is also {{2}} to a certain extent as well. They need to make sure that the {{3}} are looked after and that they have access to the facilities they need.`,
    gaps: [
      { id: "1", seed: "t", answers: ["take responsibility"] },
      { id: "2", seed: "r", answers: ["responsible"] },
      { id: "3", seed: "p", answers: ["poor"] },
    ],
  },
] as const;

export const UNIT_14_EX_4 = [
  { word: "accepted", answers: ["d"] },
  { word: "crowded", answers: ["d"] },
  { word: "developed", answers: ["t"] },
  { word: "excluded", answers: ["d"] },
  { word: "included", answers: ["d"] },
  { word: "isolated", answers: ["d"] },
  { word: "overpriced", answers: ["t"] },
  { word: "overworked", answers: ["t"] },
  { word: "resolved", answers: ["d"] },
  { word: "stressed", answers: ["t"] },
  { word: "solved", answers: ["d"] },
] as const;

export const UNIT_14_READING_TITLE = "Rags, bones and recycling bins";
export const UNIT_14_READING_BYLINE = "Tim Cooper investigates the history of waste recovery.";

export const UNIT_14_READING_PASSAGE = `As concern mounts that the consumer society may be ecologically unsustainable, historians have begun to interest themselves in past efforts to achieve efficient use of scarce resources. Far from being a recent innovation, recycling and reuse of household cast-offs have a long history. In early modern Britain, one of the most characteristic forms of recycling has been the trade in second-hand clothing, which has survived to the present day in the shape of the ubiquitous charity shop. The cost of buying new ensured that many among the lower orders of eighteenth-century English society relied on second-hand apparel. The rag fairs of the rapidly growing cities and a network of tradesmen and pawnbrokers supplied this trade. Some historians have argued that the second-hand trade played an important role in the nascent development of mass consumerism and fashion; demand was so high that there was a ready market for stolen clothes.

Recycling was not restricted to the clothing trade. A much wider culture of reuse existed. This included, for example, the recycling of building materials from demolished buildings, the repair or reuse of most metal goods, and the use of old rags in the paper industry. The paper industry was almost wholly reliant upon recycling for its raw materials. Recycling was thus an important component of the pre-industrial economy, enabling it to cope with shortages of raw materials and aiding the poor. Pre-industrial recycling was largely a response to chronically low levels of production. After 1800, industrialisation, urbanisation and population growth would see the emergence of a new problem — waste — and give a new significance to recycling.

Of course, the generation of urban waste was not new in itself, but the scale of waste production after 1800 certainly was. The treatment and disposal of domestic waste became a problem of the first order. From the 1850s the problem of human waste disposal was being addressed by the construction of sewerage systems; the domestic refuse problem, however, remained relatively neglected until 1875. Up until 1900 most urban areas relied on private contractors for waste disposal, who operated only with the minimum of environmental regulation. This was the context in which the Victorian dust-yards, immortalised in Charles Dickens' novel Our Mutual Friend, emerged.

These yards sprang up either in or around many major cities in the nineteenth century, but were particularly characteristic of London. The dust-yards made their money by employing men, women and children to sift and sort through the filth in search of items of value, such as rags and metals. These were then sold to contract merchants. A large proportion of the material that remained after sorting was dust and cinders; where possible these were sold as a fertiliser or fuel source, but where no market existed they were dumped either on land or at sea.

The dust-yards were the most notorious of the nineteenth-century waste trades. In Dangerous Trade (1902), industrial health expert Thomas Oliver stated that 'under all circumstances dust-sorting is dirty and disagreeable work'. The uniquely unpleasant conditions of the yards meant that dust-women formed 'a class by themselves, and so the work becomes more or less hereditary'. The workers also received marginal reward for their efforts. By 1900 the average wages of women in contractors' yards in London were only between seven and eight shillings per week. As a result the dust-yards were increasingly controversial by the end of the nineteenth century. At the same time, the waste continued to grow. The 1875 Public Health Act had given local authorities a legal responsibility to remove and dispose of domestic waste. However, the last years of the century saw a solution to the apparently insoluble problem of what to do with the refuse of Britain's cities. A means, in the eyes of experts, to achieve the perfect removal of waste without resort to either the dust-yard or the tip: the incinerator.`;

export const UNIT_14_TEST_NOTES = [
  { id: 1, answers: ["clothing", "clothes", "apparel"] },
  { id: 2, answers: ["building materials"] },
  { id: 3, answers: ["metal"] },
  { id: 4, answers: ["paper"] },
  { id: 5, answers: ["raw materials", "materials"] },
  { id: 6, answers: ["the poor", "poor"] },
  { id: 7, answers: ["industrialisation", "industrialization"] },
] as const;

export const UNIT_14_TEST_FLOW = [
  { id: 8, answers: ["private contractors"] },
  { id: 9, answers: ["dust-yard", "dust-yards", "dust yard", "dust yards"] },
  { id: 10, answers: ["dust", "cinders"] },
  { id: 11, answers: ["cinders", "dust"] },
  { id: 12, answers: ["fuel"] },
  { id: 13, answers: ["sea"] },
] as const;

export const UNIT_14_TEST_MCQ = [
  {
    prompt:
      "In the final paragraph, what are we told about waste disposal at the end of the nineteenth century?",
    options: [
      { letter: "A", text: "It was a respected business." },
      { letter: "B", text: "The work was relatively well-paid." },
      { letter: "C", text: "Authorities decided to burn the waste." },
      { letter: "D", text: "Disposal of waste had not yet been regulated." },
    ],
    answers: ["C"],
  },
] as const;
