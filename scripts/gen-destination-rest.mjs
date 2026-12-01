/**
 * Generates src/features/ielts/destination/content/units-rest.ts
 * Original B1 teaching notes for Units 7–10 and Reviews R1–R3.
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

units.push(
  review(3, "7–9", [
    c("r3a1", "I ___ you as soon as I land.", ["am calling", "will call", "call"], "will call"),
    c("r3a2", "The flight was ___ by fog.", ["delayed", "departed", "boarded"], "delayed"),
    c("r3a3", "See you ___ Monday morning.", ["in", "on", "at"], "on"),
    c("r3a4", "We ___ off at dawn.", ["took", "set", "got"], "set"),
  ]),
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
 * Original Destination B1 lessons for Units 7–10 and Reviews R1–R3.
 * Teaching notes only — not a reproduction of Macmillan exercises.
 */
export const UNITS_REST: readonly UnitSpec[] = `;

const file = `${header}${toTs(units)};\n`;
writeFileSync(out, file);
console.log(`Wrote ${out} (${units.length} specs, ${file.length} chars)`);
