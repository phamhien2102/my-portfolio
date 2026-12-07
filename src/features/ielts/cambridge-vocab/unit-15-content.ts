/** Unit 15 · The green revolution — environment, climate change, Writing Task 1 process. */

export const UNIT_15_EX_1_1 = [
  "We should educate the public about our environment by handing out leaflets.",
  "Within a few years we will have solved all of our pollution problems.",
  "Within the next ten years the only chemicals we use will be environmentally friendly ones.",
] as const;

/** Book §1.2 — adjective pairs for My opinion / Speaker A / Speaker B (Track 15a). */
export const UNIT_15_EX_1_2 = [
  {
    id: "1",
    pair: ["useful", "useless"] as const,
    speakerA: ["useful"],
    speakerB: ["useless"],
  },
  {
    id: "2",
    pair: ["possible", "impossible"] as const,
    speakerA: ["impossible"],
    speakerB: ["possible"],
  },
  {
    id: "3",
    pair: ["likely", "unlikely"] as const,
    speakerA: ["unlikely"],
    speakerB: ["likely"],
  },
] as const;

/** Book §1.3 — synonym columns; beneficial is the printed seed under useful. */
export const UNIT_15_EX_1_3_BANK = [
  "achievable",
  "advantageous",
  "conceivable",
  "doubtful",
  "feasible",
  "fruitless",
  "futile",
  "impracticable",
  "improbable",
  "liable",
  "pointless",
  "probable",
  "questionable",
  "unattainable",
  "unfeasible",
  "viable",
  "worthwhile",
] as const;

export const UNIT_15_EX_1_3_COLUMNS = [
  {
    id: "useful",
    label: "useful",
    seed: ["beneficial"] as const,
    answers: ["worthwhile", "advantageous"] as const,
  },
  {
    id: "useless",
    label: "useless",
    seed: [] as const,
    answers: ["pointless", "futile", "fruitless"] as const,
  },
  {
    id: "possible",
    label: "possible",
    seed: [] as const,
    answers: ["conceivable", "feasible", "viable", "achievable"] as const,
  },
  {
    id: "impossible",
    label: "impossible",
    seed: [] as const,
    answers: ["unattainable", "impracticable", "unfeasible"] as const,
  },
  {
    id: "likely",
    label: "likely",
    seed: [] as const,
    answers: ["liable", "probable"] as const,
  },
  {
    id: "unlikely",
    label: "unlikely",
    seed: [] as const,
    answers: ["improbable", "questionable", "doubtful"] as const,
  },
] as const;

export const UNIT_15_VOCAB_NOTE_1 =
  "The prefix re- is often used to mean that something is done again: reuse, revegetate. The prefix de- is used to show that something is removed: decaffeinated, deforestation.";

export const UNIT_15_EX_2_1_BANK = [
  "acid",
  "biodiversity",
  "contaminated",
  "deforestation",
  "drought",
  "ecosystems",
  "emissions",
  "environmental",
  "erosion",
  "exhaust",
  "fertilisers",
  "greenhouse",
  "waste",
] as const;

export const UNIT_15_EX_2_1 = [
  { id: "1", answers: ["ecosystems"] },
  { id: "2", answers: ["environmental"] },
  { id: "3", answers: ["emissions"] },
  { id: "4", answers: ["acid"] },
  { id: "5", answers: ["greenhouse"] },
  { id: "6", answers: ["exhaust"] },
  { id: "7", answers: ["drought"] },
  { id: "8", answers: ["biodiversity"] },
  { id: "9", answers: ["contaminated"] },
  { id: "10", answers: ["deforestation"] },
  { id: "11", answers: ["erosion"] },
  { id: "12", answers: ["fertilisers", "fertilizers"] },
  { id: "13", answers: ["waste"] },
] as const;

/**
 * Book §2.1 passage (pp. 78–79). `{{n}}` = bank gaps; `**word**` = bold targets for §2.2.
 */
export const UNIT_15_EX_2_1_TEXT = `The advances made by humans have made us the dominant species on our planet. However, several eminent scientists are concerned that we have become too successful, that our way of life is putting an **unprecedented** strain on the Earth's {{1}} and threatening our future as a species. We are confronting {{2}} problems that are more **taxing** than ever before, some of them seemingly **insoluble**. Many of the Earth's crises are **chronic** and **inexorably** linked. Pollution is an obvious example of this affecting our air, water and soil.

The air is polluted by {{3}} produced by cars and industry. Through {{4}} rain and {{5}} gases these same {{6}} fumes can have a **devastating** impact on our climate. Climate change is arguably the greatest environmental challenge facing our planet with increased storms, floods, {{7}} and species losses predicted. This will **inevitably** have a negative impact on {{8}} and thus our ecosystem.

The soil is {{9}} by factories and power stations which can leave heavy metals in the soil. Other human activities such as the overdevelopment of land and the clearing of trees also take their toll on the quality of our soil; {{10}} has been shown to cause soil {{11}}. Certain farming practices can also pollute the land through the use of chemical pesticides and {{12}}. This contamination in turn affects our rivers and waterways and damages life there. The chemicals enter our food chain, moving from fish to mammals to us. Our crops are also grown on land that is far from **pristine**. Affected species include the polar bear, so not even the Arctic is **immune**.

Reducing {{13}} and clearing up pollution costs money. Yet it is our quest for wealth that generates so much of the refuse. There is an urgent need to find a way of life that is less damaging to the Earth. This is not easy, but it is **vital**, because pollution is **pervasive** and often life-threatening.`;

/** Book §2.2 — synonyms for the bold words; item 1 is the worked example. */
export const UNIT_15_EX_2_2 = [
  {
    id: "1",
    prompt: "unspoiled",
    answers: ["pristine"],
    example: true,
  },
  { id: "2", prompt: "crucial", answers: ["vital"] },
  { id: "3", prompt: "unparalleled", answers: ["unprecedented"] },
  { id: "4", prompt: "extremely harmful", answers: ["devastating"] },
  { id: "5", prompt: "insurmountable", answers: ["insoluble"] },
  { id: "6", prompt: "unaffected", answers: ["immune"] },
  { id: "7", prompt: "omnipresent", answers: ["pervasive"] },
  {
    id: "8",
    prompt: "unavoidably (×2)",
    answers: ["inexorably", "inevitably"],
    dual: true,
  },
  { id: "9", prompt: "persistent", answers: ["chronic"] },
  { id: "10", prompt: "challenging", answers: ["taxing"] },
] as const;

export const UNIT_15_EX_3 = [
  "What do you think is the greatest environmental threat we face today?",
  "What can the government do to help protect the environment?",
  "What can we as individuals do?",
] as const;

export const UNIT_15_EX_4_1_BANK = [
  "contaminate",
  "danger",
  "dispose",
  "erode",
  "pollute",
  "recycle",
  "risk",
  "sustain",
  "threat",
] as const;

/**
 * Book §4.1 — answers to speaking Qs in §3; `hint` is the bracketed root word after each gap.
 * Item 1 is the printed example (underlined).
 */
export const UNIT_15_EX_4_1 = [
  {
    id: "1",
    hint: "threat",
    answers: ["under threat from", "being threatened by"],
    example: true,
  },
  { id: "2", hint: "pollute", answers: ["pollution"] },
  { id: "3", hint: "danger", answers: ["in danger of"] },
  { id: "4", hint: "erode", answers: ["erosion"] },
  { id: "5", hint: "contaminate", answers: ["contamination"] },
  { id: "6", hint: "sustain", answers: ["sustainable"] },
  { id: "7", hint: "risk", answers: ["at risk"] },
  { id: "8", hint: "recycle", answers: ["recyclable"] },
  { id: "9", hint: "dispose", answers: ["disposal"] },
  { id: "10", hint: "pollute", answers: ["pollutants"] },
] as const;

/** Three numbered model answers (book §4.1); `{{n}}` marks gaps. */
export const UNIT_15_EX_4_1_PARAS = [
  "I think our environment is {{1}} many different things. We have allowed too much {{2}} to enter our ecosystem and we are {{3}} poisoning ourselves as a result. I think soil {{4}} and water {{5}} are two of the most urgent problems that we need to deal with.",
  "Clearly our current lifestyle is not {{6}}. The government should educate people about these problems and encourage us to change our habits. They need to show everyone that we are putting the very future of our planet {{7}}.",
  "We can make sure we don't throw {{8}} items into our normal waste {{9}} bins. We can also help protect our planet by not using phosphate-based detergents; this will help to keep {{10}} out of our food chain.",
] as const;

export const UNIT_15_EX_4_2 = [
  {
    id: "1",
    before: "It is ",
    after: " (realistic) to expect everyone to change their buying habits overnight.",
    answers: ["unrealistic"],
    example: true,
  },
  {
    id: "2",
    before: "When it comes to protecting the environment, cost should be ",
    after: " (relevant).",
    answers: ["irrelevant"],
  },
  {
    id: "3",
    before: "It is ",
    after:
      " (reasonable) for rich countries to expect developing countries to reduce carbon emissions immediately.",
    answers: ["unreasonable"],
  },
  {
    id: "4",
    before: "People who dump chemical waste into our waterways are very ",
    after: " (responsible).",
    answers: ["irresponsible"],
  },
  {
    id: "5",
    before: "The oil spill has caused ",
    after: " (repairable) damage to several marine species.",
    answers: ["irreparable"],
  },
  {
    id: "6",
    before: "Scientists believe that the damage to this area is ",
    after: " (reversible).",
    answers: ["irreversible"],
  },
  {
    id: "7",
    before: "These species are ",
    after: " (replaceable). Once they are lost our ecosystem will be changed.",
    answers: ["irreplaceable"],
  },
  {
    id: "8",
    before: "It is a mistake to think that increased consumerism and environmental damage are ",
    after: " (related).",
    answers: ["unrelated"],
  },
] as const;

export const UNIT_15_VOCAB_NOTE_4 =
  "The prefix ir- is often used with adjectives beginning with r to form the opposite or to mean lacking something: reversible, irreversible, regular, irregular. Some words beginning with r form their opposite with un-: realistic, unrealistic.";

/**
 * Book §5 stress pairs (Track 15b). `answer` is the correct option label;
 * item 1 is the worked example (verb refuse → reFUSE).
 */
export const UNIT_15_EX_5 = [
  {
    id: "1",
    sentence: "I refuse to go.",
    italic: "refuse",
    options: ["REfuse", "reFUSE"] as const,
    answers: ["reFUSE"],
    example: true,
  },
  {
    id: "2",
    sentence: "Disposing of refuse is a growing problem.",
    italic: "refuse",
    options: ["REfuse", "reFUSE"] as const,
    answers: ["REfuse"],
  },
  {
    id: "3",
    sentence: "There is a conflict here.",
    italic: "conflict",
    options: ["CONflict", "conFLICT"] as const,
    answers: ["CONflict"],
  },
  {
    id: "4",
    sentence: "The two reports conflict each other.",
    italic: "conflict",
    options: ["CONflict", "conFLICT"] as const,
    answers: ["conFLICT"],
  },
  {
    id: "5",
    sentence: "We all need to be present at the meeting.",
    italic: "present",
    options: ["PREsent", "preSENT"] as const,
    answers: ["PREsent"],
  },
  {
    id: "6",
    sentence: "This issue presents an enormous problem.",
    italic: "presents",
    options: ["PREsents", "preSENTS"] as const,
    answers: ["preSENTS"],
  },
  {
    id: "7",
    sentence: "We are making a lot of progress.",
    italic: "progress",
    options: ["PROgress", "proGRESS"] as const,
    answers: ["PROgress"],
  },
  {
    id: "8",
    sentence: "We need to progress at a faster rate.",
    italic: "progress",
    options: ["PROgress", "proGRESS"] as const,
    answers: ["proGRESS"],
  },
  {
    id: "9",
    sentence: "There has been an increase in carbon emissions.",
    italic: "increase",
    options: ["INcrease", "inCREASE"] as const,
    answers: ["INcrease"],
  },
  {
    id: "10",
    sentence: "Temperatures are expected to increase.",
    italic: "increase",
    options: ["INcrease", "inCREASE"] as const,
    answers: ["inCREASE"],
  },
] as const;

export const UNIT_15_WRITING_TIP =
  "Make sure that you include all of the stages in the process. You should follow a logical sequence and do not miss any stages out. Do not copy words directly from the question paper, instead try to change them. For example, you could use the verb collect instead of the noun collection. Study the information in unit 23 before you begin.";

export const UNIT_15_WRITING_PROMPT =
  "The flowchart below shows the recycling process of aluminium cans.";

export const UNIT_15_WRITING_MODEL = `The flowchart shows how aluminium cans are recycled. First, the cans need to be taken to special collection centres instead of being thrown away with the normal refuse. The cans are collected from here and taken to a factory where they are first sorted and then cleaned. Next, the cans are shredded and crushed in a special machine until they form one solid block. The metal is then heated to a high enough temperature to allow the aluminium to melt. It is then rolled out flat to a thickness of between 2.5 mm and 6 mm, depending on what it is going to be used for. The aluminium is now ready to be recycled into new packaging, such as drink containers. Finally, the new cans are delivered to a soft drinks factory where they are filled. The cans can now be sold to the public and reused. In the UK, 74 per cent of all aluminium cans that are sold are recycled.`;

export const UNIT_15_WRITING_WORD_COUNT = 160;
