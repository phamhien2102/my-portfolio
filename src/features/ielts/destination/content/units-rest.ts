import type { UnitSpec } from "./types";

/**
 * Original Destination B1 lessons for Units 7–15 and Reviews R1–R5.
 * Teaching notes only — not a reproduction of Macmillan exercises.
 */
export const UNITS_REST: readonly UnitSpec[] = [
  {
    key: "R1",
    kind: "Review",
    name: "Units 1–3",
    chapters: [
      {
        id: "d1-r1-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 1 · Units 1–3",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 1–3. Work the drills, then mark chapters as read.",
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
        id: "d1-r1-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 1 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r1a1",
                prompt: "She usually ___ to work by bike.",
                options: ["go", "goes", "is going"],
                answer: "goes",
              },
              {
                id: "r1a2",
                prompt: "Quiet — the baby ___.",
                options: ["sleeps", "is sleeping", "sleep"],
                answer: "is sleeping",
              },
              {
                id: "r1a3",
                prompt: "When I was a child I ___ a lot of comics.",
                options: ["used to read", "am reading", "use to read"],
                answer: "used to read",
              },
              {
                id: "r1a4",
                prompt: "At weekends we often ___ swimming.",
                options: ["play", "go", "do"],
                answer: "go",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R2",
    kind: "Review",
    name: "Units 4–6",
    chapters: [
      {
        id: "d1-r2-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 2 · Units 4–6",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 4–6. Work the drills, then mark chapters as read.",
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
        id: "d1-r2-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 2 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r2a1",
                prompt: "I ___ this film before.",
                options: ["saw", "have seen", "had seen"],
                answer: "have seen",
              },
              {
                id: "r2a2",
                prompt: "She ___ for three hours — her eyes are tired.",
                options: ["has studied", "has been studying", "studied"],
                answer: "has been studying",
              },
              {
                id: "r2a3",
                prompt: "When we arrived, the train ___.",
                options: ["already left", "had already left", "has already left"],
                answer: "had already left",
              },
              {
                id: "r2a4",
                prompt: "Don't leave your essay until the ___.",
                options: ["tutor", "deadline", "fluency"],
                answer: "deadline",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 7,
    kind: "Grammar",
    name: "Future time",
    chapters: [
      {
        id: "d1-u7-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 7 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Talk about the future with the present continuous, will, be going to and the present simple.",
          },
          {
            type: "goals",
            items: [
              "Use the present continuous for arrangements.",
              "Choose will or be going to for decisions, offers, intentions and predictions.",
              "Use the present simple for timetables.",
            ],
          },
        ],
      },
      {
        id: "d1-u7-will-going",
        label: "Future forms",
        minutes: 12,
        title: "Unit 7 · Future time",
        blocks: [
          {
            type: "table",
            caption: "Present continuous",
            headers: ["Use", "Example"],
            rows: [["Arrangements", "We're driving to Berlin this weekend."]],
          },
          {
            type: "p",
            text: "Things we want to do in the future but have not arranged are called intentions. Do not use the present continuous for intentions — use be going to instead. Do not use the present continuous for predictions — use will or be going to instead.",
          },
          {
            type: "table",
            caption: "will + bare infinitive",
            headers: ["Use", "Example"],
            rows: [
              ["Facts about the future", "The new airport will be the biggest in Europe."],
              ["Predictions", "You'll have a great time in the Bahamas."],
              ["Offers and requests", "We'll help you get ready for your holiday."],
              ["Decisions made now", "I know! I'll go to China this summer."],
            ],
          },
          {
            type: "p",
            text: "With offers which are questions, use Shall with I and we: Shall I drive you to the airport? Do not use will for arrangements.",
          },
          {
            type: "table",
            caption: "be going to + bare infinitive",
            headers: ["Use", "Example"],
            rows: [
              ["Intentions", "I'm going to become an explorer when I grow up."],
              [
                "Predictions (often with evidence we can see)",
                "It's going to rain, so take an umbrella.",
              ],
              ["Facts about the future", "The new airport is going to be the biggest in Europe."],
            ],
          },
          {
            type: "table",
            caption: "Present simple",
            headers: ["Use", "Example"],
            rows: [["Timetables", "My plane leaves at six."]],
          },
        ],
      },
      {
        id: "d1-u7-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 7 · Practice",
        blocks: [],
        workbookLetters: "ABCDEF",
      },
    ],
  },
  {
    key: 8,
    kind: "Grammar",
    name: "Prepositions of time and place",
    chapters: [
      {
        id: "d1-u8-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 8 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Choose in / on / at for time, and in / on / at / to for place and movement.",
          },
          {
            type: "goals",
            items: [
              "Use at for clock times and points; on for days/dates; in for longer periods.",
              "Contrast in (inside), on (surface), at (point) for place.",
              "Use to for direction; arrive in a city / at a building.",
            ],
          },
        ],
      },
      {
        id: "d1-u8-time",
        label: "Time",
        minutes: 7,
        title: "Prepositions of time",
        blocks: [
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
              {
                id: "u8a1",
                prompt: "The meeting starts ___ 9.30.",
                options: ["in", "on", "at"],
                answer: "at",
              },
              {
                id: "u8a2",
                prompt: "We always travel ___ August.",
                options: ["in", "on", "at"],
                answer: "in",
              },
              {
                id: "u8a3",
                prompt: "See you ___ Friday evening.",
                options: ["in", "on", "at"],
                answer: "on",
              },
              {
                id: "u8a4",
                prompt: "I'll call you ___ next week.",
                options: ["in", "on", "— (no preposition)"],
                answer: "— (no preposition)",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u8-place",
        label: "Place",
        minutes: 7,
        title: "Prepositions of place",
        blocks: [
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
              {
                id: "u8b1",
                before: "There's a stain",
                after: "the carpet.",
                answer: "on",
              },
              {
                id: "u8b2",
                before: "She arrived",
                after: "the hotel just after midnight.",
                answer: "at",
              },
              {
                id: "u8b3",
                before: "They moved",
                after: "Canada last year.",
                answer: "to",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u8-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 8 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u8mx1",
                prompt: "The keys are ___ the table.",
                options: ["in", "on", "at"],
                answer: "on",
              },
              {
                id: "u8mx2",
                prompt: "He was born ___ 1999.",
                options: ["in", "on", "at"],
                answer: "in",
              },
              {
                id: "u8mx3",
                prompt: "Wait for me ___ the entrance.",
                options: ["in", "on", "at"],
                answer: "at",
              },
            ],
          },
          {
            type: "gap",
            title: "B · Complete the sentence",
            items: [
              {
                id: "u8mxg1",
                before: "Classes start",
                after: "Monday.",
                answer: "on",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 9,
    kind: "Vocabulary",
    name: "Coming and going",
    chapters: [
      {
        id: "d1-u9-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 9 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Travel vocabulary: journeys, transport, and what happens at stations and airports.",
          },
          {
            type: "goals",
            items: [
              "Name common transport and journey stages.",
              "Use depart / arrive / delay / cancel naturally.",
              "Talk about tickets, luggage, and destinations.",
            ],
          },
        ],
      },
      {
        id: "d1-u9-travel",
        label: "Travel words",
        minutes: 7,
        title: "Travel words",
        blocks: [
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
              {
                id: "u9a1",
                prompt: "Our flight was ___ by two hours because of fog.",
                options: ["cancelled", "delayed", "booked"],
                answer: "delayed",
              },
              {
                id: "u9a2",
                prompt: "Please have your ___ ready at the gate.",
                options: ["boarding pass", "platform", "fare"],
                answer: "boarding pass",
              },
              {
                id: "u9a3",
                prompt: "We ___ the last bus and had to walk home.",
                options: ["caught", "missed", "landed"],
                answer: "missed",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u9-collocations",
        label: "Collocations",
        minutes: 6,
        title: "Travel collocations",
        blocks: [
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
              {
                id: "u9b1",
                before: "We",
                after: "off early to avoid traffic. (set)",
                answer: "set",
              },
              {
                id: "u9b2",
                before: "She got",
                after: "the wrong train by mistake.",
                answer: "on",
              },
              {
                id: "u9b3",
                before: "How much is the train",
                after: "to Leeds?",
                answer: "fare",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u9-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 9 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u9mx1",
                prompt: "The plane will ___ in twenty minutes.",
                options: ["take off", "check in", "set off"],
                answer: "take off",
              },
              {
                id: "u9mx2",
                prompt: "Is this seat free? I can't find my ___ in the carriage.",
                options: ["gate", "destination", "reservation"],
                answer: "reservation",
              },
              {
                id: "u9mx3",
                prompt: "Their final ___ is Lisbon.",
                options: ["departure", "destination", "timetable"],
                answer: "destination",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R3",
    kind: "Review",
    name: "Units 7–9",
    chapters: [
      {
        id: "d1-r3-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 3 · Units 7–9",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 7–9. Work the drills, then mark chapters as read.",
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
        id: "d1-r3-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 3 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r3a1",
                prompt: "I ___ you as soon as I land.",
                options: ["am calling", "will call", "call"],
                answer: "will call",
              },
              {
                id: "r3a2",
                prompt: "The flight was ___ by fog.",
                options: ["delayed", "departed", "boarded"],
                answer: "delayed",
              },
              {
                id: "r3a3",
                prompt: "See you ___ Monday morning.",
                options: ["in", "on", "at"],
                answer: "on",
              },
              {
                id: "r3a4",
                prompt: "We ___ off at dawn.",
                options: ["took", "set", "got"],
                answer: "set",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 10,
    kind: "Grammar",
    name: "The passive 1",
    chapters: [
      {
        id: "d1-u10-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 10 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Form present simple, past simple and will passives with be + past participle.",
          },
          {
            type: "goals",
            items: [
              "Build be + past participle in present simple, past simple and will.",
              "Use the passive when the agent is unknown or unimportant.",
              "Rewrite active sentences as passive.",
            ],
          },
        ],
      },
      {
        id: "d1-u10-form",
        label: "The passive",
        minutes: 12,
        title: "Unit 10 · The passive 1",
        blocks: [
          {
            type: "p",
            text: "Passive = be in the right form + past participle. Statement: Everyone is invited! Negative: Some people aren’t (are not) invited. Question: Is everyone invited?",
          },
          {
            type: "table",
            caption: "Form",
            headers: ["Tense", "Active", "Passive"],
            rows: [
              ["Present simple", "They always invite Grandma.", "Grandma is always invited."],
              ["Past simple", "They invited Uncle Adrian.", "Uncle Adrian was invited."],
              [
                "will",
                "They will / won’t invite the neighbours.",
                "The neighbours will / won’t be invited.",
              ],
            ],
          },
          {
            type: "table",
            caption: "Use",
            headers: ["Use", "Example"],
            rows: [
              ["When we don’t know who does something", "My sister’s bike was stolen yesterday."],
              ["When we don’t want or need to say who does something", "Was Simon invited?"],
            ],
          },
        ],
      },
      {
        id: "d1-u10-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 10 · Practice",
        blocks: [],
        workbookLetters: "ABCDEF",
      },
    ],
  },
];
