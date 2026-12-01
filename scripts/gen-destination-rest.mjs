/**
 * Generates src/features/ielts/destination/content/units-rest.ts
 * Original B1 teaching notes for Units 7–42 + Reviews R1–R14.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = join(__dirname, "../src/features/ielts/destination/content/units-rest.ts");

function grammar(key, name, lead, goals, chapters) {
  return {
    key,
    kind: "Grammar",
    name,
    chapters: [
      {
        id: `d1-u${key}-overview`,
        label: "Overview",
        minutes: 2,
        title: `Unit ${key} · Overview`,
        blocks: [
          { type: "lead", text: lead },
          { type: "goals", items: goals },
        ],
      },
      ...chapters,
    ],
  };
}

function vocab(key, name, lead, goals, chapters) {
  return {
    key,
    kind: "Vocabulary",
    name,
    chapters: [
      {
        id: `d1-u${key}-overview`,
        label: "Overview",
        minutes: 2,
        title: `Unit ${key} · Overview`,
        blocks: [
          { type: "lead", text: lead },
          { type: "goals", items: goals },
        ],
      },
      ...chapters,
    ],
  };
}

function review(n, range, items) {
  const key = `R${n}`;
  return {
    key,
    kind: "Review",
    name: `Units ${range}`,
    chapters: [
      {
        id: `d1-r${n}-overview`,
        label: "Overview",
        minutes: 2,
        title: `Review ${n} · Units ${range}`,
        blocks: [
          {
            type: "lead",
            text: `Quick recycle of Units ${range}. Work the drills, then mark chapters as read.`,
          },
          {
            type: "goals",
            items: [
              "Spot the form without looking back at the unit notes.",
              "Fix common mix-ups from this block.",
            ],
          },
        ],
      },
      {
        id: `d1-r${n}-mixed`,
        label: "Mixed practice",
        minutes: 8,
        title: `Review ${n} · Mixed practice`,
        blocks: [{ type: "choice", title: "A · Choose the best option", items }],
      },
    ],
  };
}

function topic(id, label, minutes, title, blocks) {
  return { id, label, minutes, title, blocks };
}

function mixed(unit, choiceItems, gapItems) {
  const blocks = [{ type: "choice", title: "A · Choose the best option", items: choiceItems }];
  if (gapItems?.length) {
    blocks.push({ type: "gap", title: "B · Complete the sentence", items: gapItems });
  }
  return topic(`d1-u${unit}-mixed`, "Mixed practice", 8, `Unit ${unit} · Mixed practice`, blocks);
}

const c = (id, prompt, options, answer, hint) => ({
  id,
  prompt,
  options,
  answer,
  ...(hint ? { hint } : {}),
});
const g = (id, before, after, answer, also) => ({
  id,
  before,
  after,
  answer,
  ...(also ? { also } : {}),
});

const units = [];

// ——— 7 Future ———
units.push(
  grammar(
    7,
    "Future time",
    "Talk about the future with will, going to, the present continuous, and softer options like might.",
    [
      "Choose will vs going to for decisions, predictions, and plans.",
      "Use present continuous for fixed personal arrangements.",
      "Soften predictions with might / may.",
    ],
    [
      topic("d1-u7-will-going", "will / going to", 8, "will and going to", [
        {
          type: "table",
          caption: "Future forms",
          headers: ["Form", "Use", "Example"],
          rows: [
            ["will + V", "instant decision, offer, prediction", "I'll help you with that."],
            [
              "going to + V",
              "prior plan / evidence-based prediction",
              "Look at those clouds — it's going to rain.",
            ],
            ["might / may + V", "uncertain future", "We might stay another day."],
          ],
        },
        {
          type: "callout",
          text: "Present continuous often marks a diary arrangement: I'm meeting Sara at 6.",
        },
        {
          type: "choice",
          title: "A · Pick the natural form",
          items: [
            c(
              "u7a1",
              "The phone's ringing. — Okay, I ___ it.",
              ["am answering", "will answer", "am going to answer"],
              "will answer",
            ),
            c(
              "u7a2",
              "We bought tickets yesterday. We ___ the match on Saturday.",
              ["will watch", "are watching", "might watch"],
              "are watching",
            ),
            c(
              "u7a3",
              "She's packed a huge suitcase. She ___ for a long time.",
              ["will travel", "is going to travel", "travels"],
              "is going to travel",
            ),
          ],
        },
      ]),
      topic("d1-u7-arrangements", "Arrangements", 6, "Arrangements and uncertainty", [
        {
          type: "ul",
          items: [
            "Fixed plan already arranged: present continuous + future time.",
            "Timetables (trains, cinema): present simple — The train leaves at 9.",
            "Not sure: might / may / probably will.",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u7b1", "I", "Tom for lunch tomorrow — we booked a table. (meet)", "am meeting", [
              "'m meeting",
            ]),
            g("u7b2", "Take a coat. It", "cold later. (be / going to)", "is going to be", [
              "'s going to be",
            ]),
            g("u7b3", "I'm not sure. We", "take a taxi. (might)", "might"),
          ],
        },
      ]),
      mixed(
        7,
        [
          c(
            "u7mx1",
            "Don't worry — I ___ you a message when I arrive.",
            ["send", "will send", "am sending"],
            "will send",
          ),
          c(
            "u7mx2",
            "What ___ this evening? Anything planned?",
            ["will you do", "are you doing", "do you do"],
            "are you doing",
          ),
          c(
            "u7mx3",
            "They haven't decided. They ___ move house next year.",
            ["will", "are going to", "might"],
            "might",
          ),
        ],
        [g("u7mxg1", "Look out! That shelf", "fall. (going to)", "is going to", ["'s going to"])],
      ),
    ],
  ),
);

// ——— 8 Prepositions ———
units.push(
  grammar(
    8,
    "Prepositions of time and place",
    "Choose in / on / at for time, and in / on / at / to for place and movement.",
    [
      "Use at for clock times and points; on for days/dates; in for longer periods.",
      "Contrast in (inside), on (surface), at (point) for place.",
      "Use to for direction; arrive in a city / at a building.",
    ],
    [
      topic("d1-u8-time", "Time", 7, "Prepositions of time", [
        {
          type: "ul",
          items: [
            "at 7 o'clock, at night, at the weekend (BrE)",
            "on Monday, on 12 May, on my birthday",
            "in July, in 2020, in the morning / afternoon / evening",
            "No preposition before next / last / this / every: next week, last night.",
          ],
        },
        {
          type: "choice",
          title: "A · Time prepositions",
          items: [
            c("u8a1", "The meeting starts ___ 9.30.", ["in", "on", "at"], "at"),
            c("u8a2", "We always travel ___ August.", ["in", "on", "at"], "in"),
            c("u8a3", "See you ___ Friday evening.", ["in", "on", "at"], "on"),
            c(
              "u8a4",
              "I'll call you ___ next week.",
              ["in", "on", "— (no preposition)"],
              "— (no preposition)",
            ),
          ],
        },
      ]),
      topic("d1-u8-place", "Place", 7, "Prepositions of place", [
        {
          type: "ul",
          items: [
            "in a room / city / country; in bed; in a photo",
            "on a wall / floor / page; on a bus / train / plane",
            "at the door / bus stop / airport; at home / work / school",
            "go to school / to Spain; arrive in Madrid; arrive at the station",
          ],
        },
        {
          type: "gap",
          title: "A · Place / movement",
          items: [
            g("u8b1", "There's a stain", "the carpet.", "on"),
            g("u8b2", "She arrived", "the hotel just after midnight.", "at"),
            g("u8b3", "They moved", "Canada last year.", "to"),
          ],
        },
      ]),
      mixed(
        8,
        [
          c("u8mx1", "The keys are ___ the table.", ["in", "on", "at"], "on"),
          c("u8mx2", "He was born ___ 1999.", ["in", "on", "at"], "in"),
          c("u8mx3", "Wait for me ___ the entrance.", ["in", "on", "at"], "at"),
        ],
        [g("u8mxg1", "Classes start", "Monday.", "on")],
      ),
    ],
  ),
);

// ——— 9 Coming and going ———
units.push(
  vocab(
    9,
    "Coming and going",
    "Travel vocabulary: journeys, transport, and what happens at stations and airports.",
    [
      "Name common transport and journey stages.",
      "Use depart / arrive / delay / cancel naturally.",
      "Talk about tickets, luggage, and destinations.",
    ],
    [
      topic("d1-u9-travel", "Travel words", 7, "Travel words", [
        {
          type: "ul",
          items: [
            "journey / trip / voyage — trip is often short; journey focuses on travel time",
            "departure / arrival; delay; cancellation",
            "platform, gate, check-in, boarding pass, luggage / baggage",
            "destination, route, timetable / schedule, fare",
            "book a ticket; catch / miss a train; land / take off",
          ],
        },
        {
          type: "choice",
          title: "A · Best word",
          items: [
            c(
              "u9a1",
              "Our flight was ___ by two hours because of fog.",
              ["cancelled", "delayed", "booked"],
              "delayed",
            ),
            c(
              "u9a2",
              "Please have your ___ ready at the gate.",
              ["boarding pass", "platform", "fare"],
              "boarding pass",
            ),
            c(
              "u9a3",
              "We ___ the last bus and had to walk home.",
              ["caught", "missed", "landed"],
              "missed",
            ),
          ],
        },
      ]),
      topic("d1-u9-collocations", "Collocations", 6, "Travel collocations", [
        {
          type: "ul",
          items: [
            "go on a trip; set off; get on / get off a bus",
            "get into / out of a car; take a taxi",
            "go abroad; travel light; pack a suitcase",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u9b1", "We", "off early to avoid traffic. (set)", "set"),
            g("u9b2", "She got", "the wrong train by mistake.", "on"),
            g("u9b3", "How much is the train", "to Leeds?", "fare"),
          ],
        },
      ]),
      mixed(9, [
        c(
          "u9mx1",
          "The plane will ___ in twenty minutes.",
          ["take off", "check in", "set off"],
          "take off",
        ),
        c(
          "u9mx2",
          "Is this seat free? I can't find my ___ in the carriage.",
          ["gate", "destination", "reservation"],
          "reservation",
        ),
        c(
          "u9mx3",
          "Their final ___ is Lisbon.",
          ["departure", "destination", "timetable"],
          "destination",
        ),
      ]),
    ],
  ),
);

// ——— 10 Passive 1 ———
units.push(
  grammar(
    10,
    "The passive 1",
    "Form present and past simple passives when the action or result matters more than the agent.",
    [
      "Build be + past participle in present and past simple.",
      "Decide when the agent with by is useful.",
      "Rewrite active sentences as passive.",
    ],
    [
      topic("d1-u10-form", "Form", 8, "Passive form (simple)", [
        {
          type: "table",
          headers: ["Tense", "Active", "Passive"],
          rows: [
            ["Present simple", "They make phones here.", "Phones are made here."],
            ["Past simple", "Someone stole my bike.", "My bike was stolen."],
            ["Negative", "They don't allow dogs.", "Dogs are not allowed."],
          ],
        },
        {
          type: "callout",
          text: "Use by + agent only when the person/thing doing the action is important.",
        },
        {
          type: "choice",
          title: "A · Choose the passive",
          items: [
            c(
              "u10a1",
              "This bread ___ fresh every morning.",
              ["makes", "is made", "was make"],
              "is made",
            ),
            c(
              "u10a2",
              "The windows ___ last week.",
              ["cleaned", "were cleaned", "are cleaned"],
              "were cleaned",
            ),
            c(
              "u10a3",
              "English ___ in many countries.",
              ["speaks", "is spoken", "was spoken"],
              "is spoken",
            ),
          ],
        },
      ]),
      topic("d1-u10-use", "Use", 6, "When to use the passive", [
        {
          type: "ul",
          items: [
            "Process or general fact: Coffee is grown in Brazil.",
            "Unknown or unimportant agent: My phone was taken.",
            "Formal notices: Visitors are requested to wait.",
          ],
        },
        {
          type: "gap",
          title: "A · Passive verbs",
          items: [
            g("u10b1", "The museum", "in 1890. (build / past)", "was built"),
            g("u10b2", "Tickets", "online only. (sell / present)", "are sold"),
            g("u10b3", "The email", "yesterday. (send / past)", "was sent"),
          ],
        },
      ]),
      mixed(10, [
        c(
          "u10mx1",
          "These cars ___ in Japan.",
          ["manufacture", "are manufactured", "manufactured"],
          "are manufactured",
        ),
        c(
          "u10mx2",
          "The thief ___ by the police.",
          ["caught", "was caught", "is catch"],
          "was caught",
        ),
        c(
          "u10mx3",
          "A new bridge ___ next to the station last year.",
          ["is built", "was built", "built"],
          "was built",
        ),
      ]),
    ],
  ),
);

// ——— 11 Passive 2 ———
units.push(
  grammar(
    11,
    "The passive 2",
    "Extend the passive to continuous, perfect, and modal forms.",
    [
      "Form present/past continuous and present perfect passives.",
      "Use modal + be + past participle.",
      "Keep word order clear with longer agents.",
    ],
    [
      topic("d1-u11-forms", "More forms", 8, "More passive forms", [
        {
          type: "table",
          headers: ["Form", "Example"],
          rows: [
            ["Present continuous", "The road is being repaired."],
            ["Past continuous", "The room was being painted."],
            ["Present perfect", "The results have been published."],
            ["Modal", "The form must be completed in ink."],
            ["will", "You will be met at the airport."],
          ],
        },
        {
          type: "choice",
          title: "A · Pick the form",
          items: [
            c(
              "u11a1",
              "A new hospital ___ in our town right now.",
              ["is built", "is being built", "has been built"],
              "is being built",
            ),
            c(
              "u11a2",
              "The documents ___ yet.",
              ["haven't been signed", "aren't being signed", "weren't signing"],
              "haven't been signed",
            ),
            c(
              "u11a3",
              "Applications ___ by Friday.",
              ["must send", "must be sent", "must been sent"],
              "must be sent",
            ),
          ],
        },
      ]),
      topic("d1-u11-practice", "Practice", 6, "Rewrite focus", [
        {
          type: "p",
          text: "Keep the same tense meaning when you switch voice. Only the focus changes.",
        },
        {
          type: "gap",
          title: "A · Complete the passive",
          items: [
            g(
              "u11b1",
              "The song",
              "by millions of fans. (download / present perfect)",
              "has been downloaded",
            ),
            g("u11b2", "Dinner", "when we arrived. (serve / past continuous)", "was being served"),
            g("u11b3", "This button", "be pressed in an emergency. (should)", "should"),
          ],
        },
      ]),
      mixed(11, [
        c(
          "u11mx1",
          "The match ___ because of rain.",
          ["has cancelled", "has been cancelled", "is cancelling"],
          "has been cancelled",
        ),
        c(
          "u11mx2",
          "Your parcel ___ tomorrow.",
          ["will deliver", "will be delivered", "is delivering"],
          "will be delivered",
        ),
        c(
          "u11mx3",
          "Sorry for the noise — the flat upstairs ___.",
          ["is redecorating", "is being redecorated", "has redecorated"],
          "is being redecorated",
        ),
      ]),
    ],
  ),
);

// ——— 12 Friends ———
units.push(
  vocab(
    12,
    "Friends and relations",
    "Words for family, friendship, and how people get along.",
    [
      "Name family relations accurately.",
      "Describe friendship and personality with common collocations.",
      "Talk about arguments and making up.",
    ],
    [
      topic("d1-u12-family", "Family", 6, "Family and relations", [
        {
          type: "ul",
          items: [
            "relative / relation; sibling; only child; twin",
            "aunt, uncle, cousin, nephew, niece, in-laws",
            "close / distant relative; extended family",
            "get on (well) with; fall out with; make up",
          ],
        },
        {
          type: "choice",
          title: "A · Relations",
          items: [
            c("u12a1", "My mother's sister is my ___.", ["niece", "aunt", "cousin"], "aunt"),
            c(
              "u12a2",
              "After the argument they refused to ___.",
              ["fall out", "make up", "get on"],
              "make up",
            ),
            c(
              "u12a3",
              "She has no brothers or sisters — she's an ___.",
              ["only child", "twin", "in-law"],
              "only child",
            ),
          ],
        },
      ]),
      topic("d1-u12-friends", "Friends", 6, "Friendship language", [
        {
          type: "ul",
          items: [
            "classmate, flatmate, colleague, acquaintance",
            "best friend; childhood friend; keep in touch",
            "reliable, supportive, jealous, loyal",
            "have a lot in common; trust someone",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u12b1", "We still keep in", "even though we live in different cities.", "touch"),
            g("u12b2", "I don't know her well — she's just an", ".", "acquaintance"),
            g("u12b3", "Do you get", "with your neighbours?", "on"),
          ],
        },
      ]),
      mixed(12, [
        c("u12mx1", "His brother's daughter is his ___.", ["niece", "nephew", "aunt"], "niece"),
        c(
          "u12mx2",
          "They ___ after a silly argument about money.",
          ["made up", "fell out", "kept in touch"],
          "fell out",
        ),
        c("u12mx3", "A good friend should be ___.", ["jealous", "loyal", "distant"], "loyal"),
      ]),
    ],
  ),
);

// ——— 13 Countable ———
units.push(
  grammar(
    13,
    "Countable and uncountable nouns",
    "Decide which nouns take a/an/many/few and which take much/little or no plural.",
    [
      "Mark common uncountables (advice, information, furniture…).",
      "Use many/few with countables; much/little with uncountables.",
      "Use unit words: a piece of, a bit of, a bottle of.",
    ],
    [
      topic("d1-u13-types", "Types", 7, "Countable vs uncountable", [
        {
          type: "ul",
          items: [
            "Countable: apple → apples; can use a/an and numbers.",
            "Uncountable: water, rice, music, money — no a/an, no plural -s.",
            "Common traps: advice, information, news, furniture, luggage, homework (uncountable).",
            "Some nouns change meaning: a paper (newspaper) vs paper (material).",
          ],
        },
        {
          type: "choice",
          title: "A · Countable or not?",
          items: [
            c("u13a1", "Can you give me ___ advice?", ["an", "some", "many"], "some"),
            c("u13a2", "There aren't ___ chairs in the room.", ["much", "many", "little"], "many"),
            c("u13a3", "How ___ luggage do you have?", ["many", "much", "few"], "much"),
          ],
        },
      ]),
      topic("d1-u13-quantifiers", "Quantifiers", 7, "Quantifiers and units", [
        {
          type: "ul",
          items: [
            "a few / few + countable; a little / little + uncountable",
            "a piece of advice / information / furniture / news",
            "a bottle of water; a loaf of bread; a cup of coffee",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u13b1", "I need a", "of information about visas.", "piece"),
            g("u13b2", "There's very", "milk left. (little)", "little"),
            g("u13b3", "Only a", "students stayed after class. (few)", "few"),
          ],
        },
      ]),
      mixed(13, [
        c("u13mx1", "The news ___ surprising.", ["are", "is", "were"], "is"),
        c(
          "u13mx2",
          "We bought some new ___.",
          ["furnitures", "furniture", "furniture's"],
          "furniture",
        ),
        c("u13mx3", "There is ___ traffic today.", ["many", "a few", "little"], "little"),
      ]),
    ],
  ),
);

// ——— 14 Articles ———
units.push(
  grammar(
    14,
    "Articles",
    "Choose a/an, the, or no article for general and specific meanings.",
    [
      "Use a/an for first mention and jobs.",
      "Use the for known/unique referents.",
      "Drop the article for general plurals and many place names.",
    ],
    [
      topic("d1-u14-a-the", "a / the", 8, "a/an and the", [
        {
          type: "ul",
          items: [
            "a/an + singular countable (first mention): I saw a dog.",
            "the when both speakers know which: The dog was friendly.",
            "the + unique: the sun, the internet, the government (in context)",
            "a/an + jobs: She's an engineer.",
          ],
        },
        {
          type: "choice",
          title: "A · Articles",
          items: [
            c("u14a1", "He wants to be ___ architect.", ["a", "an", "the"], "an"),
            c("u14a2", "Please close ___ door — it's noisy.", ["a", "an", "the"], "the"),
            c("u14a3", "We stayed at ___ hotel near the station.", ["a", "an", "the"], "a"),
          ],
        },
      ]),
      topic("d1-u14-zero", "Zero article", 6, "No article", [
        {
          type: "ul",
          items: [
            "General plural/uncountable: Cats sleep a lot. Sugar is sweet.",
            "Most countries/cities: France, Tokyo (but the UK, the USA, the Netherlands)",
            "go to school / bed / work / hospital (BrE, as institutions)",
          ],
        },
        {
          type: "gap",
          title: "A · Add a/an/the or leave blank (write 0 for none)",
          items: [
            g("u14b1", "___ Mount Everest is in the Himalayas.", "—", ["0", "-", ""]),
            g("u14b2", "She goes to ___ school by bus.", "—", ["0", "-", ""]),
            g("u14b3", "___ Pacific Ocean is huge.", "The", ["the"]),
          ],
        },
      ]),
      mixed(14, [
        c(
          "u14mx1",
          "___ life can be hard sometimes.",
          ["A", "The", "— (no article)"],
          "— (no article)",
        ),
        c("u14mx2", "Could you pass me ___ salt?", ["a", "an", "the"], "the"),
        c("u14mx3", "I need ___ hour to finish this.", ["a", "an", "the"], "an"),
      ]),
    ],
  ),
);

// Fix unit 14 zero-article gaps (write 0 when no article).
units[units.length - 1].chapters[2].blocks[1] = {
  type: "gap",
  title: "A · Add a/an/the or write 0 for none",
  items: [
    g("u14b1", "Write 0 if none:", "Mount Everest is high.", "0"),
    g("u14b2", "Write 0 if none: She goes to", "school by bus.", "0"),
    g("u14b3", "", "Pacific Ocean is huge.", "The", ["the"]),
  ],
};

// ——— 15 Buying ———
units.push(
  vocab(
    15,
    "Buying and selling",
    "Shopping language: prices, products, and customer service.",
    [
      "Use shop / store vocabulary and payment words.",
      "Describe bargains, discounts, and refunds.",
      "Handle basic customer requests politely.",
    ],
    [
      topic("d1-u15-shop", "Shopping words", 6, "Shopping words", [
        {
          type: "ul",
          items: [
            "customer, cashier, receipt, change, refund, exchange",
            "bargain, discount, offer, sale, price tag",
            "afford, charge, cost, spend, waste money",
            "in stock / out of stock; deliver; order online",
          ],
        },
        {
          type: "choice",
          title: "A · Best word",
          items: [
            c(
              "u15a1",
              "Keep the ___ in case you need a refund.",
              ["receipt", "discount", "bargain"],
              "receipt",
            ),
            c(
              "u15a2",
              "These shoes are half price — a real ___.",
              ["charge", "bargain", "cashier"],
              "bargain",
            ),
            c(
              "u15a3",
              "I'm afraid that size is ___.",
              ["in stock", "out of stock", "on sale"],
              "out of stock",
            ),
          ],
        },
      ]),
      topic("d1-u15-verbs", "Money verbs", 6, "Money verbs", [
        {
          type: "ul",
          items: [
            "cost / charge: It costs £20. They charged me £20.",
            "spend money on something; pay for something; pay by card",
            "borrow from / lend to; owe someone money",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u15b1", "How much did you", "on those tickets?", "spend"),
            g("u15b2", "Can you", "me £10 until tomorrow?", "lend"),
            g("u15b3", "They gave me the wrong", "— I paid with a £20 note.", "change"),
          ],
        },
      ]),
      mixed(15, [
        c(
          "u15mx1",
          "There's a 20% ___ on all winter coats.",
          ["receipt", "discount", "refund"],
          "discount",
        ),
        c(
          "u15mx2",
          "I'd like to ___ this jumper for a larger size.",
          ["afford", "exchange", "charge"],
          "exchange",
        ),
        c(
          "u15mx3",
          "Online orders are ___ within three days.",
          ["delivered", "spent", "owed"],
          "delivered",
        ),
      ]),
    ],
  ),
);

// ——— 16 Pronouns ———
units.push(
  grammar(
    16,
    "Pronouns and possessive determiners",
    "Subject/object pronouns, possessives, and reflexive forms.",
    [
      "Contrast my/mine, your/yours, etc.",
      "Use reflexive pronouns for same-subject actions.",
      "Avoid double subjects (My sister she…).",
    ],
    [
      topic("d1-u16-forms", "Forms", 7, "Pronoun forms", [
        {
          type: "table",
          headers: ["Subject", "Object", "Determiner", "Possessive", "Reflexive"],
          rows: [
            ["I", "me", "my", "mine", "myself"],
            ["you", "you", "your", "yours", "yourself"],
            ["he/she/it", "him/her/it", "his/her/its", "his/hers/—", "himself/herself/itself"],
            ["we", "us", "our", "ours", "ourselves"],
            ["they", "them", "their", "theirs", "themselves"],
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c("u16a1", "This bag is ___, not mine.", ["her", "hers", "herself"], "hers"),
            c("u16a2", "They built the shed ___.", ["them", "their", "themselves"], "themselves"),
            c("u16a3", "Could you help ___ with this box?", ["I", "me", "my"], "me"),
          ],
        },
      ]),
      topic("d1-u16-use", "Use notes", 6, "Use notes", [
        {
          type: "ul",
          items: [
            "its = possessive determiner; it's = it is / it has",
            "by myself = alone; enjoy yourself",
            "each other / one another for two-way actions",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u16b1", "The cat hurt", "when it jumped. (itself)", "itself"),
            g("u16b2", "Is this umbrella", "? (yours)", "yours"),
            g("u16b3", "We looked at", "other and laughed.", "each"),
          ],
        },
      ]),
      mixed(16, [
        c("u16mx1", "___ coat is on the chair — the blue one.", ["Hers", "Her", "Herself"], "Her"),
        c(
          "u16mx2",
          "Nobody helped us, so we did it ___.",
          ["ourself", "ourselves", "us"],
          "ourselves",
        ),
        c("u16mx3", "Give the keys to Sarah and ___.", ["I", "me", "mine"], "me"),
      ]),
    ],
  ),
);

// ——— 17 Relative ———
units.push(
  grammar(
    17,
    "Relative clauses",
    "Add information with who, which, that, where, and whose.",
    [
      "Use who for people, which for things, that for both in defining clauses.",
      "Use where for places and whose for possession.",
      "Know when the relative pronoun can be omitted.",
    ],
    [
      topic("d1-u17-defining", "Defining clauses", 8, "Defining relative clauses", [
        {
          type: "ul",
          items: [
            "The woman who / that called is my aunt.",
            "The book which / that I bought is excellent.",
            "Object pronoun can disappear: The book I bought…",
            "where: the café where we met; whose: the man whose car was stolen",
          ],
        },
        {
          type: "choice",
          title: "A · Relative word",
          items: [
            c("u17a1", "That's the teacher ___ helped me.", ["which", "who", "where"], "who"),
            c(
              "u17a2",
              "Is this the shop ___ you found the lamp?",
              ["who", "whose", "where"],
              "where",
            ),
            c(
              "u17a3",
              "She's the artist ___ paintings sold out.",
              ["who", "whose", "which"],
              "whose",
            ),
          ],
        },
      ]),
      topic("d1-u17-extra", "Extra notes", 5, "Extra notes", [
        {
          type: "callout",
          text: "Defining clauses identify which person/thing. Commas usually mean extra (non-defining) information — keep who/which there, not that.",
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u17b1", "I still have the email", "you sent last week. (that/which/ø)", "that", [
              "which",
              "",
            ]),
            g("u17b2", "People", "live nearby complain about the noise. (who)", "who", ["that"]),
            g("u17b3", "This is the town", "I grew up.", "where"),
          ],
        },
      ]),
      mixed(17, [
        c("u17mx1", "The film ___ we watched was too long.", ["who", "which", "where"], "which"),
        c("u17mx2", "Do you know anyone ___ can fix laptops?", ["which", "whose", "who"], "who"),
        c(
          "u17mx3",
          "That's the park ___ hosts the summer fair.",
          ["who", "which", "where"],
          "which",
        ),
      ]),
    ],
  ),
);

// ——— 18 Inventions ———
units.push(
  vocab(
    18,
    "Inventions and discoveries",
    "Science and innovation words: invent, discover, research, and devices.",
    [
      "Contrast invent vs discover.",
      "Describe experiments and technology simply.",
      "Use research / evidence / breakthrough vocabulary.",
    ],
    [
      topic("d1-u18-words", "Key words", 6, "Key words", [
        {
          type: "ul",
          items: [
            "invent a machine; discover a place / fact of nature",
            "inventor, scientist, researcher, engineer",
            "experiment, laboratory, evidence, theory, breakthrough",
            "device, gadget, software, hardware, patent",
          ],
        },
        {
          type: "choice",
          title: "A · invent or discover?",
          items: [
            c(
              "u18a1",
              "Marie Curie ___ radium.",
              ["invented", "discovered", "designed"],
              "discovered",
            ),
            c(
              "u18a2",
              "Who ___ the telephone?",
              ["discovered", "invented", "explored"],
              "invented",
            ),
            c(
              "u18a3",
              "The team published a major scientific ___.",
              ["gadget", "breakthrough", "patent"],
              "breakthrough",
            ),
          ],
        },
      ]),
      topic("d1-u18-collocations", "Collocations", 6, "Collocations", [
        {
          type: "ul",
          items: [
            "carry out research / an experiment",
            "make a discovery; develop a product; test a theory",
            "be powered by; run on electricity; charge a battery",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u18b1", "They are carrying", "research into clean energy.", "out"),
            g("u18b2", "This lamp is powered", "solar energy.", "by"),
            g("u18b3", "She designed a small", "that translates speech.", "device", ["gadget"]),
          ],
        },
      ]),
      mixed(18, [
        c(
          "u18mx1",
          "Lab work often happens in a ___.",
          ["patent", "laboratory", "hardware"],
          "laboratory",
        ),
        c(
          "u18mx2",
          "We need more ___ before we accept the theory.",
          ["evidence", "software", "inventors"],
          "evidence",
        ),
        c(
          "u18mx3",
          "He applied for a ___ to protect his idea.",
          ["breakthrough", "patent", "discovery"],
          "patent",
        ),
      ]),
    ],
  ),
);

// Reviews R1–R6
units.push(
  review(1, "1–3", [
    c("r1a1", "She usually ___ to work by bike.", ["go", "goes", "is going"], "goes"),
    c("r1a2", "Quiet — the baby ___.", ["sleeps", "is sleeping", "sleep"], "is sleeping"),
    c(
      "r1a3",
      "When I was a child I ___ a lot of comics.",
      ["used to read", "am reading", "use to read"],
      "used to read",
    ),
    c("r1a4", "At weekends we often ___ swimming.", ["play", "go", "do"], "go"),
  ]),
);
units.push(
  review(2, "4–6", [
    c("r2a1", "I ___ this film before.", ["saw", "have seen", "had seen"], "have seen"),
    c(
      "r2a2",
      "She ___ for three hours — her eyes are tired.",
      ["has studied", "has been studying", "studied"],
      "has been studying",
    ),
    c(
      "r2a3",
      "When we arrived, the train ___.",
      ["already left", "had already left", "has already left"],
      "had already left",
    ),
    c(
      "r2a4",
      "Don't leave your essay until the ___.",
      ["tutor", "deadline", "fluency"],
      "deadline",
    ),
  ]),
);
units.push(
  review(3, "7–9", [
    c("r3a1", "I ___ you as soon as I land.", ["am calling", "will call", "call"], "will call"),
    c("r3a2", "The flight was ___ by fog.", ["delayed", "departed", "boarded"], "delayed"),
    c("r3a3", "See you ___ Monday morning.", ["in", "on", "at"], "on"),
    c("r3a4", "We ___ off at dawn.", ["took", "set", "got"], "set"),
  ]),
);
units.push(
  review(4, "10–12", [
    c("r4a1", "These phones ___ in Korea.", ["make", "are made", "made"], "are made"),
    c(
      "r4a2",
      "The road ___ at the moment.",
      ["is repaired", "is being repaired", "has repaired"],
      "is being repaired",
    ),
    c(
      "r4a3",
      "After the quarrel they finally ___.",
      ["fell out", "made up", "kept touch"],
      "made up",
    ),
    c("r4a4", "My uncle's son is my ___.", ["nephew", "niece", "cousin"], "cousin"),
  ]),
);
units.push(
  review(5, "13–15", [
    c("r5a1", "Can I have ___ information?", ["an", "some", "many"], "some"),
    c("r5a2", "She is ___ engineer.", ["a", "an", "the"], "an"),
    c("r5a3", "Keep your ___ for the refund.", ["bargain", "receipt", "discount"], "receipt"),
    c("r5a4", "How much did you ___ on the laptop?", ["cost", "spend", "charge"], "spend"),
  ]),
);
units.push(
  review(6, "16–18", [
    c("r6a1", "This seat is ___.", ["my", "mine", "myself"], "mine"),
    c("r6a2", "That's the writer ___ book won the prize.", ["who", "whose", "which"], "whose"),
    c("r6a3", "Who ___ the World Wide Web?", ["discovered", "invented", "explored"], "invented"),
    c("r6a4", "They carried ___ an experiment.", ["out", "on", "off"], "out"),
  ]),
);

// ——— 19 Modals 1 ———
units.push(
  grammar(
    19,
    "Modals 1: ability, permission, advice",
    "Use can/could/may/might/should for ability, permission, and advice.",
    [
      "Talk about ability with can / could / be able to.",
      "Ask for and give permission politely.",
      "Give advice with should / ought to / had better.",
    ],
    [
      topic("d1-u19-ability", "Ability & permission", 7, "Ability and permission", [
        {
          type: "ul",
          items: [
            "can / can't for present ability; could for past ability",
            "be able to for other tenses: will be able to, have been able to",
            "Permission: Can/Could/May I…? You can / may…",
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c(
              "u19a1",
              "When I was five I ___ swim very well.",
              ["can", "could", "should"],
              "could",
            ),
            c("u19a2", "___ I open the window?", ["Should", "May", "Must"], "May"),
            c(
              "u19a3",
              "After the course you'll ___ speak more confidently.",
              ["can", "be able to", "could"],
              "be able to",
            ),
          ],
        },
      ]),
      topic("d1-u19-advice", "Advice", 6, "Advice", [
        {
          type: "ul",
          items: [
            "should / shouldn't + base verb",
            "ought to (more formal)",
            "had better + base verb for strong, immediate advice",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u19b1", "You", "see a doctor about that cough. (should)", "should"),
            g("u19b2", "We'd", "leave now or we'll miss the train. (better)", "better"),
            g("u19b3", "You ought", "apologise. (to)", "to"),
          ],
        },
      ]),
      mixed(19, [
        c(
          "u19mx1",
          "I'm sorry, you ___ park here.",
          ["shouldn't", "couldn't past", "can't"],
          "can't",
        ),
        c(
          "u19mx2",
          "You ___ take an umbrella — it looks grey.",
          ["should", "are able", "may permission"],
          "should",
        ),
        c("u19mx3", "___ you help me with this suitcase?", ["Should", "Could", "May to"], "Could"),
      ]),
    ],
  ),
);

// Fix awkward options in u19mx
units[units.length - 1].chapters.at(-1).blocks[0].items = [
  c("u19mx1", "I'm sorry, you ___ park here.", ["shouldn't", "mustn't wait", "can't"], "can't"),
  c(
    "u19mx2",
    "You ___ take an umbrella — it looks grey.",
    ["should", "can ability only", "may"],
    "should",
  ),
  c("u19mx3", "___ you help me with this suitcase?", ["Should", "Could", "Ought"], "Could"),
];
units[units.length - 1].chapters.at(-1).blocks[0].items = [
  c("u19mx1", "I'm sorry, you ___ park here.", ["can", "should", "can't"], "can't"),
  c(
    "u19mx2",
    "You ___ take an umbrella — it looks grey.",
    ["should", "could past", "able"],
    "should",
  ),
  c("u19mx3", "___ you help me with this suitcase?", ["Should", "Could", "Must"], "Could"),
];

// ——— 20 Modals 2 ———
units.push(
  grammar(
    20,
    "Modals 2: obligation, probability",
    "Express obligation and how sure you are with must, have to, may, might, could.",
    [
      "Contrast must / have to / need to and mustn't / don't have to.",
      "Use must / might / could / can't for deduction.",
      "Choose strength of probability carefully.",
    ],
    [
      topic("d1-u20-obligation", "Obligation", 7, "Obligation", [
        {
          type: "ul",
          items: [
            "must — speaker's strong obligation; have to — external rule",
            "mustn't — prohibition; don't have to — not necessary",
            "need to / needn't (BrE) for necessity",
          ],
        },
        {
          type: "choice",
          title: "A · Obligation",
          items: [
            c(
              "u20a1",
              "You ___ bring a passport — they won't let you board.",
              ["mustn't", "must", "don't have to"],
              "must",
            ),
            c(
              "u20a2",
              "You ___ wear a tie; it's optional.",
              ["mustn't", "must", "don't have to"],
              "don't have to",
            ),
            c(
              "u20a3",
              "You ___ smoke in the hospital.",
              ["don't have to", "mustn't", "must"],
              "mustn't",
            ),
          ],
        },
      ]),
      topic("d1-u20-probability", "Probability", 7, "Probability / deduction", [
        {
          type: "ul",
          items: [
            "must be — almost sure (positive)",
            "might / may / could be — possible",
            "can't be — almost sure (negative)",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u20b1", "He", "be at home — all the lights are off. (can't)", "can't"),
            g("u20b2", "I'm not sure. She", "be stuck in traffic. (might)", "might"),
            g("u20b3", "You've been travelling all day. You", "be exhausted. (must)", "must"),
          ],
        },
      ]),
      mixed(20, [
        c(
          "u20mx1",
          "Staff ___ wear an ID badge at all times.",
          ["have to", "mustn't", "might"],
          "have to",
        ),
        c("u20mx2", "That ___ be true — I saw her myself.", ["must", "can't", "may"], "can't"),
        c(
          "u20mx3",
          "We ___ rush; the show starts in two hours.",
          ["must", "don't have to", "mustn't"],
          "don't have to",
        ),
      ]),
    ],
  ),
);

// ——— 21 Sending ———
units.push(
  vocab(
    21,
    "Sending and receiving",
    "Post, parcels, and digital messages.",
    [
      "Name postal and delivery vocabulary.",
      "Talk about emails, attachments, and replies.",
      "Use send / receive / forward / deliver accurately.",
    ],
    [
      topic("d1-u21-post", "Post & delivery", 6, "Post and delivery", [
        {
          type: "ul",
          items: [
            "letter, parcel / package, envelope, stamp, postcode / zip code",
            "post / mail something; deliver; courier; tracking number",
            "inbox, attachment, subject line, spam, forward, reply all",
            "text / message someone; hang up; call back",
          ],
        },
        {
          type: "choice",
          title: "A · Best word",
          items: [
            c(
              "u21a1",
              "Please find the report in the ___.",
              ["stamp", "attachment", "parcel"],
              "attachment",
            ),
            c(
              "u21a2",
              "The courier couldn't ___ the package yesterday.",
              ["forward", "deliver", "reply"],
              "deliver",
            ),
            c(
              "u21a3",
              "Don't forget to write the ___ on the envelope.",
              ["inbox", "postcode", "subject line"],
              "postcode",
            ),
          ],
        },
      ]),
      topic("d1-u21-verbs", "Communication verbs", 6, "Communication verbs", [
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u21b1", "I'll", "you the link by email. (send)", "send"),
            g("u21b2", "Can you", "this message to the whole team? (forward)", "forward"),
            g("u21b3", "She didn't", "to my email. (reply)", "reply"),
          ],
        },
      ]),
      mixed(21, [
        c("u21mx1", "My ___ is full of unread messages.", ["stamp", "inbox", "courier"], "inbox"),
        c(
          "u21mx2",
          "Use the ___ to follow your parcel.",
          ["tracking number", "envelope", "spam"],
          "tracking number",
        ),
        c(
          "u21mx3",
          "I'll ___ you when I finish the meeting.",
          ["hang up", "call back", "deliver"],
          "call back",
        ),
      ]),
    ],
  ),
);

// ——— 22 Modal perfect ———
units.push(
  grammar(
    22,
    "Modals 3: the modal perfect",
    "Speculate about the past with must have, might have, can't have, should have.",
    [
      "Form modal + have + past participle.",
      "Contrast deduction (must/can't have) with regret (should have).",
      "Talk about missed possibilities with could have.",
    ],
    [
      topic("d1-u22-form", "Form & meaning", 8, "Modal perfect", [
        {
          type: "table",
          headers: ["Form", "Meaning", "Example"],
          rows: [
            ["must have + PP", "almost sure (past)", "She must have left early."],
            ["can't have + PP", "almost impossible (past)", "He can't have forgotten."],
            ["might/may have + PP", "possible past", "They might have got lost."],
            ["should have + PP", "regret / criticism", "You should have called."],
            ["could have + PP", "possible but didn't", "We could have won."],
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c(
              "u22a1",
              "The lights are off. They ___ out.",
              ["must have gone", "should have gone", "must go"],
              "must have gone",
            ),
            c(
              "u22a2",
              "You ___ me — I waited for an hour.",
              ["might have told", "should have told", "must have told"],
              "should have told",
            ),
            c(
              "u22a3",
              "He ___ the train; he was still at home at 8.",
              ["must have missed", "can't have missed", "should have missed"],
              "can't have missed",
            ),
          ],
        },
      ]),
      topic("d1-u22-practice", "Practice", 6, "Practice", [
        {
          type: "gap",
          title: "A · Complete with a modal perfect idea",
          items: [
            g("u22b1", "I", "have locked the door, but I'm not sure. (might)", "might"),
            g("u22b2", "She", "have seen the message — check her phone. (can't)", "can't"),
            g("u22b3", "We", "have taken a taxi. Walking was a mistake. (should)", "should"),
          ],
        },
      ]),
      mixed(22, [
        c(
          "u22mx1",
          "Someone ___ my umbrella — it was here a minute ago.",
          ["must take", "must have taken", "should have taken"],
          "must have taken",
        ),
        c(
          "u22mx2",
          "You ___ harder for the test.",
          ["could have studying", "should have studied", "must have study"],
          "should have studied",
        ),
        c(
          "u22mx3",
          "They ___ the news already.",
          ["might have heard", "might heard", "should hearing"],
          "might have heard",
        ),
      ]),
    ],
  ),
);

// ——— 23 Questions ———
units.push(
  grammar(
    23,
    "Questions, tags, indirect questions",
    "Form yes/no and wh- questions, question tags, and polite indirect questions.",
    [
      "Keep auxiliary order in direct questions.",
      "Match tags to the main clause.",
      "Use if/whether and statement word order in indirect questions.",
    ],
    [
      topic("d1-u23-direct", "Direct questions & tags", 7, "Direct questions and tags", [
        {
          type: "ul",
          items: [
            "Yes/No: Do you live here? Have they finished?",
            "Wh-: Where does she work?",
            "Tags: It's cold, isn't it? You don't mind, do you?",
            "Positive statement → negative tag (and the reverse).",
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c(
              "u23a1",
              "You're free tonight, ___?",
              ["are you", "aren't you", "don't you"],
              "aren't you",
            ),
            c(
              "u23a2",
              "___ does the museum open?",
              ["What time", "How long time", "Which"],
              "What time",
            ),
            c("u23a3", "She can't drive, ___?", ["can she", "can't she", "does she"], "can she"),
          ],
        },
      ]),
      topic("d1-u23-indirect", "Indirect questions", 7, "Indirect questions", [
        {
          type: "ul",
          items: [
            "Could you tell me where the station is? (not where is the station)",
            "I wonder if / whether they will come.",
            "Do you know what time it starts?",
          ],
        },
        {
          type: "gap",
          title: "A · Fix the order (write the missing chunk)",
          items: [
            g("u23b1", "Could you tell me where", "?", "the library is"),
            g("u23b2", "I wonder if she", "the email. (got)", "got"),
            g("u23b3", "Do you know what time the film", "?", "starts"),
          ],
        },
      ]),
      mixed(23, [
        c(
          "u23mx1",
          "They haven't called, ___?",
          ["have they", "haven't they", "did they"],
          "have they",
        ),
        c(
          "u23mx2",
          "Can you tell me ___?",
          ["where is the office", "where the office is", "where the office"],
          "where the office is",
        ),
        c("u23mx3", "___ anyone see what happened?", ["Do", "Does", "Did"], "Did"),
      ]),
    ],
  ),
);

// ——— 24 People daily ———
units.push(
  vocab(
    24,
    "People and daily life",
    "Everyday routines, chores, and describing people.",
    [
      "Talk about daily habits and household chores.",
      "Describe appearance and character briefly.",
      "Use common lifestyle collocations.",
    ],
    [
      topic("d1-u24-routine", "Routines & chores", 6, "Routines and chores", [
        {
          type: "ul",
          items: [
            "get up, get dressed, commute, do the housework",
            "do the washing-up / laundry; take out the rubbish; vacuum",
            "neighbour, stranger, crowd, queue, appointment",
          ],
        },
        {
          type: "choice",
          title: "A · Best word",
          items: [
            c(
              "u24a1",
              "I usually ___ at 6.30 on weekdays.",
              ["get up", "wake the house", "raise"],
              "get up",
            ),
            c(
              "u24a2",
              "Whose turn is it to ___ the rubbish?",
              ["take out", "take off", "take in"],
              "take out",
            ),
            c(
              "u24a3",
              "There was a long ___ at the post office.",
              ["crowd person", "queue", "appointment only"],
              "queue",
            ),
          ],
        },
      ]),
      topic("d1-u24-describe", "Describing people", 6, "Describing people", [
        {
          type: "ul",
          items: [
            "Appearance: tall, slim, curly hair, beard, in her twenties",
            "Character: cheerful, shy, stubborn, generous, reliable",
            "look like / take after a parent",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u24b1", "He takes", "his father — same smile.", "after"),
            g("u24b2", "She's very", "— she always shares her notes. (generous)", "generous"),
            g("u24b3", "I have a dentist's", "at 4 p.m.", "appointment"),
          ],
        },
      ]),
      mixed(24, [
        c(
          "u24mx1",
          "My ___ next door plays loud music.",
          ["stranger", "neighbour", "queue"],
          "neighbour",
        ),
        c("u24mx2", "Could you ___ the washing-up tonight?", ["make", "do", "take"], "do"),
        c(
          "u24mx3",
          "He looks ___ — maybe he needs sleep.",
          ["cheerful", "exhausted", "generous"],
          "exhausted",
        ),
      ]),
    ],
  ),
);

// Fix awkward u24a3 options
units[units.length - 1].chapters[1].blocks[1].items[2] = c(
  "u24a3",
  "There was a long ___ at the post office.",
  ["crowd", "queue", "appointment"],
  "queue",
);

// ——— 25 so/such too/enough ———
units.push(
  grammar(
    25,
    "So / such, too / enough",
    "Intensify with so/such and talk about excess or sufficiency with too/enough.",
    [
      "Use so + adjective/adverb; such + (adjective) noun.",
      "Use too + adjective (excessive); adjective + enough / enough + noun.",
      "Add to-infinitive results: too tired to drive.",
    ],
    [
      topic("d1-u25-so-such", "so / such", 7, "so and such", [
        {
          type: "ul",
          items: [
            "so cold; so quickly",
            "such a nice day; such friendly people; such chaos",
            "so … that / such … that for result",
          ],
        },
        {
          type: "choice",
          title: "A · so or such?",
          items: [
            c("u25a1", "It was ___ a boring lecture.", ["so", "such", "too"], "such"),
            c("u25a2", "The bag was ___ heavy that I stopped.", ["so", "such", "enough"], "so"),
            c("u25a3", "They made ___ noise!", ["so", "such", "too"], "such"),
          ],
        },
      ]),
      topic("d1-u25-too-enough", "too / enough", 7, "too and enough", [
        {
          type: "ul",
          items: [
            "too expensive (more than wanted); not cheap enough",
            "enough time / money (before nouns)",
            "old enough to vote; too young to drive",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u25b1", "This coffee is", "hot to drink. (too)", "too"),
            g("u25b2", "She isn't tall", "to reach the shelf. (enough)", "enough"),
            g("u25b3", "Have we got", "chairs for everyone? (enough)", "enough"),
          ],
        },
      ]),
      mixed(25, [
        c("u25mx1", "He's ___ lazy to tidy his room.", ["enough", "too", "such"], "too"),
        c("u25mx2", "It was ___ great news that we celebrated.", ["so", "such", "too"], "such"),
        c("u25mx3", "The water isn't warm ___.", ["too", "enough", "so"], "enough"),
      ]),
    ],
  ),
);

// ——— 26 Comparatives ———
units.push(
  grammar(
    26,
    "Comparatives and superlatives",
    "Compare people and things with -er/-est, more/most, and useful patterns.",
    [
      "Form regular and common irregular comparisons.",
      "Use as … as and less / the least.",
      "Add much / a bit / far to modify comparisons.",
    ],
    [
      topic("d1-u26-form", "Forms", 8, "Comparative forms", [
        {
          type: "table",
          headers: ["Type", "Comparative", "Superlative"],
          rows: [
            ["short adjectives", "cheaper", "the cheapest"],
            ["long adjectives", "more expensive", "the most expensive"],
            ["irregular", "better / worse", "the best / the worst"],
            ["adverbs", "more carefully", "the most carefully"],
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c(
              "u26a1",
              "This route is ___ than the motorway.",
              ["short", "shorter", "the shortest"],
              "shorter",
            ),
            c(
              "u26a2",
              "She's the ___ person in the team.",
              ["more reliable", "reliablest", "most reliable"],
              "most reliable",
            ),
            c(
              "u26a3",
              "My phone isn't ___ yours.",
              ["as new as", "newer as", "newest than"],
              "as new as",
            ),
          ],
        },
      ]),
      topic("d1-u26-patterns", "Patterns", 6, "Patterns", [
        {
          type: "ul",
          items: [
            "much / far / a lot + comparative; a bit / slightly + comparative",
            "the … the … : The more you practise, the easier it gets.",
            "less interesting / the least expensive",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u26b1", "Today is much", "than yesterday. (warm)", "warmer"),
            g("u26b2", "This is the", "option on the menu. (cheap / superlative)", "cheapest"),
            g("u26b3", "He drives", "carefully than I do. (more)", "more"),
          ],
        },
      ]),
      mixed(26, [
        c(
          "u26mx1",
          "That was the ___ film I've ever seen.",
          ["worse", "worst", "most bad"],
          "worst",
        ),
        c("u26mx2", "Could you speak a bit ___?", ["loud", "louder", "more loud"], "louder"),
        c(
          "u26mx3",
          "This bag is ___ expensive than that one.",
          ["less", "least", "little"],
          "less",
        ),
      ]),
    ],
  ),
);

// ——— 27 Working ———
units.push(
  vocab(
    27,
    "Working and earning",
    "Jobs, workplaces, and money you earn.",
    [
      "Name job types and workplace words.",
      "Talk about salary, shifts, and responsibilities.",
      "Describe applying for work and leaving a job.",
    ],
    [
      topic("d1-u27-jobs", "Jobs", 6, "Jobs and workplaces", [
        {
          type: "ul",
          items: [
            "employee, employer, colleague, manager, intern",
            "full-time / part-time; freelance; shift; overtime",
            "salary / wage; bonus; earn; promote / promotion",
            "apply for a job; CV / résumé; interview; resign; retire",
          ],
        },
        {
          type: "choice",
          title: "A · Best word",
          items: [
            c(
              "u27a1",
              "She works ___ — mornings only.",
              ["overtime", "part-time", "freelance only"],
              "part-time",
            ),
            c(
              "u27a2",
              "He got a ___ after two strong years.",
              ["resignation", "promotion", "wage slip only"],
              "promotion",
            ),
            c(
              "u27a3",
              "Please send your ___ with the application.",
              ["bonus", "CV", "shift"],
              "CV",
            ),
          ],
        },
      ]),
      topic("d1-u27-collocations", "Collocations", 6, "Work collocations", [
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u27b1", "I'd like to apply", "the marketing role.", "for"),
            g("u27b2", "They offered me a higher", ".", "salary", ["wage"]),
            g("u27b3", "She", "from the company last month. (resign)", "resigned"),
          ],
        },
      ]),
      mixed(27, [
        c(
          "u27mx1",
          "My ___ expects everyone in by 9.",
          ["employee", "employer", "intern"],
          "employer",
        ),
        c("u27mx2", "Nurses often work night ___.", ["salaries", "shifts", "CVs"], "shifts"),
        c("u27mx3", "He plans to ___ at 65.", ["resign suddenly", "retire", "apply"], "retire"),
      ]),
    ],
  ),
);

// Fix awkward options
units[units.length - 1].chapters[1].blocks[1].items = [
  c("u27a1", "She works ___ — mornings only.", ["overtime", "part-time", "freelance"], "part-time"),
  c(
    "u27a2",
    "He got a ___ after two strong years.",
    ["resignation", "promotion", "interview"],
    "promotion",
  ),
  c("u27a3", "Please send your ___ with the application.", ["bonus", "CV", "shift"], "CV"),
];
units[units.length - 1].chapters.at(-1).blocks[0].items[2] = c(
  "u27mx3",
  "He plans to ___ at 65.",
  ["resign", "retire", "apply"],
  "retire",
);

// ——— 28 Conditionals 1 ———
units.push(
  grammar(
    28,
    "Conditionals 1 (zero, first, second)",
    "Build zero, first, and second conditionals for facts, real futures, and unreal presents.",
    [
      "Zero: if + present, present (habits/facts).",
      "First: if + present, will (real future).",
      "Second: if + past, would (unreal now).",
    ],
    [
      topic("d1-u28-zero-first", "Zero & first", 7, "Zero and first conditionals", [
        {
          type: "table",
          headers: ["Type", "Form", "Example"],
          rows: [
            ["Zero", "If + present, present", "If you heat ice, it melts."],
            ["First", "If + present, will + V", "If it rains, we'll stay in."],
            ["unless", "if not", "Unless you hurry, you'll miss it."],
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c(
              "u28a1",
              "If you press this button, the light ___.",
              ["will come", "comes", "would come"],
              "comes",
            ),
            c(
              "u28a2",
              "If I see Anna, I ___ her the news.",
              ["tell", "will tell", "would tell"],
              "will tell",
            ),
            c(
              "u28a3",
              "___ you book today, the price will rise.",
              ["If", "Unless", "When always"],
              "Unless",
            ),
          ],
        },
      ]),
      topic("d1-u28-second", "Second", 7, "Second conditional", [
        {
          type: "ul",
          items: [
            "If + past simple, would / could / might + base verb",
            "were for all persons is common: If I were you…",
            "Unreal or unlikely present/future situations",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u28b1", "If I", "more time, I would learn Italian. (have)", "had"),
            g("u28b2", "If she were here, she", "know what to do. (would)", "would"),
            g("u28b3", "What would you do if you", "the lottery? (win)", "won"),
          ],
        },
      ]),
      mixed(28, [
        c(
          "u28mx1",
          "If he studied harder, he ___ better marks.",
          ["gets", "will get", "would get"],
          "would get",
        ),
        c(
          "u28mx2",
          "If the shop is open, I ___ some milk.",
          ["buy", "will buy", "would buy"],
          "will buy",
        ),
        c(
          "u28mx3",
          "Water ___ if you cool it to 0°C.",
          ["freezes", "will freeze only first", "would freeze"],
          "freezes",
        ),
      ]),
    ],
  ),
);
units[units.length - 1].chapters[1].blocks[1].items[2] = c(
  "u28a3",
  "___ you book today, the price will rise.",
  ["If", "Unless", "When"],
  "Unless",
);
units[units.length - 1].chapters.at(-1).blocks[0].items[2] = c(
  "u28mx3",
  "Water ___ if you cool it to 0°C.",
  ["freezes", "will freeze", "would freeze"],
  "freezes",
);

// ——— 29 Conditionals 2 ———
units.push(
  grammar(
    29,
    "Conditionals 2 (third)",
    "Talk about unreal past situations with the third conditional and a light look at mixed forms.",
    [
      "Form if + past perfect, would have + past participle.",
      "Express past regrets and alternative histories.",
      "Recognise mixed conditionals briefly.",
    ],
    [
      topic("d1-u29-third", "Third conditional", 8, "Third conditional", [
        {
          type: "table",
          headers: ["Clause", "Form"],
          rows: [
            ["If-clause", "If + past perfect"],
            ["Result", "would / could / might have + past participle"],
            ["Example", "If I had left earlier, I would have caught the train."],
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c(
              "u29a1",
              "If you had called, I ___ you a lift.",
              ["gave", "would give", "would have given"],
              "would have given",
            ),
            c(
              "u29a2",
              "If she ___ harder, she might have passed.",
              ["studied", "had studied", "would study"],
              "had studied",
            ),
            c(
              "u29a3",
              "We ___ lost if we had used a map.",
              ["wouldn't get", "wouldn't have got", "didn't get"],
              "wouldn't have got",
            ),
          ],
        },
      ]),
      topic("d1-u29-mixed", "Mixed note", 5, "Mixed conditionals (brief)", [
        {
          type: "p",
          text: "Past cause → present result: If I had slept more, I wouldn't be so tired now. Present condition → past result is less common at B1 — focus on clear third conditionals first.",
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u29b1", "If they had left on time, they", "be here now. (would)", "would"),
            g(
              "u29b2",
              "If I",
              "your number, I would have texted. (have / past perfect)",
              "had had",
            ),
            g("u29b3", "She might have won if she", "entered. (have)", "had"),
          ],
        },
      ]),
      mixed(29, [
        c(
          "u29mx1",
          "If we ___ a taxi, we wouldn't have been late.",
          ["took", "had taken", "have taken"],
          "had taken",
        ),
        c(
          "u29mx2",
          "I ___ the job if I had known about the hours.",
          ["wouldn't take", "wouldn't have taken", "didn't take"],
          "wouldn't have taken",
        ),
        c(
          "u29mx3",
          "He could have helped if you ___ him.",
          ["ask", "had asked", "asked"],
          "had asked",
        ),
      ]),
    ],
  ),
);

// ——— 30 Body ———
units.push(
  vocab(
    30,
    "Body and lifestyle",
    "Health, body parts, and lifestyle habits.",
    [
      "Name common body and health words.",
      "Describe symptoms and healthy habits.",
      "Use lifestyle collocations (keep fit, cut down on…).",
    ],
    [
      topic("d1-u30-body", "Body & health", 6, "Body and health", [
        {
          type: "ul",
          items: [
            "shoulder, wrist, ankle, throat, stomach, skin",
            "symptom, fever, cough, ache / pain, injury",
            "prescription, treatment, recover, appointment (doctor)",
          ],
        },
        {
          type: "choice",
          title: "A · Best word",
          items: [
            c(
              "u30a1",
              "I've got a sore ___ and can't speak well.",
              ["ankle", "throat", "wrist"],
              "throat",
            ),
            c(
              "u30a2",
              "The doctor wrote a ___ for antibiotics.",
              ["treatment only", "prescription", "fever"],
              "prescription",
            ),
            c(
              "u30a3",
              "It took weeks to ___ after the flu.",
              ["recover", "injure", "ache"],
              "recover",
            ),
          ],
        },
      ]),
      topic("d1-u30-lifestyle", "Lifestyle", 6, "Lifestyle", [
        {
          type: "ul",
          items: [
            "keep fit; work out; balanced diet; junk food",
            "cut down on sugar; give up smoking; put on / lose weight",
            "stressful; exhausting; relaxing; get enough sleep",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u30b1", "I'm trying to cut", "on caffeine.", "down"),
            g("u30b2", "She goes to the gym to keep", ".", "fit"),
            g("u30b3", "He put", "five kilos over winter.", "on"),
          ],
        },
      ]),
      mixed(30, [
        c("u30mx1", "My legs ___ after the long hike.", ["fever", "ache", "recover"], "ache"),
        c(
          "u30mx2",
          "A ___ diet includes fruit and vegetables.",
          ["junk", "balanced", "stressful"],
          "balanced",
        ),
        c("u30mx3", "You should ___ smoking.", ["put on", "give up", "work out"], "give up"),
      ]),
    ],
  ),
);
units[units.length - 1].chapters[1].blocks[1].items[1] = c(
  "u30a2",
  "The doctor wrote a ___ for antibiotics.",
  ["treatment", "prescription", "fever"],
  "prescription",
);

units.push(
  review(7, "19–21", [
    c("r7a1", "You ___ see a dentist about that tooth.", ["should", "able", "must have"], "should"),
    c(
      "r7a2",
      "Staff ___ wear a badge — it's the rule.",
      ["might", "have to", "shouldn't permission"],
      "have to",
    ),
    c(
      "r7a3",
      "Please ___ the email to your manager.",
      ["deliver post", "forward", "stamp"],
      "forward",
    ),
    c("r7a4", "He ___ be in — his car isn't here.", ["must", "can't", "should advice"], "can't"),
  ]),
);
// fix r7 options
units[units.length - 1].chapters[1].blocks[0].items = [
  c(
    "r7a1",
    "You ___ see a dentist about that tooth.",
    ["should", "able to", "must have"],
    "should",
  ),
  c(
    "r7a2",
    "Staff ___ wear a badge — it's the rule.",
    ["might", "have to", "shouldn't"],
    "have to",
  ),
  c("r7a3", "Please ___ the email to your manager.", ["deliver", "forward", "stamp"], "forward"),
  c("r7a4", "He ___ be in — his car isn't here.", ["must", "can't", "should"], "can't"),
];

units.push(
  review(8, "22–24", [
    c("r8a1", "You ___ have told me earlier.", ["should", "must be", "can"], "should"),
    c("r8a2", "You're tired, ___?", ["are you", "aren't you", "don't you"], "aren't you"),
    c("r8a3", "Do you know where ___?", ["is the stop", "the stop is", "the stop"], "the stop is"),
    c("r8a4", "I need to ___ the rubbish.", ["take out", "take after", "get up"], "take out"),
  ]),
);
units[units.length - 1].chapters[1].blocks[0].items[0] = c(
  "r8a1",
  "You ___ have told me earlier.",
  ["should", "must", "can"],
  "should",
);

units.push(
  review(9, "25–27", [
    c("r9a1", "It was ___ a difficult exam.", ["so", "such", "too"], "such"),
    c(
      "r9a2",
      "This bag is ___ than that one.",
      ["expensive", "more expensive", "most expensive"],
      "more expensive",
    ),
    c("r9a3", "She works night ___.", ["salaries", "shifts", "bonuses"], "shifts"),
    c("r9a4", "He's not old ___ to drive.", ["too", "enough", "so"], "enough"),
  ]),
);

units.push(
  review(10, "28–30", [
    c("r10a1", "If it rains, we ___ indoors.", ["stay", "will stay", "would stay"], "will stay"),
    c("r10a2", "If I ___ you, I'd apologise.", ["am", "was", "were"], "were"),
    c(
      "r10a3",
      "If they had left earlier, they ___ the plane.",
      ["caught", "would catch", "would have caught"],
      "would have caught",
    ),
    c("r10a4", "I'm trying to ___ sugar.", ["put on", "cut down on", "take after"], "cut down on"),
  ]),
);

// ——— 31 Reported speech ———
units.push(
  grammar(
    31,
    "Reported speech",
    "Report statements with tense backshift and pronoun changes.",
    [
      "Backshift present → past, will → would, etc.",
      "Change pronouns and time phrases when needed.",
      "Keep tense if the situation is still true (optional).",
    ],
    [
      topic("d1-u31-statements", "Statements", 8, "Reported statements", [
        {
          type: "table",
          headers: ["Direct", "Reported"],
          rows: [
            ['"I work here."', "She said she worked there."],
            ['"I\'m tired."', "He said he was tired."],
            ['"I\'ve finished."', "They said they had finished."],
            ['"I\'ll help."', "She said she would help."],
            ['"I can swim."', "He said he could swim."],
          ],
        },
        {
          type: "choice",
          title: "A · Choose the report",
          items: [
            c(
              "u31a1",
              '"I live in Leeds." → She said she ___ in Leeds.',
              ["lives", "lived", "had live"],
              "lived",
            ),
            c(
              "u31a2",
              '"We\'ll be late." → They said they ___ be late.',
              ["will", "would", "can"],
              "would",
            ),
            c(
              "u31a3",
              '"I can\'t come." → He said he ___ come.',
              ["can't", "couldn't", "mustn't"],
              "couldn't",
            ),
          ],
        },
      ]),
      topic("d1-u31-say-tell", "say / tell", 5, "say and tell", [
        {
          type: "ul",
          items: [
            "tell someone (that)… — needs an object",
            "say (that)… — no person object (or say to someone)",
            "Time shifts: today → that day; tomorrow → the next day; yesterday → the day before",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u31b1", "She", "me that the shop was closed. (tell)", "told"),
            g("u31b2", "He", "he was busy. (say)", "said"),
            g("u31b3", '"I\'ll call tomorrow." → She said she would call the', "day.", "next"),
          ],
        },
      ]),
      mixed(31, [
        c(
          "u31mx1",
          '"I\'ve lost my keys." → He said he ___ his keys.',
          ["lost", "has lost", "had lost"],
          "had lost",
        ),
        c("u31mx2", "Please ___ her the truth.", ["say", "tell", "talk"], "tell"),
        c(
          "u31mx3",
          '"I may be late." → She said she ___ be late.',
          ["may", "might", "can"],
          "might",
        ),
      ]),
    ],
  ),
);

// ——— 32 Reported questions ———
units.push(
  grammar(
    32,
    "Reported questions, orders, requests",
    "Report questions with if/whether or wh- words, and report orders with tell/ask + to.",
    [
      "Use statement word order in reported questions.",
      "Choose if/whether for yes/no questions.",
      "Report orders/requests with tell/ask + object + to-infinitive.",
    ],
    [
      topic("d1-u32-questions", "Reported questions", 7, "Reported questions", [
        {
          type: "ul",
          items: [
            '"Where do you live?" → She asked where I lived.',
            '"Are you ready?" → He asked if / whether I was ready.',
            "No do/does/did; no question mark in the report.",
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c(
              "u32a1",
              '"Do you like tea?" → She asked ___ I liked tea.',
              ["do", "if", "where"],
              "if",
            ),
            c(
              "u32a2",
              '"What time does it start?" → He asked what time ___.',
              ["does it start", "it started", "did it start"],
              "it started",
            ),
            c(
              "u32a3",
              '"Have you finished?" → They asked if I ___.',
              ["have finished", "had finished", "finished have"],
              "had finished",
            ),
          ],
        },
      ]),
      topic("d1-u32-orders", "Orders & requests", 7, "Orders and requests", [
        {
          type: "ul",
          items: [
            '"Sit down." → She told me to sit down.',
            '"Don\'t be late." → He told us not to be late.',
            '"Please help." → She asked me to help.',
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u32b1", "The teacher told us", "talk. (not / to)", "not to"),
            g("u32b2", "Mum asked me", "the door. (to lock)", "to lock"),
            g("u32b3", "He told her", "careful. (to be)", "to be"),
          ],
        },
      ]),
      mixed(32, [
        c(
          "u32mx1",
          '"Can you swim?" → She asked if I ___.',
          ["can swim", "could swim", "swam can"],
          "could swim",
        ),
        c(
          "u32mx2",
          '"Don\'t touch that." → He told me ___ touch that.',
          ["to not", "not to", "don't to"],
          "not to",
        ),
        c(
          "u32mx3",
          '"Where is the exit?" → She asked where the exit ___.',
          ["was", "is was", "did"],
          "was",
        ),
      ]),
    ],
  ),
);

// ——— 33 Creating ———
units.push(
  vocab(
    33,
    "Creating and building",
    "Make, design, and construction vocabulary.",
    [
      "Describe materials and building stages.",
      "Use create / design / construct / repair words.",
      "Talk about tools and DIY simply.",
    ],
    [
      topic("d1-u33-words", "Key words", 6, "Key words", [
        {
          type: "ul",
          items: [
            "design, create, invent, build, construct, assemble",
            "material, wood, metal, concrete, fabric, plastic",
            "tool, hammer, nail, screw, glue, paint",
            "repair, renovate, demolish, foundation, scaffold",
          ],
        },
        {
          type: "choice",
          title: "A · Best word",
          items: [
            c(
              "u33a1",
              "Architects ___ buildings before construction starts.",
              ["demolish", "design", "glue"],
              "design",
            ),
            c(
              "u33a2",
              "They had to ___ the old warehouse.",
              ["assemble", "demolish", "paint only"],
              "demolish",
            ),
            c(
              "u33a3",
              "You'll need a ___ to hang the picture frame.",
              ["foundation", "hammer", "scaffold"],
              "hammer",
            ),
          ],
        },
      ]),
      topic("d1-u33-collocations", "Collocations", 6, "Collocations", [
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u33b1", "The bridge is made", "steel and concrete.", "of"),
            g("u33b2", "We're going to renovate the kitchen — a big DIY", ".", "project"),
            g("u33b3", "Workers assembled the furniture step", "step.", "by"),
          ],
        },
      ]),
      mixed(33, [
        c(
          "u33mx1",
          "The ___ of the house must be strong.",
          ["scaffold", "foundation", "fabric"],
          "foundation",
        ),
        c("u33mx2", "Can you ___ this broken chair?", ["design", "repair", "invent"], "repair"),
        c(
          "u33mx3",
          "She created a dress from recycled ___.",
          ["concrete", "fabric", "nails"],
          "fabric",
        ),
      ]),
    ],
  ),
);
units[units.length - 1].chapters[1].blocks[1].items[1] = c(
  "u33a2",
  "They had to ___ the old warehouse.",
  ["assemble", "demolish", "paint"],
  "demolish",
);

// ——— 34 Objects ———
units.push(
  grammar(
    34,
    "Direct and indirect objects",
    "Place people and things after give, send, show, tell, and similar verbs.",
    [
      "Use verb + person + thing OR verb + thing + to/for + person.",
      "Know which verbs take to and which take for.",
      "Pronoun objects sit close to the verb.",
    ],
    [
      topic("d1-u34-patterns", "Patterns", 8, "Object patterns", [
        {
          type: "table",
          headers: ["Pattern", "Example"],
          rows: [
            ["V + IO + DO", "She gave Tom a gift."],
            ["V + DO + to + IO", "She gave a gift to Tom."],
            ["V + DO + for + IO", "He made a cake for us."],
            [
              "Pronoun DO",
              "Give it to me. (not Give me it — also heard, but to-phrase is safest with it)",
            ],
          ],
        },
        {
          type: "ul",
          items: [
            "to: give, send, show, lend, offer, pass, tell",
            "for: make, buy, cook, find, get, keep",
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c("u34a1", "Can you send ___ the file?", ["to me", "me", "for me"], "me"),
            c("u34a2", "They bought a present ___ their teacher.", ["to", "for", "at"], "for"),
            c("u34a3", "Please pass the salt ___ Sara.", ["to", "for", "at"], "to"),
          ],
        },
      ]),
      topic("d1-u34-practice", "Practice", 5, "Practice", [
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u34b1", "She told", "a funny story. (us)", "us"),
            g("u34b2", "I lent my charger", "Mark.", "to"),
            g("u34b3", "Could you get a glass of water", "me?", "for"),
          ],
        },
      ]),
      mixed(34, [
        c("u34mx1", "He showed ___ his photos.", ["to we", "us", "for us"], "us"),
        c("u34mx2", "I'll make some tea ___ you.", ["to", "for", "at"], "for"),
        c(
          "u34mx3",
          "Give ___ to your sister.",
          ["this letter", "to this letter", "letter this"],
          "this letter",
        ),
      ]),
    ],
  ),
);

// ——— 35 wish ———
units.push(
  grammar(
    35,
    "wish",
    "Express regrets and wishes about present and past with wish, plus wish + would.",
    [
      "wish + past simple for present wishes.",
      "wish + past perfect for past regrets.",
      "wish + would for annoyance or wanted change.",
    ],
    [
      topic("d1-u35-present-past", "Present & past wishes", 8, "Present and past wishes", [
        {
          type: "table",
          headers: ["Meaning", "Form", "Example"],
          rows: [
            ["Present unreal", "wish + past simple", "I wish I knew the answer."],
            ["Past regret", "wish + past perfect", "I wish I had studied."],
            ["be", "often were", "I wish I were taller."],
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c("u35a1", "I wish I ___ more free time.", ["have", "had", "had had"], "had"),
            c(
              "u35a2",
              "She wishes she ___ the job offer.",
              ["didn't refuse", "hadn't refused", "hasn't refused"],
              "hadn't refused",
            ),
            c("u35a3", "I wish it ___ summer all year.", ["is", "was", "were"], "were"),
          ],
        },
      ]),
      topic("d1-u35-would", "wish + would", 5, "wish + would", [
        {
          type: "ul",
          items: [
            "I wish you would stop whistling. (annoying habit)",
            "I wish it would stop raining. (wanted change)",
            "Don't use wish + would about yourself for ability: not I wish I would swim → I wish I could swim.",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u35b1", "I wish you", "tidy your desk. (would)", "would"),
            g("u35b2", "I wish I", "speak Japanese. (could)", "could"),
            g("u35b3", "He wishes he", "bought the tickets earlier. (had)", "had"),
          ],
        },
      ]),
      mixed(35, [
        c("u35mx1", "I wish we ___ on holiday now.", ["are", "were", "had been"], "were"),
        c(
          "u35mx2",
          "They wish they ___ that house.",
          ["bought", "had bought", "have bought"],
          "had bought",
        ),
        c(
          "u35mx3",
          "I wish the neighbours ___ quieter.",
          ["are", "would be", "will be"],
          "would be",
        ),
      ]),
    ],
  ),
);

// ——— 36 Nature ———
units.push(
  vocab(
    36,
    "Nature and the universe",
    "Landscape, weather, space, and environment words.",
    [
      "Name natural features and weather.",
      "Talk about the environment and pollution.",
      "Use basic space vocabulary.",
    ],
    [
      topic("d1-u36-nature", "Nature & weather", 6, "Nature and weather", [
        {
          type: "ul",
          items: [
            "valley, cliff, shore, rainforest, desert, volcano",
            "forecast, breeze, flood, drought, thunder, lightning",
            "planet, star, orbit, galaxy, eclipse, astronaut",
          ],
        },
        {
          type: "choice",
          title: "A · Best word",
          items: [
            c(
              "u36a1",
              "A long period without rain is a ___.",
              ["flood", "drought", "breeze"],
              "drought",
            ),
            c("u36a2", "The ___ shows rain tomorrow.", ["orbit", "forecast", "shore"], "forecast"),
            c(
              "u36a3",
              "Earth ___ the sun once a year.",
              ["eclipses", "orbits", "forecasts"],
              "orbits",
            ),
          ],
        },
      ]),
      topic("d1-u36-environment", "Environment", 6, "Environment", [
        {
          type: "ul",
          items: [
            "pollution, recycle, renewable energy, carbon footprint",
            "protect wildlife; endangered species; climate change",
            "solar / wind power; waste; litter",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u36b1", "We should recycle paper and plastic to reduce", ".", "waste", ["litter"]),
            g("u36b2", "Wind farms produce renewable", ".", "energy", ["power"]),
            g("u36b3", "Many animals are becoming endangered", ".", "species"),
          ],
        },
      ]),
      mixed(36, [
        c("u36mx1", "Lava comes from a ___.", ["valley", "volcano", "galaxy"], "volcano"),
        c("u36mx2", "Please don't drop ___ in the park.", ["litter", "orbit", "thunder"], "litter"),
        c(
          "u36mx3",
          "An ___ trains for space missions.",
          ["astronaut", "forecast", "shore"],
          "astronaut",
        ),
      ]),
    ],
  ),
);

units.push(
  review(11, "31–33", [
    c("r11a1", '"I am busy." → She said she ___ busy.', ["is", "was", "had been"], "was"),
    c(
      "r11a2",
      '"Where do you work?" → He asked where I ___.',
      ["work", "worked", "did work"],
      "worked",
    ),
    c("r11a3", "She told me ___ quiet.", ["to be", "be", "being"], "to be"),
    c(
      "r11a4",
      "They will ___ the old factory next month.",
      ["design", "demolish", "orbit"],
      "demolish",
    ),
  ]),
);

units.push(
  review(12, "34–36", [
    c("r12a1", "I bought a gift ___ my sister.", ["to", "for", "at"], "for"),
    c("r12a2", "I wish I ___ the truth earlier.", ["know", "knew", "had known"], "had known"),
    c("r12a3", "Please pass ___ the menu.", ["me", "to I", "for me the"], "me"),
    c("r12a4", "We should reduce our carbon ___.", ["forecast", "footprint", "orbit"], "footprint"),
  ]),
);

// ——— 37 -ing / infinitive ———
units.push(
  grammar(
    37,
    "-ing and infinitive",
    "Choose -ing or to-infinitive after common verbs, and after adjectives/prepositions.",
    [
      "Remember verb lists: enjoy + -ing; decide + to.",
      "Use -ing after prepositions.",
      "Notice meaning changes (stop, remember, try).",
    ],
    [
      topic("d1-u37-patterns", "Patterns", 8, "-ing vs to-infinitive", [
        {
          type: "ul",
          items: [
            "+ -ing: enjoy, finish, avoid, suggest, mind, keep, practise",
            "+ to-infinitive: decide, hope, plan, want, need, learn, offer, refuse",
            "after adjectives: happy to help; after prepositions: good at swimming",
            "stop smoking (quit) vs stop to smoke (pause in order to)",
          ],
        },
        {
          type: "choice",
          title: "A · Choose the form",
          items: [
            c(
              "u37a1",
              "She enjoys ___ early.",
              ["to get up", "getting up", "get up"],
              "getting up",
            ),
            c("u37a2", "We decided ___ by train.", ["going", "to go", "go"], "to go"),
            c(
              "u37a3",
              "He's interested in ___ photography.",
              ["learn", "to learn", "learning"],
              "learning",
            ),
          ],
        },
      ]),
      topic("d1-u37-changes", "Meaning changes", 6, "Meaning changes", [
        {
          type: "ul",
          items: [
            "remember doing (memory of past) / remember to do (don't forget)",
            "try doing (experiment) / try to do (effort)",
            "forget doing (rarely) / forget to do (didn't remember duty)",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u37b1", "Please remember", "the door. (to lock)", "to lock"),
            g("u37b2", "I remember", "her at the party. (meet / -ing)", "meeting"),
            g("u37b3", "He stopped", "because the battery died. (work / -ing)", "working"),
          ],
        },
      ]),
      mixed(37, [
        c("u37mx1", "Would you mind ___ the window?", ["open", "opening", "to open"], "opening"),
        c("u37mx2", "She refused ___ the form.", ["signing", "to sign", "sign"], "to sign"),
        c("u37mx3", "I'm tired of ___ for the bus.", ["wait", "to wait", "waiting"], "waiting"),
      ]),
    ],
  ),
);

// ——— 38 both either neither ———
units.push(
  grammar(
    38,
    "Both, either, neither, so, nor",
    "Link two ideas with both…and, either…or, neither…nor, and agree with so/neither.",
    [
      "Use both/either/neither with nouns and of-phrases.",
      "Build correlative pairs correctly.",
      "Agree with so do I / neither do I.",
    ],
    [
      topic("d1-u38-pairs", "Correlatives", 7, "both / either / neither", [
        {
          type: "ul",
          items: [
            "both Ana and Ben; both of them",
            "either tea or coffee; either of the options",
            "neither cash nor card; neither of us",
            "Verb agreement: Neither of them is ready. (singular verb common)",
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c(
              "u38a1",
              "___ roads lead to the station — pick one.",
              ["Both", "Either", "Neither"],
              "Either",
            ),
            c(
              "u38a2",
              "___ of the answers is correct.",
              ["Both", "Neither", "Either all"],
              "Neither",
            ),
            c("u38a3", "She speaks ___ French and Spanish.", ["either", "both", "neither"], "both"),
          ],
        },
      ]),
      topic("d1-u38-so-nor", "so / neither", 6, "so and neither", [
        {
          type: "ul",
          items: [
            "Positive agreement: I like jazz. — So do I.",
            "Negative agreement: I don't eat meat. — Neither do I. / Nor do I.",
            "Match the auxiliary: So have I; Neither can she.",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u38b1", "I'm hungry. —", "am I. (So)", "So"),
            g("u38b2", "He can't drive. — Neither", "I.", "can"),
            g("u38b3", "We have finished. — So", "we.", "have"),
          ],
        },
      ]),
      mixed(38, [
        c(
          "u38mx1",
          "You can have ___ the red bag or the blue one.",
          ["both", "either", "neither"],
          "either",
        ),
        c(
          "u38mx2",
          "I don't like horror films. — ___ do I.",
          ["So", "Neither", "Either"],
          "Neither",
        ),
        c("u38mx3", "___ of us wanted to leave early.", ["Both", "Either", "Neither"], "Neither"),
      ]),
    ],
  ),
);
units[units.length - 1].chapters[1].blocks[1].items[1] = c(
  "u38a2",
  "___ of the answers is correct.",
  ["Both", "Neither", "Either"],
  "Neither",
);

// ——— 39 Laughing crying ———
units.push(
  vocab(
    39,
    "Laughing and crying",
    "Feelings, reactions, and emotional expressions.",
    [
      "Name common emotions accurately.",
      "Describe reactions (burst into tears, burst out laughing).",
      "Use adjectives ending in -ed vs -ing carefully.",
    ],
    [
      topic("d1-u39-feelings", "Feelings", 6, "Feelings", [
        {
          type: "ul",
          items: [
            "delighted, furious, anxious, embarrassed, proud, jealous",
            "burst into tears; burst out laughing; cheer up; calm down",
            "sense of humour; joke; comedy; tragedy",
            "interested vs interesting; bored vs boring",
          ],
        },
        {
          type: "choice",
          title: "A · Best word",
          items: [
            c(
              "u39a1",
              "The film was so ___ that half the audience left.",
              ["bored", "boring", "embarrassed"],
              "boring",
            ),
            c(
              "u39a2",
              "She ___ into tears when she heard the news.",
              ["burst", "cheered", "joked"],
              "burst",
            ),
            c("u39a3", "He has a great sense of ___.", ["tragedy", "humour", "anxiety"], "humour"),
          ],
        },
      ]),
      topic("d1-u39-reactions", "Reactions", 6, "Reactions", [
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u39b1", "Cheer", "! It's only a practice test.", "up"),
            g("u39b2", "I was really", "about the interview. (anxious)", "anxious"),
            g("u39b3", "They burst out", "at his joke.", "laughing"),
          ],
        },
      ]),
      mixed(39, [
        c(
          "u39mx1",
          "I'm ___ in learning Korean.",
          ["interesting", "interested", "embarrassed"],
          "interested",
        ),
        c(
          "u39mx2",
          "Please ___ down and tell me what happened.",
          ["cheer", "calm", "burst"],
          "calm",
        ),
        c(
          "u39mx3",
          "She felt ___ when everyone clapped.",
          ["furious", "proud", "jealous of clap"],
          "proud",
        ),
      ]),
    ],
  ),
);
units[units.length - 1].chapters.at(-1).blocks[0].items[2] = c(
  "u39mx3",
  "She felt ___ when everyone clapped.",
  ["furious", "proud", "jealous"],
  "proud",
);

// ——— 40 Connectives ———
units.push(
  grammar(
    40,
    "Connectives",
    "Link ideas with contrast, reason, result, and purpose words.",
    [
      "Contrast with although / even though / despite / however.",
      "Give reasons with because / since / as; results with so / therefore.",
      "Express purpose with to / in order to / so that.",
    ],
    [
      topic("d1-u40-contrast-reason", "Contrast & reason", 7, "Contrast and reason", [
        {
          type: "ul",
          items: [
            "although / even though + clause",
            "despite / in spite of + noun / -ing",
            "however / nevertheless between sentences",
            "because / since / as + clause; because of + noun",
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c(
              "u40a1",
              "___ it was raining, we played tennis.",
              ["Despite", "Although", "Because of"],
              "Although",
            ),
            c(
              "u40a2",
              "We stayed in ___ the storm.",
              ["although", "despite", "however"],
              "despite",
            ),
            c(
              "u40a3",
              "She was late ___ the traffic.",
              ["because", "because of", "although"],
              "because of",
            ),
          ],
        },
      ]),
      topic("d1-u40-result-purpose", "Result & purpose", 6, "Result and purpose", [
        {
          type: "ul",
          items: [
            "so + clause; therefore / as a result (more formal)",
            "to / in order to + verb; so that + clause",
          ],
        },
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u40b1", "I left early", "that I could catch the bus.", "so"),
            g("u40b2", "He studies hard in order", "pass. (to)", "to"),
            g("u40b3", "It was freezing;", "we lit the fire. (so)", "so"),
          ],
        },
      ]),
      mixed(40, [
        c(
          "u40mx1",
          "___ feeling ill, she went to work.",
          ["Although", "Despite", "Because"],
          "Despite",
        ),
        c("u40mx2", "Take a map ___ you don't get lost.", ["to", "so that", "despite"], "so that"),
        c("u40mx3", "I was tired, ___ I went to bed.", ["although", "so", "despite"], "so"),
      ]),
    ],
  ),
);

// ——— 41 Causative ———
units.push(
  grammar(
    41,
    "The causative",
    "Use have/get something done when someone else does the job for you.",
    [
      "Form have / get + object + past participle.",
      "Contrast with do it yourself.",
      "Use get someone to do / have someone do for arranging people.",
    ],
    [
      topic("d1-u41-form", "Form", 8, "have/get something done", [
        {
          type: "table",
          headers: ["Form", "Example"],
          rows: [
            ["have + object + PP", "I had my hair cut."],
            ["get + object + PP", "I got my phone fixed."],
            ["DIY contrast", "I cut my hair myself. (I did it)"],
            ["arrange a person", "I got him to help. / I had her check it."],
          ],
        },
        {
          type: "choice",
          title: "A · Choose",
          items: [
            c(
              "u41a1",
              "We're ___ our kitchen redesigned next month.",
              ["having", "making", "doing"],
              "having",
            ),
            c(
              "u41a2",
              "I need to get this document ___.",
              ["translate", "translated", "translating"],
              "translated",
            ),
            c("u41a3", "She ___ her car serviced yesterday.", ["had", "made", "did"], "had"),
          ],
        },
      ]),
      topic("d1-u41-practice", "Practice", 5, "Practice", [
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u41b1", "They had the windows", "last week. (clean / PP)", "cleaned"),
            g("u41b2", "Can you get someone", "look at the boiler? (to)", "to"),
            g("u41b3", "I must get my eyes", ". (test / PP)", "tested"),
          ],
        },
      ]),
      mixed(41, [
        c("u41mx1", "He ___ his suit dry-cleaned for the wedding.", ["got", "made", "did"], "got"),
        c("u41mx2", "We had the roof ___.", ["repair", "repaired", "repairing"], "repaired"),
        c(
          "u41mx3",
          "I'll ___ the mechanic check the brakes.",
          ["have", "get to", "make for"],
          "have",
        ),
      ]),
    ],
  ),
);

// ——— 42 Problems ———
units.push(
  vocab(
    42,
    "Problems and solutions",
    "Describe problems, causes, and ways to fix them.",
    [
      "Name problem/solution vocabulary.",
      "Use cause / lead to / solve / deal with.",
      "Talk about complaints and improvements.",
    ],
    [
      topic("d1-u42-words", "Key words", 6, "Key words", [
        {
          type: "ul",
          items: [
            "problem, issue, difficulty, challenge, obstacle",
            "cause, effect, consequence, risk, damage",
            "solve, resolve, fix, deal with, overcome",
            "solution, alternative, suggestion, improvement, complaint",
          ],
        },
        {
          type: "choice",
          title: "A · Best word",
          items: [
            c(
              "u42a1",
              "We need to ___ this issue before Friday.",
              ["damage", "resolve", "risk"],
              "resolve",
            ),
            c(
              "u42a2",
              "Pollution can ___ serious health problems.",
              ["deal with", "lead to", "overcome"],
              "lead to",
            ),
            c(
              "u42a3",
              "Do you have an ___ plan if the train is cancelled?",
              ["obstacle", "alternative", "complaint"],
              "alternative",
            ),
          ],
        },
      ]),
      topic("d1-u42-collocations", "Collocations", 6, "Collocations", [
        {
          type: "gap",
          title: "A · Complete",
          items: [
            g("u42b1", "How did you deal", "the delay?", "with"),
            g("u42b2", "They finally found a", "to the bug.", "solution"),
            g("u42b3", "I'd like to make a", "about the noise.", "complaint"),
          ],
        },
      ]),
      mixed(42, [
        c(
          "u42mx1",
          "Lack of sleep can ___ concentration.",
          ["improve", "damage", "resolve"],
          "damage",
        ),
        c(
          "u42mx2",
          "She overcame every ___ on the project.",
          ["solution", "obstacle", "complaint"],
          "obstacle",
        ),
        c(
          "u42mx3",
          "What's the root ___ of the outage?",
          ["cause", "effect only", "alternative"],
          "cause",
        ),
      ]),
    ],
  ),
);
units[units.length - 1].chapters.at(-1).blocks[0].items[2] = c(
  "u42mx3",
  "What's the root ___ of the outage?",
  ["cause", "effect", "alternative"],
  "cause",
);

units.push(
  review(13, "37–39", [
    c("r13a1", "I enjoy ___ in the sea.", ["to swim", "swimming", "swim"], "swimming"),
    c("r13a2", "___ of the keys fits this lock.", ["Both", "Either", "Neither"], "Neither"),
    c("r13a3", "I like jazz. — ___ do I.", ["Neither", "So", "Either"], "So"),
    c(
      "r13a4",
      "The lecture was ___ — I almost fell asleep.",
      ["bored", "boring", "proud"],
      "boring",
    ),
  ]),
);

units.push(
  review(14, "40–42", [
    c("r14a1", "___ the rain, the match continued.", ["Although", "Despite", "Because"], "Despite"),
    c("r14a2", "I had my laptop ___.", ["repair", "repaired", "repairing"], "repaired"),
    c(
      "r14a3",
      "We must ___ the problem quickly.",
      ["lead to", "deal with", "burst into"],
      "deal with",
    ),
    c(
      "r14a4",
      "She left early ___ catch the train.",
      ["so that", "in order to", "despite"],
      "in order to",
    ),
  ]),
);

function toTs(value, indent = 0) {
  const pad = "  ".repeat(indent);
  if (value === null) return "null";
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const items = value.map((v) => `${pad}  ${toTs(v, indent + 1)}`);
    return `[\n${items.join(",\n")}\n${pad}]`;
  }
  if (typeof value === "object") {
    const keys = Object.keys(value);
    if (keys.length === 0) return "{}";
    const items = keys.map((k) => `${pad}  ${k}: ${toTs(value[k], indent + 1)}`);
    return `{\n${items.join(",\n")}\n${pad}}`;
  }
  return String(value);
}

const header = `import type { UnitSpec } from "./types";

/**
 * Original Destination B1 lessons for Units 7–42 and Reviews R1–R14.
 * Teaching notes only — not a reproduction of Macmillan exercises.
 */
export const UNITS_REST: readonly UnitSpec[] = `;

const file = `${header}${toTs(units)};\n`;
writeFileSync(out, file);
console.log(`Wrote ${out} (${units.length} specs, ${file.length} chars)`);
