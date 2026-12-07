/** Unit 13 · The modern world — Globalisation, changing attitudes and trends, Writing Task 1. */

export const UNIT_13_BRANDS = [
  "Nike",
  "Sony",
  "Coca-Cola",
  "Levi's",
  "Versace",
  "Gucci",
  "Adidas",
] as const;

/** Book answer key for 1.1 Q2 — Adidas is listed as UK in the key. */
export const UNIT_13_BRAND_COUNTRIES: Readonly<Record<(typeof UNIT_13_BRANDS)[number], string>> = {
  Nike: "US",
  Sony: "Japan",
  "Coca-Cola": "US",
  "Levi's": "US",
  Versace: "Italy",
  Gucci: "Italy",
  Adidas: "UK",
};

export const UNIT_13_EX_1_1 = [
  `How many of the following brand names do you know? ${UNIT_13_BRANDS.join(", ")}`,
  "Can you name the countries these companies are from?",
  "Can you name a product or brand from your country that is well known in other countries?",
] as const;

/**
 * Book §1.2 — A = Amy, B = Bill. Bold spans are paraphrase targets for §1.3.
 * Q1 is the worked example (way of life → culture).
 */
export const UNIT_13_EX_1_2 = [
  {
    parts: [
      { text: "Globalisation could harm the regional " },
      { text: "way of life", bold: true },
      { text: "." },
    ],
    answers: ["B"],
    paraphrase: ["culture"],
    example: true,
  },
  {
    parts: [
      { text: "Globalisation can help people who live " },
      { text: "within a small area", bold: true },
      { text: "." },
    ],
    answers: ["A"],
    paraphrase: ["local"],
  },
  {
    parts: [
      { text: "Worldwide", bold: true },
      { text: ", more people eat traditional food than fast food." },
    ],
    answers: ["A"],
    paraphrase: ["globally"],
  },
  {
    parts: [
      { text: "People can enjoy products " },
      { text: "from many different cultures", bold: true },
      { text: " today." },
    ],
    answers: ["A"],
    paraphrase: ["multicultural"],
  },
  {
    parts: [
      { text: "Large overseas companies have control over", bold: true },
      { text: " the non-alcoholic drink market." },
    ],
    answers: ["B"],
    paraphrase: [
      "multinationals / is dominated by",
      "multinationals, is dominated by",
      "multinationals is dominated by",
      "big companies / is totally dominated by",
      "multinationals / totally dominated by",
    ],
  },
  {
    parts: [
      { text: "If not for globalisation, companies from different countries would not " },
      { text: "join together", bold: true },
      { text: " to do business." },
    ],
    answers: ["A"],
    paraphrase: ["merge"],
  },
  {
    parts: [
      { text: "People who travel prefer to see " },
      { text: "unusual and exciting", bold: true },
      { text: " things instead of " },
      { text: "symbols", bold: true },
      { text: " used by big companies." },
    ],
    answers: ["B"],
    paraphrase: ["exotic … icons", "exotic ... icons", "exotic / icons", "exotic, icons"],
  },
  {
    parts: [
      { text: "Experiencing something from another country does not take away your " },
      { text: "feeling of belonging to your country", bold: true },
      { text: "." },
    ],
    answers: ["A"],
    paraphrase: ["national identity"],
  },
  {
    parts: [
      { text: "A range of different cultures", bold: true },
      { text: " can be reflected in food bought overseas." },
    ],
    answers: ["A"],
    paraphrase: ["cultural diversity"],
  },
  {
    parts: [
      { text: "No single company " },
      { text: "has complete control over", bold: true },
      { text: " the fashion industry." },
    ],
    answers: ["B"],
    paraphrase: ["have a monopoly over", "has a monopoly over", "a monopoly over"],
  },
] as const;

export const UNIT_13_AB = ["A", "B"] as const;

/** Book §1.4 — noun / adjective word-building. Given cells are fixed. */
export const UNIT_13_WORD_BUILDING = [
  { noun: "culture", adjective: "cultural", nounFixed: true, adjFixed: false },
  { noun: "ethnicity", adjective: "ethnic", nounFixed: false, adjFixed: true },
  { noun: "globalisation", adjective: "global", nounFixed: true, adjFixed: false },
  { noun: "modernisation", adjective: "modern", nounFixed: false, adjFixed: true },
  {
    noun: "multiculturalism",
    adjective: "multicultural",
    nounFixed: false,
    adjFixed: true,
  },
  { noun: "nation", adjective: "national", nounFixed: true, adjFixed: false },
  { noun: "urbanisation", adjective: "urban", nounFixed: false, adjFixed: true },
] as const;

/**
 * Book §2.1 article. `[[…]]` is the worked underline for statement 1.
 * Bold for §2.2 lives on the Yes/No statements, not in the passage.
 */
export const UNIT_13_ARTICLE = `The past 40 years have seen astounding developments: globalisation, the end of the Cold War, the Internet. The next 40 years may bring even more profound changes. In order to predict the future we must first examine the past. Historians see history as being driven by a combination of cumulative long-term trends and short to mid-term [[cycles, each of which contains the seeds of a subsequent but familiar situation]]. There have been many projections about the future which, with the benefit of hindsight, seem rather ridiculous. Who can forget the predictions about the Y2K bug when commentators believed that societies would collapse and satellites would fall from the sky? Unfortunately, as a result, many people today are more sceptical about current predictions concerning global warming.

One of the few areas in which long-term trends can be clearly seen is demographic statistics. These indicate that the population of the world will increase to about eight billion in 2026 and continue to rise to nine billion by 2050, after which it will flatten out. Some societies have birth rates that are already locking their populations into absolute decline. Not only will the populations of each of these societies dwindle, but an increasing proportion will be moving into old age, when they are less productive and use more health resources. However, the weakness of all such predictions is that humans meddle with their own history. Predictions about the future affect how humans act or plan today and ultimately how events unfold. The challenge is to pick the trends that are likely to be prolonged, but to also factor in human influence.`;

/** Book §2.1 — Yes / No. Bold spans are the §2.2 paraphrase targets. Q1 is the worked example. */
export const UNIT_13_EX_2_1 = [
  {
    parts: [
      { text: "A cycle is usually repeated at some time " },
      { text: "in the future", bold: true },
      { text: "." },
    ],
    answers: ["Yes", "Y"],
    evidence: "cycles, each of which contains the seeds of a subsequent but familiar situation.",
    example: true,
  },
  {
    parts: [
      { text: "We can " },
      { text: "look back and understand", bold: true },
      { text: " past predictions." },
    ],
    answers: ["Yes", "Y"],
    evidence:
      "There have been many projections about the future which, with the benefit of hindsight, seem rather ridiculous.",
  },
  {
    parts: [
      { text: "Past predictions have caused people to " },
      { text: "firmly believe in", bold: true },
      { text: " current predictions." },
    ],
    answers: ["No", "N"],
    evidence:
      "many people today are more sceptical about current predictions concerning global warming.",
  },
  {
    parts: [
      { text: "Population figures", bold: true },
      { text: " can be predicted quite accurately." },
    ],
    answers: ["Yes", "Y"],
    evidence:
      "One of the few areas in which long-term trends can be clearly seen is demographic statistics.",
  },
  {
    parts: [
      { text: "Some " },
      { text: "countries", bold: true },
      { text: " are predicted to experience a " },
      { text: "total", bold: true },
      { text: " decline in population." },
    ],
    answers: ["Yes", "Y"],
    evidence:
      "Some societies have birth rates that are already locking their populations into absolute decline.",
  },
  {
    parts: [
      { text: "The " },
      { text: "percentage", bold: true },
      { text: " of elderly people will " },
      { text: "dwindle", bold: true },
      { text: " in some countries." },
    ],
    answers: ["No", "N"],
    evidence: "an increasing proportion will be moving into old age",
  },
  {
    parts: [{ text: "Elderly people " }, { text: "work less", bold: true }, { text: "." }],
    answers: ["Yes", "Y"],
    evidence: "when they are less productive",
  },
  {
    parts: [
      { text: "To make accurate predictions we need to " },
      { text: "take into account", bold: true },
      { text: " " },
      { text: "the effect", bold: true },
      { text: " people have on their environment." },
    ],
    answers: ["Yes", "Y"],
    evidence:
      "pick the trends that are likely to be prolonged, but to also factor in human influence.",
  },
] as const;

export const UNIT_13_YN = ["Yes", "No"] as const;

/**
 * Book §2.2 — paraphrases (or opposites) for the bold words in the 2.1 statements.
 * `gaps` is how many answer fields to show (book marks some as ×2).
 */
export const UNIT_13_EX_2_2 = [
  {
    prompt: "in the future",
    answers: [["subsequent"]],
    example: true,
  },
  {
    prompt: "look back and understand",
    answers: [["with the benefit of hindsight"]],
  },
  {
    prompt: "firmly believe in (opp)",
    answers: [["are sceptical about", "sceptical about", "are skeptical about", "skeptical about"]],
  },
  {
    prompt: "Population figures",
    answers: [["demographics", "demographic"], ["statistics"]],
  },
  {
    prompt: "countries / total",
    answers: [["societies"], ["absolute"]],
  },
  {
    prompt: "percentage / dwindle (opp)",
    answers: [["proportion"], ["increase", "increasing"]],
  },
  {
    prompt: "work less",
    answers: [["are less productive", "less productive"]],
  },
  {
    prompt: "take into account / the effect",
    answers: [["factor in"], ["influence"]],
  },
] as const;

/**
 * Book §2.3 — six mistakes; wrong phrases numbered in the text.
 * Item 1 is the worked example.
 */
export const UNIT_13_EX_2_3 = [
  { id: "1", wrong: "displays", answers: ["shows"], example: true },
  { id: "2", wrong: "of", answers: ["for"] },
  { id: "3", wrong: "per cent", answers: ["percentage"] },
  { id: "4", wrong: "of", answers: ["in"] },
  {
    id: "5",
    wrong: "percentage",
    answers: ["%", "per cent", "percent"],
  },
  { id: "6", wrong: "in", answers: ["to"] },
] as const;

/** Template uses `{{n}}` markers where the numbered wrong phrase sits. */
export const UNIT_13_EX_2_3_TEXT = `The graph {{1}} the actual population of Australia in 2002 and the projected figures {{2}} 2101. The {{3}} of people aged 15–24 is predicted to fall significantly during this period, while there will be an increase {{4}} the percentage of people aged 55–64. In 2002, just under 15 {{5}} of the population was aged between 15 and 24, while in 2101 this is predicted to drop {{6}} approximately 10 per cent.`;

export const UNIT_13_EX_2_4_BANK = [
  "ageing",
  "challenges",
  "compounded",
  "declining",
  "elderly",
  "factors",
  "implications",
  "migrating",
  "population",
  "present",
  "rates",
  "trends",
] as const;

export const UNIT_13_EX_2_4 = [
  { id: "1", answers: ["trends"] },
  { id: "2", answers: ["population"] },
  { id: "3", answers: ["compounded"] },
  { id: "4", answers: ["ageing", "aging"] },
  { id: "5", answers: ["challenges"] },
  { id: "6", answers: ["present"] },
  { id: "7", answers: ["elderly"] },
  { id: "8", answers: ["factors"] },
  { id: "9", answers: ["rates"] },
  { id: "10", answers: ["migrating"] },
  { id: "11", answers: ["declining"] },
  { id: "12", answers: ["implications"] },
] as const;

export const UNIT_13_EX_2_4_TEXT = `If current {{1}} continue, then in some countries the {{2}} is expected to dwindle within the next 50 years. This problem is {{3}} by the fact that not only is the number of inhabitants diminishing, but they are also growing older. This {{4}} population will bring its own {{5}}. At {{6}} there are sufficient younger people to earn money and pay taxes to support the {{7}}. However, within 50 years this will not be the case. There are several possible {{8}} contributing to this problem. First, birth {{9}} in these countries are clearly falling. Second, there could be an increase in the number of people {{10}} away from these areas. The ageing and {{11}} population is expected to have important {{12}} for the labour force and the quality of everyday life.`;

/**
 * Book §3.1 stress keys (answer key p. 145).
 * `stress` is 0-based index of the stressed syllable.
 */
export const UNIT_13_STRESS_PATTERNS = [
  { id: "A", count: 2, stress: 0 }, // ● · — global
  { id: "B", count: 3, stress: 0 }, // ● · · — sceptical
  { id: "C", count: 5, stress: 2 }, // · · ● · · — international
  { id: "D", count: 3, stress: 1 }, // · ● · — domestic
  { id: "E", count: 5, stress: 3 }, // · · · ● · — globalisation
  { id: "F", count: 4, stress: 2 }, // · · ● · — implication
] as const;

export const UNIT_13_STRESS_CHOICES = ["A", "B", "C", "D", "E", "F"] as const;

/**
 * Book §3.1 words in column-major order (4 columns on the page).
 * Pattern A is the worked example for global.
 */
export const UNIT_13_EX_3_1 = [
  { word: "global", answers: ["A"], example: true },
  { word: "globalisation", answers: ["E"] },
  { word: "implication", answers: ["F"] },
  { word: "isolation", answers: ["F"] },
  { word: "culture", answers: ["A"] },
  { word: "domestic", answers: ["D"] },
  { word: "international", answers: ["C"] },
  { word: "local", answers: ["A"] },
  { word: "sceptical", answers: ["B"] },
  { word: "modernisation", answers: ["E"] },
  { word: "national", answers: ["B"] },
  { word: "multicultural", answers: ["C"] },
  { word: "projection", answers: ["D"] },
] as const;

export const UNIT_13_WRITING_PROMPT =
  "The graph below shows the average growth in domestic products in wealthy countries, countries that have adopted a global approach to business and countries that have not.";

export const UNIT_13_WRITING_MODEL = `The chart shows the average GDP growth per decade for three different types of countries over a period of 40 years. In the 1960s the figures for the wealthy countries were by far the highest at close to five per cent per annum. This figure is double that of the non-global countries and three times that of the countries operating on a global level. However, by the 1970s this trend had changed considerably; the globalisers doubled their annual GDP over this period and there was also an increase in the GDP of the non-global countries, while the wealthy countries fell to three per cent per year.

In the 1980s and 90s, as technology made globalisation even easier, the downward trend for the wealthy countries continued falling to a low of two per cent at the end of this period. For the countries who resisted using a global approach to business, the GDP fell sharply to just under one per cent in the 1980s and rose only slightly in the 1990s to 1.5 per cent. On the other hand, for the countries that embraced globalisation, the GDP figures rose significantly throughout this time, and by the 1990s had more than matched the GDP figures for the wealthy countries of the 1960s.`;
