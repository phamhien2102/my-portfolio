import type { UnitSpec } from "./types";

/**
 * Original Destination B1 lessons for Units 7–42 and Reviews R1–R14.
 * Teaching notes only — not a reproduction of Macmillan exercises.
 */
export const UNITS_REST: readonly UnitSpec[] = [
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
            text: "Talk about the future with will, going to, the present continuous, and softer options like might.",
          },
          {
            type: "goals",
            items: [
              "Choose will vs going to for decisions, predictions, and plans.",
              "Use present continuous for fixed personal arrangements.",
              "Soften predictions with might / may.",
            ],
          },
        ],
      },
      {
        id: "d1-u7-will-going",
        label: "will / going to",
        minutes: 8,
        title: "will and going to",
        blocks: [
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
              {
                id: "u7a1",
                prompt: "The phone's ringing. — Okay, I ___ it.",
                options: ["am answering", "will answer", "am going to answer"],
                answer: "will answer",
              },
              {
                id: "u7a2",
                prompt: "We bought tickets yesterday. We ___ the match on Saturday.",
                options: ["will watch", "are watching", "might watch"],
                answer: "are watching",
              },
              {
                id: "u7a3",
                prompt: "She's packed a huge suitcase. She ___ for a long time.",
                options: ["will travel", "is going to travel", "travels"],
                answer: "is going to travel",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u7-arrangements",
        label: "Arrangements",
        minutes: 6,
        title: "Arrangements and uncertainty",
        blocks: [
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
              {
                id: "u7b1",
                before: "I",
                after: "Tom for lunch tomorrow — we booked a table. (meet)",
                answer: "am meeting",
                also: ["'m meeting"],
              },
              {
                id: "u7b2",
                before: "Take a coat. It",
                after: "cold later. (be / going to)",
                answer: "is going to be",
                also: ["'s going to be"],
              },
              {
                id: "u7b3",
                before: "I'm not sure. We",
                after: "take a taxi. (might)",
                answer: "might",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u7-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 7 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u7mx1",
                prompt: "Don't worry — I ___ you a message when I arrive.",
                options: ["send", "will send", "am sending"],
                answer: "will send",
              },
              {
                id: "u7mx2",
                prompt: "What ___ this evening? Anything planned?",
                options: ["will you do", "are you doing", "do you do"],
                answer: "are you doing",
              },
              {
                id: "u7mx3",
                prompt: "They haven't decided. They ___ move house next year.",
                options: ["will", "are going to", "might"],
                answer: "might",
              },
            ],
          },
          {
            type: "gap",
            title: "B · Complete the sentence",
            items: [
              {
                id: "u7mxg1",
                before: "Look out! That shelf",
                after: "fall. (going to)",
                answer: "is going to",
                also: ["'s going to"],
              },
            ],
          },
        ],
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
            text: "Form present and past simple passives when the action or result matters more than the agent.",
          },
          {
            type: "goals",
            items: [
              "Build be + past participle in present and past simple.",
              "Decide when the agent with by is useful.",
              "Rewrite active sentences as passive.",
            ],
          },
        ],
      },
      {
        id: "d1-u10-form",
        label: "Form",
        minutes: 8,
        title: "Passive form (simple)",
        blocks: [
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
              {
                id: "u10a1",
                prompt: "This bread ___ fresh every morning.",
                options: ["makes", "is made", "was make"],
                answer: "is made",
              },
              {
                id: "u10a2",
                prompt: "The windows ___ last week.",
                options: ["cleaned", "were cleaned", "are cleaned"],
                answer: "were cleaned",
              },
              {
                id: "u10a3",
                prompt: "English ___ in many countries.",
                options: ["speaks", "is spoken", "was spoken"],
                answer: "is spoken",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u10-use",
        label: "Use",
        minutes: 6,
        title: "When to use the passive",
        blocks: [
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
              {
                id: "u10b1",
                before: "The museum",
                after: "in 1890. (build / past)",
                answer: "was built",
              },
              {
                id: "u10b2",
                before: "Tickets",
                after: "online only. (sell / present)",
                answer: "are sold",
              },
              {
                id: "u10b3",
                before: "The email",
                after: "yesterday. (send / past)",
                answer: "was sent",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u10-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 10 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u10mx1",
                prompt: "These cars ___ in Japan.",
                options: ["manufacture", "are manufactured", "manufactured"],
                answer: "are manufactured",
              },
              {
                id: "u10mx2",
                prompt: "The thief ___ by the police.",
                options: ["caught", "was caught", "is catch"],
                answer: "was caught",
              },
              {
                id: "u10mx3",
                prompt: "A new bridge ___ next to the station last year.",
                options: ["is built", "was built", "built"],
                answer: "was built",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 11,
    kind: "Grammar",
    name: "The passive 2",
    chapters: [
      {
        id: "d1-u11-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 11 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Extend the passive to continuous, perfect, and modal forms.",
          },
          {
            type: "goals",
            items: [
              "Form present/past continuous and present perfect passives.",
              "Use modal + be + past participle.",
              "Keep word order clear with longer agents.",
            ],
          },
        ],
      },
      {
        id: "d1-u11-forms",
        label: "More forms",
        minutes: 8,
        title: "More passive forms",
        blocks: [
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
              {
                id: "u11a1",
                prompt: "A new hospital ___ in our town right now.",
                options: ["is built", "is being built", "has been built"],
                answer: "is being built",
              },
              {
                id: "u11a2",
                prompt: "The documents ___ yet.",
                options: ["haven't been signed", "aren't being signed", "weren't signing"],
                answer: "haven't been signed",
              },
              {
                id: "u11a3",
                prompt: "Applications ___ by Friday.",
                options: ["must send", "must be sent", "must been sent"],
                answer: "must be sent",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u11-practice",
        label: "Practice",
        minutes: 6,
        title: "Rewrite focus",
        blocks: [
          {
            type: "p",
            text: "Keep the same tense meaning when you switch voice. Only the focus changes.",
          },
          {
            type: "gap",
            title: "A · Complete the passive",
            items: [
              {
                id: "u11b1",
                before: "The song",
                after: "by millions of fans. (download / present perfect)",
                answer: "has been downloaded",
              },
              {
                id: "u11b2",
                before: "Dinner",
                after: "when we arrived. (serve / past continuous)",
                answer: "was being served",
              },
              {
                id: "u11b3",
                before: "This button",
                after: "be pressed in an emergency. (should)",
                answer: "should",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u11-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 11 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u11mx1",
                prompt: "The match ___ because of rain.",
                options: ["has cancelled", "has been cancelled", "is cancelling"],
                answer: "has been cancelled",
              },
              {
                id: "u11mx2",
                prompt: "Your parcel ___ tomorrow.",
                options: ["will deliver", "will be delivered", "is delivering"],
                answer: "will be delivered",
              },
              {
                id: "u11mx3",
                prompt: "Sorry for the noise — the flat upstairs ___.",
                options: ["is redecorating", "is being redecorated", "has redecorated"],
                answer: "is being redecorated",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 12,
    kind: "Vocabulary",
    name: "Friends and relations",
    chapters: [
      {
        id: "d1-u12-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 12 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Words for family, friendship, and how people get along.",
          },
          {
            type: "goals",
            items: [
              "Name family relations accurately.",
              "Describe friendship and personality with common collocations.",
              "Talk about arguments and making up.",
            ],
          },
        ],
      },
      {
        id: "d1-u12-family",
        label: "Family",
        minutes: 6,
        title: "Family and relations",
        blocks: [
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
              {
                id: "u12a1",
                prompt: "My mother's sister is my ___.",
                options: ["niece", "aunt", "cousin"],
                answer: "aunt",
              },
              {
                id: "u12a2",
                prompt: "After the argument they refused to ___.",
                options: ["fall out", "make up", "get on"],
                answer: "make up",
              },
              {
                id: "u12a3",
                prompt: "She has no brothers or sisters — she's an ___.",
                options: ["only child", "twin", "in-law"],
                answer: "only child",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u12-friends",
        label: "Friends",
        minutes: 6,
        title: "Friendship language",
        blocks: [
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
              {
                id: "u12b1",
                before: "We still keep in",
                after: "even though we live in different cities.",
                answer: "touch",
              },
              {
                id: "u12b2",
                before: "I don't know her well — she's just an",
                after: ".",
                answer: "acquaintance",
              },
              {
                id: "u12b3",
                before: "Do you get",
                after: "with your neighbours?",
                answer: "on",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u12-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 12 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u12mx1",
                prompt: "His brother's daughter is his ___.",
                options: ["niece", "nephew", "aunt"],
                answer: "niece",
              },
              {
                id: "u12mx2",
                prompt: "They ___ after a silly argument about money.",
                options: ["made up", "fell out", "kept in touch"],
                answer: "fell out",
              },
              {
                id: "u12mx3",
                prompt: "A good friend should be ___.",
                options: ["jealous", "loyal", "distant"],
                answer: "loyal",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 13,
    kind: "Grammar",
    name: "Countable and uncountable nouns",
    chapters: [
      {
        id: "d1-u13-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 13 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Decide which nouns take a/an/many/few and which take much/little or no plural.",
          },
          {
            type: "goals",
            items: [
              "Mark common uncountables (advice, information, furniture…).",
              "Use many/few with countables; much/little with uncountables.",
              "Use unit words: a piece of, a bit of, a bottle of.",
            ],
          },
        ],
      },
      {
        id: "d1-u13-types",
        label: "Types",
        minutes: 7,
        title: "Countable vs uncountable",
        blocks: [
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
              {
                id: "u13a1",
                prompt: "Can you give me ___ advice?",
                options: ["an", "some", "many"],
                answer: "some",
              },
              {
                id: "u13a2",
                prompt: "There aren't ___ chairs in the room.",
                options: ["much", "many", "little"],
                answer: "many",
              },
              {
                id: "u13a3",
                prompt: "How ___ luggage do you have?",
                options: ["many", "much", "few"],
                answer: "much",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u13-quantifiers",
        label: "Quantifiers",
        minutes: 7,
        title: "Quantifiers and units",
        blocks: [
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
              {
                id: "u13b1",
                before: "I need a",
                after: "of information about visas.",
                answer: "piece",
              },
              {
                id: "u13b2",
                before: "There's very",
                after: "milk left. (little)",
                answer: "little",
              },
              {
                id: "u13b3",
                before: "Only a",
                after: "students stayed after class. (few)",
                answer: "few",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u13-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 13 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u13mx1",
                prompt: "The news ___ surprising.",
                options: ["are", "is", "were"],
                answer: "is",
              },
              {
                id: "u13mx2",
                prompt: "We bought some new ___.",
                options: ["furnitures", "furniture", "furniture's"],
                answer: "furniture",
              },
              {
                id: "u13mx3",
                prompt: "There is ___ traffic today.",
                options: ["many", "a few", "little"],
                answer: "little",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 14,
    kind: "Grammar",
    name: "Articles",
    chapters: [
      {
        id: "d1-u14-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 14 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Choose a/an, the, or no article for general and specific meanings.",
          },
          {
            type: "goals",
            items: [
              "Use a/an for first mention and jobs.",
              "Use the for known/unique referents.",
              "Drop the article for general plurals and many place names.",
            ],
          },
        ],
      },
      {
        id: "d1-u14-a-the",
        label: "a / the",
        minutes: 8,
        title: "a/an and the",
        blocks: [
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
              {
                id: "u14a1",
                prompt: "He wants to be ___ architect.",
                options: ["a", "an", "the"],
                answer: "an",
              },
              {
                id: "u14a2",
                prompt: "Please close ___ door — it's noisy.",
                options: ["a", "an", "the"],
                answer: "the",
              },
              {
                id: "u14a3",
                prompt: "We stayed at ___ hotel near the station.",
                options: ["a", "an", "the"],
                answer: "a",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u14-zero",
        label: "Zero article",
        minutes: 6,
        title: "No article",
        blocks: [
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
            title: "A · Add a/an/the or write 0 for none",
            items: [
              {
                id: "u14b1",
                before: "Write 0 if none:",
                after: "Mount Everest is high.",
                answer: "0",
              },
              {
                id: "u14b2",
                before: "Write 0 if none: She goes to",
                after: "school by bus.",
                answer: "0",
              },
              {
                id: "u14b3",
                before: "",
                after: "Pacific Ocean is huge.",
                answer: "The",
                also: ["the"],
              },
            ],
          },
        ],
      },
      {
        id: "d1-u14-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 14 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u14mx1",
                prompt: "___ life can be hard sometimes.",
                options: ["A", "The", "— (no article)"],
                answer: "— (no article)",
              },
              {
                id: "u14mx2",
                prompt: "Could you pass me ___ salt?",
                options: ["a", "an", "the"],
                answer: "the",
              },
              {
                id: "u14mx3",
                prompt: "I need ___ hour to finish this.",
                options: ["a", "an", "the"],
                answer: "an",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 15,
    kind: "Vocabulary",
    name: "Buying and selling",
    chapters: [
      {
        id: "d1-u15-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 15 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Shopping language: prices, products, and customer service.",
          },
          {
            type: "goals",
            items: [
              "Use shop / store vocabulary and payment words.",
              "Describe bargains, discounts, and refunds.",
              "Handle basic customer requests politely.",
            ],
          },
        ],
      },
      {
        id: "d1-u15-shop",
        label: "Shopping words",
        minutes: 6,
        title: "Shopping words",
        blocks: [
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
              {
                id: "u15a1",
                prompt: "Keep the ___ in case you need a refund.",
                options: ["receipt", "discount", "bargain"],
                answer: "receipt",
              },
              {
                id: "u15a2",
                prompt: "These shoes are half price — a real ___.",
                options: ["charge", "bargain", "cashier"],
                answer: "bargain",
              },
              {
                id: "u15a3",
                prompt: "I'm afraid that size is ___.",
                options: ["in stock", "out of stock", "on sale"],
                answer: "out of stock",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u15-verbs",
        label: "Money verbs",
        minutes: 6,
        title: "Money verbs",
        blocks: [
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
              {
                id: "u15b1",
                before: "How much did you",
                after: "on those tickets?",
                answer: "spend",
              },
              {
                id: "u15b2",
                before: "Can you",
                after: "me £10 until tomorrow?",
                answer: "lend",
              },
              {
                id: "u15b3",
                before: "They gave me the wrong",
                after: "— I paid with a £20 note.",
                answer: "change",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u15-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 15 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u15mx1",
                prompt: "There's a 20% ___ on all winter coats.",
                options: ["receipt", "discount", "refund"],
                answer: "discount",
              },
              {
                id: "u15mx2",
                prompt: "I'd like to ___ this jumper for a larger size.",
                options: ["afford", "exchange", "charge"],
                answer: "exchange",
              },
              {
                id: "u15mx3",
                prompt: "Online orders are ___ within three days.",
                options: ["delivered", "spent", "owed"],
                answer: "delivered",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 16,
    kind: "Grammar",
    name: "Pronouns and possessive determiners",
    chapters: [
      {
        id: "d1-u16-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 16 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Subject/object pronouns, possessives, and reflexive forms.",
          },
          {
            type: "goals",
            items: [
              "Contrast my/mine, your/yours, etc.",
              "Use reflexive pronouns for same-subject actions.",
              "Avoid double subjects (My sister she…).",
            ],
          },
        ],
      },
      {
        id: "d1-u16-forms",
        label: "Forms",
        minutes: 7,
        title: "Pronoun forms",
        blocks: [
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
              {
                id: "u16a1",
                prompt: "This bag is ___, not mine.",
                options: ["her", "hers", "herself"],
                answer: "hers",
              },
              {
                id: "u16a2",
                prompt: "They built the shed ___.",
                options: ["them", "their", "themselves"],
                answer: "themselves",
              },
              {
                id: "u16a3",
                prompt: "Could you help ___ with this box?",
                options: ["I", "me", "my"],
                answer: "me",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u16-use",
        label: "Use notes",
        minutes: 6,
        title: "Use notes",
        blocks: [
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
              {
                id: "u16b1",
                before: "The cat hurt",
                after: "when it jumped. (itself)",
                answer: "itself",
              },
              {
                id: "u16b2",
                before: "Is this umbrella",
                after: "? (yours)",
                answer: "yours",
              },
              {
                id: "u16b3",
                before: "We looked at",
                after: "other and laughed.",
                answer: "each",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u16-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 16 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u16mx1",
                prompt: "___ coat is on the chair — the blue one.",
                options: ["Hers", "Her", "Herself"],
                answer: "Her",
              },
              {
                id: "u16mx2",
                prompt: "Nobody helped us, so we did it ___.",
                options: ["ourself", "ourselves", "us"],
                answer: "ourselves",
              },
              {
                id: "u16mx3",
                prompt: "Give the keys to Sarah and ___.",
                options: ["I", "me", "mine"],
                answer: "me",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 17,
    kind: "Grammar",
    name: "Relative clauses",
    chapters: [
      {
        id: "d1-u17-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 17 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Add information with who, which, that, where, and whose.",
          },
          {
            type: "goals",
            items: [
              "Use who for people, which for things, that for both in defining clauses.",
              "Use where for places and whose for possession.",
              "Know when the relative pronoun can be omitted.",
            ],
          },
        ],
      },
      {
        id: "d1-u17-defining",
        label: "Defining clauses",
        minutes: 8,
        title: "Defining relative clauses",
        blocks: [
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
              {
                id: "u17a1",
                prompt: "That's the teacher ___ helped me.",
                options: ["which", "who", "where"],
                answer: "who",
              },
              {
                id: "u17a2",
                prompt: "Is this the shop ___ you found the lamp?",
                options: ["who", "whose", "where"],
                answer: "where",
              },
              {
                id: "u17a3",
                prompt: "She's the artist ___ paintings sold out.",
                options: ["who", "whose", "which"],
                answer: "whose",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u17-extra",
        label: "Extra notes",
        minutes: 5,
        title: "Extra notes",
        blocks: [
          {
            type: "callout",
            text: "Defining clauses identify which person/thing. Commas usually mean extra (non-defining) information — keep who/which there, not that.",
          },
          {
            type: "gap",
            title: "A · Complete",
            items: [
              {
                id: "u17b1",
                before: "I still have the email",
                after: "you sent last week. (that/which/ø)",
                answer: "that",
                also: ["which"],
              },
              {
                id: "u17b2",
                before: "People",
                after: "live nearby complain about the noise. (who)",
                answer: "who",
                also: ["that"],
              },
              {
                id: "u17b3",
                before: "This is the town",
                after: "I grew up.",
                answer: "where",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u17-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 17 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u17mx1",
                prompt: "The film ___ we watched was too long.",
                options: ["who", "which", "where"],
                answer: "which",
              },
              {
                id: "u17mx2",
                prompt: "Do you know anyone ___ can fix laptops?",
                options: ["which", "whose", "who"],
                answer: "who",
              },
              {
                id: "u17mx3",
                prompt: "That's the park ___ hosts the summer fair.",
                options: ["who", "which", "where"],
                answer: "which",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 18,
    kind: "Vocabulary",
    name: "Inventions and discoveries",
    chapters: [
      {
        id: "d1-u18-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 18 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Science and innovation words: invent, discover, research, and devices.",
          },
          {
            type: "goals",
            items: [
              "Contrast invent vs discover.",
              "Describe experiments and technology simply.",
              "Use research / evidence / breakthrough vocabulary.",
            ],
          },
        ],
      },
      {
        id: "d1-u18-words",
        label: "Key words",
        minutes: 6,
        title: "Key words",
        blocks: [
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
              {
                id: "u18a1",
                prompt: "Marie Curie ___ radium.",
                options: ["invented", "discovered", "designed"],
                answer: "discovered",
              },
              {
                id: "u18a2",
                prompt: "Who ___ the telephone?",
                options: ["discovered", "invented", "explored"],
                answer: "invented",
              },
              {
                id: "u18a3",
                prompt: "The team published a major scientific ___.",
                options: ["gadget", "breakthrough", "patent"],
                answer: "breakthrough",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u18-collocations",
        label: "Collocations",
        minutes: 6,
        title: "Collocations",
        blocks: [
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
              {
                id: "u18b1",
                before: "They are carrying",
                after: "research into clean energy.",
                answer: "out",
              },
              {
                id: "u18b2",
                before: "This lamp is powered",
                after: "solar energy.",
                answer: "by",
              },
              {
                id: "u18b3",
                before: "She designed a small",
                after: "that translates speech.",
                answer: "device",
                also: ["gadget"],
              },
            ],
          },
        ],
      },
      {
        id: "d1-u18-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 18 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u18mx1",
                prompt: "Lab work often happens in a ___.",
                options: ["patent", "laboratory", "hardware"],
                answer: "laboratory",
              },
              {
                id: "u18mx2",
                prompt: "We need more ___ before we accept the theory.",
                options: ["evidence", "software", "inventors"],
                answer: "evidence",
              },
              {
                id: "u18mx3",
                prompt: "He applied for a ___ to protect his idea.",
                options: ["breakthrough", "patent", "discovery"],
                answer: "patent",
              },
            ],
          },
        ],
      },
    ],
  },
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
    key: "R4",
    kind: "Review",
    name: "Units 10–12",
    chapters: [
      {
        id: "d1-r4-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 4 · Units 10–12",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 10–12. Work the drills, then mark chapters as read.",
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
        id: "d1-r4-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 4 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r4a1",
                prompt: "These phones ___ in Korea.",
                options: ["make", "are made", "made"],
                answer: "are made",
              },
              {
                id: "r4a2",
                prompt: "The road ___ at the moment.",
                options: ["is repaired", "is being repaired", "has repaired"],
                answer: "is being repaired",
              },
              {
                id: "r4a3",
                prompt: "After the quarrel they finally ___.",
                options: ["fell out", "made up", "kept touch"],
                answer: "made up",
              },
              {
                id: "r4a4",
                prompt: "My uncle's son is my ___.",
                options: ["nephew", "niece", "cousin"],
                answer: "cousin",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R5",
    kind: "Review",
    name: "Units 13–15",
    chapters: [
      {
        id: "d1-r5-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 5 · Units 13–15",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 13–15. Work the drills, then mark chapters as read.",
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
        id: "d1-r5-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 5 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r5a1",
                prompt: "Can I have ___ information?",
                options: ["an", "some", "many"],
                answer: "some",
              },
              {
                id: "r5a2",
                prompt: "She is ___ engineer.",
                options: ["a", "an", "the"],
                answer: "an",
              },
              {
                id: "r5a3",
                prompt: "Keep your ___ for the refund.",
                options: ["bargain", "receipt", "discount"],
                answer: "receipt",
              },
              {
                id: "r5a4",
                prompt: "How much did you ___ on the laptop?",
                options: ["cost", "spend", "charge"],
                answer: "spend",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R6",
    kind: "Review",
    name: "Units 16–18",
    chapters: [
      {
        id: "d1-r6-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 6 · Units 16–18",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 16–18. Work the drills, then mark chapters as read.",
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
        id: "d1-r6-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 6 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r6a1",
                prompt: "This seat is ___.",
                options: ["my", "mine", "myself"],
                answer: "mine",
              },
              {
                id: "r6a2",
                prompt: "That's the writer ___ book won the prize.",
                options: ["who", "whose", "which"],
                answer: "whose",
              },
              {
                id: "r6a3",
                prompt: "Who ___ the World Wide Web?",
                options: ["discovered", "invented", "explored"],
                answer: "invented",
              },
              {
                id: "r6a4",
                prompt: "They carried ___ an experiment.",
                options: ["out", "on", "off"],
                answer: "out",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 19,
    kind: "Grammar",
    name: "Modals 1: ability, permission, advice",
    chapters: [
      {
        id: "d1-u19-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 19 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Use can/could/may/might/should for ability, permission, and advice.",
          },
          {
            type: "goals",
            items: [
              "Talk about ability with can / could / be able to.",
              "Ask for and give permission politely.",
              "Give advice with should / ought to / had better.",
            ],
          },
        ],
      },
      {
        id: "d1-u19-ability",
        label: "Ability & permission",
        minutes: 7,
        title: "Ability and permission",
        blocks: [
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
              {
                id: "u19a1",
                prompt: "When I was five I ___ swim very well.",
                options: ["can", "could", "should"],
                answer: "could",
              },
              {
                id: "u19a2",
                prompt: "___ I open the window?",
                options: ["Should", "May", "Must"],
                answer: "May",
              },
              {
                id: "u19a3",
                prompt: "After the course you'll ___ speak more confidently.",
                options: ["can", "be able to", "could"],
                answer: "be able to",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u19-advice",
        label: "Advice",
        minutes: 6,
        title: "Advice",
        blocks: [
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
              {
                id: "u19b1",
                before: "You",
                after: "see a doctor about that cough. (should)",
                answer: "should",
              },
              {
                id: "u19b2",
                before: "We'd",
                after: "leave now or we'll miss the train. (better)",
                answer: "better",
              },
              {
                id: "u19b3",
                before: "You ought",
                after: "apologise. (to)",
                answer: "to",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u19-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 19 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u19mx1",
                prompt: "I'm sorry, you ___ park here.",
                options: ["can", "should", "can't"],
                answer: "can't",
              },
              {
                id: "u19mx2",
                prompt: "You ___ take an umbrella — it looks grey.",
                options: ["should", "could past", "able"],
                answer: "should",
              },
              {
                id: "u19mx3",
                prompt: "___ you help me with this suitcase?",
                options: ["Should", "Could", "Must"],
                answer: "Could",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 20,
    kind: "Grammar",
    name: "Modals 2: obligation, probability",
    chapters: [
      {
        id: "d1-u20-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 20 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Express obligation and how sure you are with must, have to, may, might, could.",
          },
          {
            type: "goals",
            items: [
              "Contrast must / have to / need to and mustn't / don't have to.",
              "Use must / might / could / can't for deduction.",
              "Choose strength of probability carefully.",
            ],
          },
        ],
      },
      {
        id: "d1-u20-obligation",
        label: "Obligation",
        minutes: 7,
        title: "Obligation",
        blocks: [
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
              {
                id: "u20a1",
                prompt: "You ___ bring a passport — they won't let you board.",
                options: ["mustn't", "must", "don't have to"],
                answer: "must",
              },
              {
                id: "u20a2",
                prompt: "You ___ wear a tie; it's optional.",
                options: ["mustn't", "must", "don't have to"],
                answer: "don't have to",
              },
              {
                id: "u20a3",
                prompt: "You ___ smoke in the hospital.",
                options: ["don't have to", "mustn't", "must"],
                answer: "mustn't",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u20-probability",
        label: "Probability",
        minutes: 7,
        title: "Probability / deduction",
        blocks: [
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
              {
                id: "u20b1",
                before: "He",
                after: "be at home — all the lights are off. (can't)",
                answer: "can't",
              },
              {
                id: "u20b2",
                before: "I'm not sure. She",
                after: "be stuck in traffic. (might)",
                answer: "might",
              },
              {
                id: "u20b3",
                before: "You've been travelling all day. You",
                after: "be exhausted. (must)",
                answer: "must",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u20-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 20 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u20mx1",
                prompt: "Staff ___ wear an ID badge at all times.",
                options: ["have to", "mustn't", "might"],
                answer: "have to",
              },
              {
                id: "u20mx2",
                prompt: "That ___ be true — I saw her myself.",
                options: ["must", "can't", "may"],
                answer: "can't",
              },
              {
                id: "u20mx3",
                prompt: "We ___ rush; the show starts in two hours.",
                options: ["must", "don't have to", "mustn't"],
                answer: "don't have to",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 21,
    kind: "Vocabulary",
    name: "Sending and receiving",
    chapters: [
      {
        id: "d1-u21-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 21 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Post, parcels, and digital messages.",
          },
          {
            type: "goals",
            items: [
              "Name postal and delivery vocabulary.",
              "Talk about emails, attachments, and replies.",
              "Use send / receive / forward / deliver accurately.",
            ],
          },
        ],
      },
      {
        id: "d1-u21-post",
        label: "Post & delivery",
        minutes: 6,
        title: "Post and delivery",
        blocks: [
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
              {
                id: "u21a1",
                prompt: "Please find the report in the ___.",
                options: ["stamp", "attachment", "parcel"],
                answer: "attachment",
              },
              {
                id: "u21a2",
                prompt: "The courier couldn't ___ the package yesterday.",
                options: ["forward", "deliver", "reply"],
                answer: "deliver",
              },
              {
                id: "u21a3",
                prompt: "Don't forget to write the ___ on the envelope.",
                options: ["inbox", "postcode", "subject line"],
                answer: "postcode",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u21-verbs",
        label: "Communication verbs",
        minutes: 6,
        title: "Communication verbs",
        blocks: [
          {
            type: "gap",
            title: "A · Complete",
            items: [
              {
                id: "u21b1",
                before: "I'll",
                after: "you the link by email. (send)",
                answer: "send",
              },
              {
                id: "u21b2",
                before: "Can you",
                after: "this message to the whole team? (forward)",
                answer: "forward",
              },
              {
                id: "u21b3",
                before: "She didn't",
                after: "to my email. (reply)",
                answer: "reply",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u21-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 21 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u21mx1",
                prompt: "My ___ is full of unread messages.",
                options: ["stamp", "inbox", "courier"],
                answer: "inbox",
              },
              {
                id: "u21mx2",
                prompt: "Use the ___ to follow your parcel.",
                options: ["tracking number", "envelope", "spam"],
                answer: "tracking number",
              },
              {
                id: "u21mx3",
                prompt: "I'll ___ you when I finish the meeting.",
                options: ["hang up", "call back", "deliver"],
                answer: "call back",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 22,
    kind: "Grammar",
    name: "Modals 3: the modal perfect",
    chapters: [
      {
        id: "d1-u22-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 22 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Speculate about the past with must have, might have, can't have, should have.",
          },
          {
            type: "goals",
            items: [
              "Form modal + have + past participle.",
              "Contrast deduction (must/can't have) with regret (should have).",
              "Talk about missed possibilities with could have.",
            ],
          },
        ],
      },
      {
        id: "d1-u22-form",
        label: "Form & meaning",
        minutes: 8,
        title: "Modal perfect",
        blocks: [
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
              {
                id: "u22a1",
                prompt: "The lights are off. They ___ out.",
                options: ["must have gone", "should have gone", "must go"],
                answer: "must have gone",
              },
              {
                id: "u22a2",
                prompt: "You ___ me — I waited for an hour.",
                options: ["might have told", "should have told", "must have told"],
                answer: "should have told",
              },
              {
                id: "u22a3",
                prompt: "He ___ the train; he was still at home at 8.",
                options: ["must have missed", "can't have missed", "should have missed"],
                answer: "can't have missed",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u22-practice",
        label: "Practice",
        minutes: 6,
        title: "Practice",
        blocks: [
          {
            type: "gap",
            title: "A · Complete with a modal perfect idea",
            items: [
              {
                id: "u22b1",
                before: "I",
                after: "have locked the door, but I'm not sure. (might)",
                answer: "might",
              },
              {
                id: "u22b2",
                before: "She",
                after: "have seen the message — check her phone. (can't)",
                answer: "can't",
              },
              {
                id: "u22b3",
                before: "We",
                after: "have taken a taxi. Walking was a mistake. (should)",
                answer: "should",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u22-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 22 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u22mx1",
                prompt: "Someone ___ my umbrella — it was here a minute ago.",
                options: ["must take", "must have taken", "should have taken"],
                answer: "must have taken",
              },
              {
                id: "u22mx2",
                prompt: "You ___ harder for the test.",
                options: ["could have studying", "should have studied", "must have study"],
                answer: "should have studied",
              },
              {
                id: "u22mx3",
                prompt: "They ___ the news already.",
                options: ["might have heard", "might heard", "should hearing"],
                answer: "might have heard",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 23,
    kind: "Grammar",
    name: "Questions, tags, indirect questions",
    chapters: [
      {
        id: "d1-u23-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 23 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Form yes/no and wh- questions, question tags, and polite indirect questions.",
          },
          {
            type: "goals",
            items: [
              "Keep auxiliary order in direct questions.",
              "Match tags to the main clause.",
              "Use if/whether and statement word order in indirect questions.",
            ],
          },
        ],
      },
      {
        id: "d1-u23-direct",
        label: "Direct questions & tags",
        minutes: 7,
        title: "Direct questions and tags",
        blocks: [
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
              {
                id: "u23a1",
                prompt: "You're free tonight, ___?",
                options: ["are you", "aren't you", "don't you"],
                answer: "aren't you",
              },
              {
                id: "u23a2",
                prompt: "___ does the museum open?",
                options: ["What time", "How long time", "Which"],
                answer: "What time",
              },
              {
                id: "u23a3",
                prompt: "She can't drive, ___?",
                options: ["can she", "can't she", "does she"],
                answer: "can she",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u23-indirect",
        label: "Indirect questions",
        minutes: 7,
        title: "Indirect questions",
        blocks: [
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
              {
                id: "u23b1",
                before: "Could you tell me where",
                after: "?",
                answer: "the library is",
              },
              {
                id: "u23b2",
                before: "I wonder if she",
                after: "the email. (got)",
                answer: "got",
              },
              {
                id: "u23b3",
                before: "Do you know what time the film",
                after: "?",
                answer: "starts",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u23-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 23 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u23mx1",
                prompt: "They haven't called, ___?",
                options: ["have they", "haven't they", "did they"],
                answer: "have they",
              },
              {
                id: "u23mx2",
                prompt: "Can you tell me ___?",
                options: ["where is the office", "where the office is", "where the office"],
                answer: "where the office is",
              },
              {
                id: "u23mx3",
                prompt: "___ anyone see what happened?",
                options: ["Do", "Does", "Did"],
                answer: "Did",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 24,
    kind: "Vocabulary",
    name: "People and daily life",
    chapters: [
      {
        id: "d1-u24-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 24 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Everyday routines, chores, and describing people.",
          },
          {
            type: "goals",
            items: [
              "Talk about daily habits and household chores.",
              "Describe appearance and character briefly.",
              "Use common lifestyle collocations.",
            ],
          },
        ],
      },
      {
        id: "d1-u24-routine",
        label: "Routines & chores",
        minutes: 6,
        title: "Routines and chores",
        blocks: [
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
              {
                id: "u24a1",
                prompt: "I usually ___ at 6.30 on weekdays.",
                options: ["get up", "wake the house", "raise"],
                answer: "get up",
              },
              {
                id: "u24a2",
                prompt: "Whose turn is it to ___ the rubbish?",
                options: ["take out", "take off", "take in"],
                answer: "take out",
              },
              {
                id: "u24a3",
                prompt: "There was a long ___ at the post office.",
                options: ["crowd", "queue", "appointment"],
                answer: "queue",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u24-describe",
        label: "Describing people",
        minutes: 6,
        title: "Describing people",
        blocks: [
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
              {
                id: "u24b1",
                before: "He takes",
                after: "his father — same smile.",
                answer: "after",
              },
              {
                id: "u24b2",
                before: "She's very",
                after: "— she always shares her notes. (generous)",
                answer: "generous",
              },
              {
                id: "u24b3",
                before: "I have a dentist's",
                after: "at 4 p.m.",
                answer: "appointment",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u24-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 24 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u24mx1",
                prompt: "My ___ next door plays loud music.",
                options: ["stranger", "neighbour", "queue"],
                answer: "neighbour",
              },
              {
                id: "u24mx2",
                prompt: "Could you ___ the washing-up tonight?",
                options: ["make", "do", "take"],
                answer: "do",
              },
              {
                id: "u24mx3",
                prompt: "He looks ___ — maybe he needs sleep.",
                options: ["cheerful", "exhausted", "generous"],
                answer: "exhausted",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 25,
    kind: "Grammar",
    name: "So / such, too / enough",
    chapters: [
      {
        id: "d1-u25-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 25 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Intensify with so/such and talk about excess or sufficiency with too/enough.",
          },
          {
            type: "goals",
            items: [
              "Use so + adjective/adverb; such + (adjective) noun.",
              "Use too + adjective (excessive); adjective + enough / enough + noun.",
              "Add to-infinitive results: too tired to drive.",
            ],
          },
        ],
      },
      {
        id: "d1-u25-so-such",
        label: "so / such",
        minutes: 7,
        title: "so and such",
        blocks: [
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
              {
                id: "u25a1",
                prompt: "It was ___ a boring lecture.",
                options: ["so", "such", "too"],
                answer: "such",
              },
              {
                id: "u25a2",
                prompt: "The bag was ___ heavy that I stopped.",
                options: ["so", "such", "enough"],
                answer: "so",
              },
              {
                id: "u25a3",
                prompt: "They made ___ noise!",
                options: ["so", "such", "too"],
                answer: "such",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u25-too-enough",
        label: "too / enough",
        minutes: 7,
        title: "too and enough",
        blocks: [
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
              {
                id: "u25b1",
                before: "This coffee is",
                after: "hot to drink. (too)",
                answer: "too",
              },
              {
                id: "u25b2",
                before: "She isn't tall",
                after: "to reach the shelf. (enough)",
                answer: "enough",
              },
              {
                id: "u25b3",
                before: "Have we got",
                after: "chairs for everyone? (enough)",
                answer: "enough",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u25-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 25 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u25mx1",
                prompt: "He's ___ lazy to tidy his room.",
                options: ["enough", "too", "such"],
                answer: "too",
              },
              {
                id: "u25mx2",
                prompt: "It was ___ great news that we celebrated.",
                options: ["so", "such", "too"],
                answer: "such",
              },
              {
                id: "u25mx3",
                prompt: "The water isn't warm ___.",
                options: ["too", "enough", "so"],
                answer: "enough",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 26,
    kind: "Grammar",
    name: "Comparatives and superlatives",
    chapters: [
      {
        id: "d1-u26-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 26 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Compare people and things with -er/-est, more/most, and useful patterns.",
          },
          {
            type: "goals",
            items: [
              "Form regular and common irregular comparisons.",
              "Use as … as and less / the least.",
              "Add much / a bit / far to modify comparisons.",
            ],
          },
        ],
      },
      {
        id: "d1-u26-form",
        label: "Forms",
        minutes: 8,
        title: "Comparative forms",
        blocks: [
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
              {
                id: "u26a1",
                prompt: "This route is ___ than the motorway.",
                options: ["short", "shorter", "the shortest"],
                answer: "shorter",
              },
              {
                id: "u26a2",
                prompt: "She's the ___ person in the team.",
                options: ["more reliable", "reliablest", "most reliable"],
                answer: "most reliable",
              },
              {
                id: "u26a3",
                prompt: "My phone isn't ___ yours.",
                options: ["as new as", "newer as", "newest than"],
                answer: "as new as",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u26-patterns",
        label: "Patterns",
        minutes: 6,
        title: "Patterns",
        blocks: [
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
              {
                id: "u26b1",
                before: "Today is much",
                after: "than yesterday. (warm)",
                answer: "warmer",
              },
              {
                id: "u26b2",
                before: "This is the",
                after: "option on the menu. (cheap / superlative)",
                answer: "cheapest",
              },
              {
                id: "u26b3",
                before: "He drives",
                after: "carefully than I do. (more)",
                answer: "more",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u26-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 26 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u26mx1",
                prompt: "That was the ___ film I've ever seen.",
                options: ["worse", "worst", "most bad"],
                answer: "worst",
              },
              {
                id: "u26mx2",
                prompt: "Could you speak a bit ___?",
                options: ["loud", "louder", "more loud"],
                answer: "louder",
              },
              {
                id: "u26mx3",
                prompt: "This bag is ___ expensive than that one.",
                options: ["less", "least", "little"],
                answer: "less",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 27,
    kind: "Vocabulary",
    name: "Working and earning",
    chapters: [
      {
        id: "d1-u27-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 27 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Jobs, workplaces, and money you earn.",
          },
          {
            type: "goals",
            items: [
              "Name job types and workplace words.",
              "Talk about salary, shifts, and responsibilities.",
              "Describe applying for work and leaving a job.",
            ],
          },
        ],
      },
      {
        id: "d1-u27-jobs",
        label: "Jobs",
        minutes: 6,
        title: "Jobs and workplaces",
        blocks: [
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
              {
                id: "u27a1",
                prompt: "She works ___ — mornings only.",
                options: ["overtime", "part-time", "freelance"],
                answer: "part-time",
              },
              {
                id: "u27a2",
                prompt: "He got a ___ after two strong years.",
                options: ["resignation", "promotion", "interview"],
                answer: "promotion",
              },
              {
                id: "u27a3",
                prompt: "Please send your ___ with the application.",
                options: ["bonus", "CV", "shift"],
                answer: "CV",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u27-collocations",
        label: "Collocations",
        minutes: 6,
        title: "Work collocations",
        blocks: [
          {
            type: "gap",
            title: "A · Complete",
            items: [
              {
                id: "u27b1",
                before: "I'd like to apply",
                after: "the marketing role.",
                answer: "for",
              },
              {
                id: "u27b2",
                before: "They offered me a higher",
                after: ".",
                answer: "salary",
                also: ["wage"],
              },
              {
                id: "u27b3",
                before: "She",
                after: "from the company last month. (resign)",
                answer: "resigned",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u27-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 27 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u27mx1",
                prompt: "My ___ expects everyone in by 9.",
                options: ["employee", "employer", "intern"],
                answer: "employer",
              },
              {
                id: "u27mx2",
                prompt: "Nurses often work night ___.",
                options: ["salaries", "shifts", "CVs"],
                answer: "shifts",
              },
              {
                id: "u27mx3",
                prompt: "He plans to ___ at 65.",
                options: ["resign", "retire", "apply"],
                answer: "retire",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 28,
    kind: "Grammar",
    name: "Conditionals 1 (zero, first, second)",
    chapters: [
      {
        id: "d1-u28-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 28 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Build zero, first, and second conditionals for facts, real futures, and unreal presents.",
          },
          {
            type: "goals",
            items: [
              "Zero: if + present, present (habits/facts).",
              "First: if + present, will (real future).",
              "Second: if + past, would (unreal now).",
            ],
          },
        ],
      },
      {
        id: "d1-u28-zero-first",
        label: "Zero & first",
        minutes: 7,
        title: "Zero and first conditionals",
        blocks: [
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
              {
                id: "u28a1",
                prompt: "If you press this button, the light ___.",
                options: ["will come", "comes", "would come"],
                answer: "comes",
              },
              {
                id: "u28a2",
                prompt: "If I see Anna, I ___ her the news.",
                options: ["tell", "will tell", "would tell"],
                answer: "will tell",
              },
              {
                id: "u28a3",
                prompt: "___ you book today, the price will rise.",
                options: ["If", "Unless", "When"],
                answer: "Unless",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u28-second",
        label: "Second",
        minutes: 7,
        title: "Second conditional",
        blocks: [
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
              {
                id: "u28b1",
                before: "If I",
                after: "more time, I would learn Italian. (have)",
                answer: "had",
              },
              {
                id: "u28b2",
                before: "If she were here, she",
                after: "know what to do. (would)",
                answer: "would",
              },
              {
                id: "u28b3",
                before: "What would you do if you",
                after: "the lottery? (win)",
                answer: "won",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u28-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 28 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u28mx1",
                prompt: "If he studied harder, he ___ better marks.",
                options: ["gets", "will get", "would get"],
                answer: "would get",
              },
              {
                id: "u28mx2",
                prompt: "If the shop is open, I ___ some milk.",
                options: ["buy", "will buy", "would buy"],
                answer: "will buy",
              },
              {
                id: "u28mx3",
                prompt: "Water ___ if you cool it to 0°C.",
                options: ["freezes", "will freeze", "would freeze"],
                answer: "freezes",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 29,
    kind: "Grammar",
    name: "Conditionals 2 (third)",
    chapters: [
      {
        id: "d1-u29-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 29 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Talk about unreal past situations with the third conditional and a light look at mixed forms.",
          },
          {
            type: "goals",
            items: [
              "Form if + past perfect, would have + past participle.",
              "Express past regrets and alternative histories.",
              "Recognise mixed conditionals briefly.",
            ],
          },
        ],
      },
      {
        id: "d1-u29-third",
        label: "Third conditional",
        minutes: 8,
        title: "Third conditional",
        blocks: [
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
              {
                id: "u29a1",
                prompt: "If you had called, I ___ you a lift.",
                options: ["gave", "would give", "would have given"],
                answer: "would have given",
              },
              {
                id: "u29a2",
                prompt: "If she ___ harder, she might have passed.",
                options: ["studied", "had studied", "would study"],
                answer: "had studied",
              },
              {
                id: "u29a3",
                prompt: "We ___ lost if we had used a map.",
                options: ["wouldn't get", "wouldn't have got", "didn't get"],
                answer: "wouldn't have got",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u29-mixed",
        label: "Mixed note",
        minutes: 5,
        title: "Mixed conditionals (brief)",
        blocks: [
          {
            type: "p",
            text: "Past cause → present result: If I had slept more, I wouldn't be so tired now. Present condition → past result is less common at B1 — focus on clear third conditionals first.",
          },
          {
            type: "gap",
            title: "A · Complete",
            items: [
              {
                id: "u29b1",
                before: "If they had left on time, they",
                after: "be here now. (would)",
                answer: "would",
              },
              {
                id: "u29b2",
                before: "If I",
                after: "your number, I would have texted. (have / past perfect)",
                answer: "had had",
              },
              {
                id: "u29b3",
                before: "She might have won if she",
                after: "entered. (have)",
                answer: "had",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u29-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 29 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u29mx1",
                prompt: "If we ___ a taxi, we wouldn't have been late.",
                options: ["took", "had taken", "have taken"],
                answer: "had taken",
              },
              {
                id: "u29mx2",
                prompt: "I ___ the job if I had known about the hours.",
                options: ["wouldn't take", "wouldn't have taken", "didn't take"],
                answer: "wouldn't have taken",
              },
              {
                id: "u29mx3",
                prompt: "He could have helped if you ___ him.",
                options: ["ask", "had asked", "asked"],
                answer: "had asked",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 30,
    kind: "Vocabulary",
    name: "Body and lifestyle",
    chapters: [
      {
        id: "d1-u30-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 30 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Health, body parts, and lifestyle habits.",
          },
          {
            type: "goals",
            items: [
              "Name common body and health words.",
              "Describe symptoms and healthy habits.",
              "Use lifestyle collocations (keep fit, cut down on…).",
            ],
          },
        ],
      },
      {
        id: "d1-u30-body",
        label: "Body & health",
        minutes: 6,
        title: "Body and health",
        blocks: [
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
              {
                id: "u30a1",
                prompt: "I've got a sore ___ and can't speak well.",
                options: ["ankle", "throat", "wrist"],
                answer: "throat",
              },
              {
                id: "u30a2",
                prompt: "The doctor wrote a ___ for antibiotics.",
                options: ["treatment", "prescription", "fever"],
                answer: "prescription",
              },
              {
                id: "u30a3",
                prompt: "It took weeks to ___ after the flu.",
                options: ["recover", "injure", "ache"],
                answer: "recover",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u30-lifestyle",
        label: "Lifestyle",
        minutes: 6,
        title: "Lifestyle",
        blocks: [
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
              {
                id: "u30b1",
                before: "I'm trying to cut",
                after: "on caffeine.",
                answer: "down",
              },
              {
                id: "u30b2",
                before: "She goes to the gym to keep",
                after: ".",
                answer: "fit",
              },
              {
                id: "u30b3",
                before: "He put",
                after: "five kilos over winter.",
                answer: "on",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u30-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 30 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u30mx1",
                prompt: "My legs ___ after the long hike.",
                options: ["fever", "ache", "recover"],
                answer: "ache",
              },
              {
                id: "u30mx2",
                prompt: "A ___ diet includes fruit and vegetables.",
                options: ["junk", "balanced", "stressful"],
                answer: "balanced",
              },
              {
                id: "u30mx3",
                prompt: "You should ___ smoking.",
                options: ["put on", "give up", "work out"],
                answer: "give up",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R7",
    kind: "Review",
    name: "Units 19–21",
    chapters: [
      {
        id: "d1-r7-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 7 · Units 19–21",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 19–21. Work the drills, then mark chapters as read.",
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
        id: "d1-r7-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 7 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r7a1",
                prompt: "You ___ see a dentist about that tooth.",
                options: ["should", "able to", "must have"],
                answer: "should",
              },
              {
                id: "r7a2",
                prompt: "Staff ___ wear a badge — it's the rule.",
                options: ["might", "have to", "shouldn't"],
                answer: "have to",
              },
              {
                id: "r7a3",
                prompt: "Please ___ the email to your manager.",
                options: ["deliver", "forward", "stamp"],
                answer: "forward",
              },
              {
                id: "r7a4",
                prompt: "He ___ be in — his car isn't here.",
                options: ["must", "can't", "should"],
                answer: "can't",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R8",
    kind: "Review",
    name: "Units 22–24",
    chapters: [
      {
        id: "d1-r8-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 8 · Units 22–24",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 22–24. Work the drills, then mark chapters as read.",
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
        id: "d1-r8-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 8 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r8a1",
                prompt: "You ___ have told me earlier.",
                options: ["should", "must", "can"],
                answer: "should",
              },
              {
                id: "r8a2",
                prompt: "You're tired, ___?",
                options: ["are you", "aren't you", "don't you"],
                answer: "aren't you",
              },
              {
                id: "r8a3",
                prompt: "Do you know where ___?",
                options: ["is the stop", "the stop is", "the stop"],
                answer: "the stop is",
              },
              {
                id: "r8a4",
                prompt: "I need to ___ the rubbish.",
                options: ["take out", "take after", "get up"],
                answer: "take out",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R9",
    kind: "Review",
    name: "Units 25–27",
    chapters: [
      {
        id: "d1-r9-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 9 · Units 25–27",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 25–27. Work the drills, then mark chapters as read.",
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
        id: "d1-r9-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 9 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r9a1",
                prompt: "It was ___ a difficult exam.",
                options: ["so", "such", "too"],
                answer: "such",
              },
              {
                id: "r9a2",
                prompt: "This bag is ___ than that one.",
                options: ["expensive", "more expensive", "most expensive"],
                answer: "more expensive",
              },
              {
                id: "r9a3",
                prompt: "She works night ___.",
                options: ["salaries", "shifts", "bonuses"],
                answer: "shifts",
              },
              {
                id: "r9a4",
                prompt: "He's not old ___ to drive.",
                options: ["too", "enough", "so"],
                answer: "enough",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R10",
    kind: "Review",
    name: "Units 28–30",
    chapters: [
      {
        id: "d1-r10-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 10 · Units 28–30",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 28–30. Work the drills, then mark chapters as read.",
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
        id: "d1-r10-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 10 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r10a1",
                prompt: "If it rains, we ___ indoors.",
                options: ["stay", "will stay", "would stay"],
                answer: "will stay",
              },
              {
                id: "r10a2",
                prompt: "If I ___ you, I'd apologise.",
                options: ["am", "was", "were"],
                answer: "were",
              },
              {
                id: "r10a3",
                prompt: "If they had left earlier, they ___ the plane.",
                options: ["caught", "would catch", "would have caught"],
                answer: "would have caught",
              },
              {
                id: "r10a4",
                prompt: "I'm trying to ___ sugar.",
                options: ["put on", "cut down on", "take after"],
                answer: "cut down on",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 31,
    kind: "Grammar",
    name: "Reported speech",
    chapters: [
      {
        id: "d1-u31-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 31 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Report statements with tense backshift and pronoun changes.",
          },
          {
            type: "goals",
            items: [
              "Backshift present → past, will → would, etc.",
              "Change pronouns and time phrases when needed.",
              "Keep tense if the situation is still true (optional).",
            ],
          },
        ],
      },
      {
        id: "d1-u31-statements",
        label: "Statements",
        minutes: 8,
        title: "Reported statements",
        blocks: [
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
              {
                id: "u31a1",
                prompt: '"I live in Leeds." → She said she ___ in Leeds.',
                options: ["lives", "lived", "had live"],
                answer: "lived",
              },
              {
                id: "u31a2",
                prompt: '"We\'ll be late." → They said they ___ be late.',
                options: ["will", "would", "can"],
                answer: "would",
              },
              {
                id: "u31a3",
                prompt: '"I can\'t come." → He said he ___ come.',
                options: ["can't", "couldn't", "mustn't"],
                answer: "couldn't",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u31-say-tell",
        label: "say / tell",
        minutes: 5,
        title: "say and tell",
        blocks: [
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
              {
                id: "u31b1",
                before: "She",
                after: "me that the shop was closed. (tell)",
                answer: "told",
              },
              {
                id: "u31b2",
                before: "He",
                after: "he was busy. (say)",
                answer: "said",
              },
              {
                id: "u31b3",
                before: '"I\'ll call tomorrow." → She said she would call the',
                after: "day.",
                answer: "next",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u31-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 31 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u31mx1",
                prompt: '"I\'ve lost my keys." → He said he ___ his keys.',
                options: ["lost", "has lost", "had lost"],
                answer: "had lost",
              },
              {
                id: "u31mx2",
                prompt: "Please ___ her the truth.",
                options: ["say", "tell", "talk"],
                answer: "tell",
              },
              {
                id: "u31mx3",
                prompt: '"I may be late." → She said she ___ be late.',
                options: ["may", "might", "can"],
                answer: "might",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 32,
    kind: "Grammar",
    name: "Reported questions, orders, requests",
    chapters: [
      {
        id: "d1-u32-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 32 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Report questions with if/whether or wh- words, and report orders with tell/ask + to.",
          },
          {
            type: "goals",
            items: [
              "Use statement word order in reported questions.",
              "Choose if/whether for yes/no questions.",
              "Report orders/requests with tell/ask + object + to-infinitive.",
            ],
          },
        ],
      },
      {
        id: "d1-u32-questions",
        label: "Reported questions",
        minutes: 7,
        title: "Reported questions",
        blocks: [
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
              {
                id: "u32a1",
                prompt: '"Do you like tea?" → She asked ___ I liked tea.',
                options: ["do", "if", "where"],
                answer: "if",
              },
              {
                id: "u32a2",
                prompt: '"What time does it start?" → He asked what time ___.',
                options: ["does it start", "it started", "did it start"],
                answer: "it started",
              },
              {
                id: "u32a3",
                prompt: '"Have you finished?" → They asked if I ___.',
                options: ["have finished", "had finished", "finished have"],
                answer: "had finished",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u32-orders",
        label: "Orders & requests",
        minutes: 7,
        title: "Orders and requests",
        blocks: [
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
              {
                id: "u32b1",
                before: "The teacher told us",
                after: "talk. (not / to)",
                answer: "not to",
              },
              {
                id: "u32b2",
                before: "Mum asked me",
                after: "the door. (to lock)",
                answer: "to lock",
              },
              {
                id: "u32b3",
                before: "He told her",
                after: "careful. (to be)",
                answer: "to be",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u32-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 32 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u32mx1",
                prompt: '"Can you swim?" → She asked if I ___.',
                options: ["can swim", "could swim", "swam can"],
                answer: "could swim",
              },
              {
                id: "u32mx2",
                prompt: '"Don\'t touch that." → He told me ___ touch that.',
                options: ["to not", "not to", "don't to"],
                answer: "not to",
              },
              {
                id: "u32mx3",
                prompt: '"Where is the exit?" → She asked where the exit ___.',
                options: ["was", "is was", "did"],
                answer: "was",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 33,
    kind: "Vocabulary",
    name: "Creating and building",
    chapters: [
      {
        id: "d1-u33-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 33 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Make, design, and construction vocabulary.",
          },
          {
            type: "goals",
            items: [
              "Describe materials and building stages.",
              "Use create / design / construct / repair words.",
              "Talk about tools and DIY simply.",
            ],
          },
        ],
      },
      {
        id: "d1-u33-words",
        label: "Key words",
        minutes: 6,
        title: "Key words",
        blocks: [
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
              {
                id: "u33a1",
                prompt: "Architects ___ buildings before construction starts.",
                options: ["demolish", "design", "glue"],
                answer: "design",
              },
              {
                id: "u33a2",
                prompt: "They had to ___ the old warehouse.",
                options: ["assemble", "demolish", "paint"],
                answer: "demolish",
              },
              {
                id: "u33a3",
                prompt: "You'll need a ___ to hang the picture frame.",
                options: ["foundation", "hammer", "scaffold"],
                answer: "hammer",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u33-collocations",
        label: "Collocations",
        minutes: 6,
        title: "Collocations",
        blocks: [
          {
            type: "gap",
            title: "A · Complete",
            items: [
              {
                id: "u33b1",
                before: "The bridge is made",
                after: "steel and concrete.",
                answer: "of",
              },
              {
                id: "u33b2",
                before: "We're going to renovate the kitchen — a big DIY",
                after: ".",
                answer: "project",
              },
              {
                id: "u33b3",
                before: "Workers assembled the furniture step",
                after: "step.",
                answer: "by",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u33-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 33 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u33mx1",
                prompt: "The ___ of the house must be strong.",
                options: ["scaffold", "foundation", "fabric"],
                answer: "foundation",
              },
              {
                id: "u33mx2",
                prompt: "Can you ___ this broken chair?",
                options: ["design", "repair", "invent"],
                answer: "repair",
              },
              {
                id: "u33mx3",
                prompt: "She created a dress from recycled ___.",
                options: ["concrete", "fabric", "nails"],
                answer: "fabric",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 34,
    kind: "Grammar",
    name: "Direct and indirect objects",
    chapters: [
      {
        id: "d1-u34-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 34 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Place people and things after give, send, show, tell, and similar verbs.",
          },
          {
            type: "goals",
            items: [
              "Use verb + person + thing OR verb + thing + to/for + person.",
              "Know which verbs take to and which take for.",
              "Pronoun objects sit close to the verb.",
            ],
          },
        ],
      },
      {
        id: "d1-u34-patterns",
        label: "Patterns",
        minutes: 8,
        title: "Object patterns",
        blocks: [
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
              {
                id: "u34a1",
                prompt: "Can you send ___ the file?",
                options: ["to me", "me", "for me"],
                answer: "me",
              },
              {
                id: "u34a2",
                prompt: "They bought a present ___ their teacher.",
                options: ["to", "for", "at"],
                answer: "for",
              },
              {
                id: "u34a3",
                prompt: "Please pass the salt ___ Sara.",
                options: ["to", "for", "at"],
                answer: "to",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u34-practice",
        label: "Practice",
        minutes: 5,
        title: "Practice",
        blocks: [
          {
            type: "gap",
            title: "A · Complete",
            items: [
              {
                id: "u34b1",
                before: "She told",
                after: "a funny story. (us)",
                answer: "us",
              },
              {
                id: "u34b2",
                before: "I lent my charger",
                after: "Mark.",
                answer: "to",
              },
              {
                id: "u34b3",
                before: "Could you get a glass of water",
                after: "me?",
                answer: "for",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u34-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 34 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u34mx1",
                prompt: "He showed ___ his photos.",
                options: ["to we", "us", "for us"],
                answer: "us",
              },
              {
                id: "u34mx2",
                prompt: "I'll make some tea ___ you.",
                options: ["to", "for", "at"],
                answer: "for",
              },
              {
                id: "u34mx3",
                prompt: "Give ___ to your sister.",
                options: ["this letter", "to this letter", "letter this"],
                answer: "this letter",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 35,
    kind: "Grammar",
    name: "wish",
    chapters: [
      {
        id: "d1-u35-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 35 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Express regrets and wishes about present and past with wish, plus wish + would.",
          },
          {
            type: "goals",
            items: [
              "wish + past simple for present wishes.",
              "wish + past perfect for past regrets.",
              "wish + would for annoyance or wanted change.",
            ],
          },
        ],
      },
      {
        id: "d1-u35-present-past",
        label: "Present & past wishes",
        minutes: 8,
        title: "Present and past wishes",
        blocks: [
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
              {
                id: "u35a1",
                prompt: "I wish I ___ more free time.",
                options: ["have", "had", "had had"],
                answer: "had",
              },
              {
                id: "u35a2",
                prompt: "She wishes she ___ the job offer.",
                options: ["didn't refuse", "hadn't refused", "hasn't refused"],
                answer: "hadn't refused",
              },
              {
                id: "u35a3",
                prompt: "I wish it ___ summer all year.",
                options: ["is", "was", "were"],
                answer: "were",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u35-would",
        label: "wish + would",
        minutes: 5,
        title: "wish + would",
        blocks: [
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
              {
                id: "u35b1",
                before: "I wish you",
                after: "tidy your desk. (would)",
                answer: "would",
              },
              {
                id: "u35b2",
                before: "I wish I",
                after: "speak Japanese. (could)",
                answer: "could",
              },
              {
                id: "u35b3",
                before: "He wishes he",
                after: "bought the tickets earlier. (had)",
                answer: "had",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u35-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 35 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u35mx1",
                prompt: "I wish we ___ on holiday now.",
                options: ["are", "were", "had been"],
                answer: "were",
              },
              {
                id: "u35mx2",
                prompt: "They wish they ___ that house.",
                options: ["bought", "had bought", "have bought"],
                answer: "had bought",
              },
              {
                id: "u35mx3",
                prompt: "I wish the neighbours ___ quieter.",
                options: ["are", "would be", "will be"],
                answer: "would be",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 36,
    kind: "Vocabulary",
    name: "Nature and the universe",
    chapters: [
      {
        id: "d1-u36-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 36 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Landscape, weather, space, and environment words.",
          },
          {
            type: "goals",
            items: [
              "Name natural features and weather.",
              "Talk about the environment and pollution.",
              "Use basic space vocabulary.",
            ],
          },
        ],
      },
      {
        id: "d1-u36-nature",
        label: "Nature & weather",
        minutes: 6,
        title: "Nature and weather",
        blocks: [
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
              {
                id: "u36a1",
                prompt: "A long period without rain is a ___.",
                options: ["flood", "drought", "breeze"],
                answer: "drought",
              },
              {
                id: "u36a2",
                prompt: "The ___ shows rain tomorrow.",
                options: ["orbit", "forecast", "shore"],
                answer: "forecast",
              },
              {
                id: "u36a3",
                prompt: "Earth ___ the sun once a year.",
                options: ["eclipses", "orbits", "forecasts"],
                answer: "orbits",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u36-environment",
        label: "Environment",
        minutes: 6,
        title: "Environment",
        blocks: [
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
              {
                id: "u36b1",
                before: "We should recycle paper and plastic to reduce",
                after: ".",
                answer: "waste",
                also: ["litter"],
              },
              {
                id: "u36b2",
                before: "Wind farms produce renewable",
                after: ".",
                answer: "energy",
                also: ["power"],
              },
              {
                id: "u36b3",
                before: "Many animals are becoming endangered",
                after: ".",
                answer: "species",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u36-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 36 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u36mx1",
                prompt: "Lava comes from a ___.",
                options: ["valley", "volcano", "galaxy"],
                answer: "volcano",
              },
              {
                id: "u36mx2",
                prompt: "Please don't drop ___ in the park.",
                options: ["litter", "orbit", "thunder"],
                answer: "litter",
              },
              {
                id: "u36mx3",
                prompt: "An ___ trains for space missions.",
                options: ["astronaut", "forecast", "shore"],
                answer: "astronaut",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R11",
    kind: "Review",
    name: "Units 31–33",
    chapters: [
      {
        id: "d1-r11-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 11 · Units 31–33",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 31–33. Work the drills, then mark chapters as read.",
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
        id: "d1-r11-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 11 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r11a1",
                prompt: '"I am busy." → She said she ___ busy.',
                options: ["is", "was", "had been"],
                answer: "was",
              },
              {
                id: "r11a2",
                prompt: '"Where do you work?" → He asked where I ___.',
                options: ["work", "worked", "did work"],
                answer: "worked",
              },
              {
                id: "r11a3",
                prompt: "She told me ___ quiet.",
                options: ["to be", "be", "being"],
                answer: "to be",
              },
              {
                id: "r11a4",
                prompt: "They will ___ the old factory next month.",
                options: ["design", "demolish", "orbit"],
                answer: "demolish",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R12",
    kind: "Review",
    name: "Units 34–36",
    chapters: [
      {
        id: "d1-r12-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 12 · Units 34–36",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 34–36. Work the drills, then mark chapters as read.",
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
        id: "d1-r12-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 12 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r12a1",
                prompt: "I bought a gift ___ my sister.",
                options: ["to", "for", "at"],
                answer: "for",
              },
              {
                id: "r12a2",
                prompt: "I wish I ___ the truth earlier.",
                options: ["know", "knew", "had known"],
                answer: "had known",
              },
              {
                id: "r12a3",
                prompt: "Please pass ___ the menu.",
                options: ["me", "to I", "for me the"],
                answer: "me",
              },
              {
                id: "r12a4",
                prompt: "We should reduce our carbon ___.",
                options: ["forecast", "footprint", "orbit"],
                answer: "footprint",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 37,
    kind: "Grammar",
    name: "-ing and infinitive",
    chapters: [
      {
        id: "d1-u37-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 37 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Choose -ing or to-infinitive after common verbs, and after adjectives/prepositions.",
          },
          {
            type: "goals",
            items: [
              "Remember verb lists: enjoy + -ing; decide + to.",
              "Use -ing after prepositions.",
              "Notice meaning changes (stop, remember, try).",
            ],
          },
        ],
      },
      {
        id: "d1-u37-patterns",
        label: "Patterns",
        minutes: 8,
        title: "-ing vs to-infinitive",
        blocks: [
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
              {
                id: "u37a1",
                prompt: "She enjoys ___ early.",
                options: ["to get up", "getting up", "get up"],
                answer: "getting up",
              },
              {
                id: "u37a2",
                prompt: "We decided ___ by train.",
                options: ["going", "to go", "go"],
                answer: "to go",
              },
              {
                id: "u37a3",
                prompt: "He's interested in ___ photography.",
                options: ["learn", "to learn", "learning"],
                answer: "learning",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u37-changes",
        label: "Meaning changes",
        minutes: 6,
        title: "Meaning changes",
        blocks: [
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
              {
                id: "u37b1",
                before: "Please remember",
                after: "the door. (to lock)",
                answer: "to lock",
              },
              {
                id: "u37b2",
                before: "I remember",
                after: "her at the party. (meet / -ing)",
                answer: "meeting",
              },
              {
                id: "u37b3",
                before: "He stopped",
                after: "because the battery died. (work / -ing)",
                answer: "working",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u37-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 37 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u37mx1",
                prompt: "Would you mind ___ the window?",
                options: ["open", "opening", "to open"],
                answer: "opening",
              },
              {
                id: "u37mx2",
                prompt: "She refused ___ the form.",
                options: ["signing", "to sign", "sign"],
                answer: "to sign",
              },
              {
                id: "u37mx3",
                prompt: "I'm tired of ___ for the bus.",
                options: ["wait", "to wait", "waiting"],
                answer: "waiting",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 38,
    kind: "Grammar",
    name: "Both, either, neither, so, nor",
    chapters: [
      {
        id: "d1-u38-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 38 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Link two ideas with both…and, either…or, neither…nor, and agree with so/neither.",
          },
          {
            type: "goals",
            items: [
              "Use both/either/neither with nouns and of-phrases.",
              "Build correlative pairs correctly.",
              "Agree with so do I / neither do I.",
            ],
          },
        ],
      },
      {
        id: "d1-u38-pairs",
        label: "Correlatives",
        minutes: 7,
        title: "both / either / neither",
        blocks: [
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
              {
                id: "u38a1",
                prompt: "___ roads lead to the station — pick one.",
                options: ["Both", "Either", "Neither"],
                answer: "Either",
              },
              {
                id: "u38a2",
                prompt: "___ of the answers is correct.",
                options: ["Both", "Neither", "Either"],
                answer: "Neither",
              },
              {
                id: "u38a3",
                prompt: "She speaks ___ French and Spanish.",
                options: ["either", "both", "neither"],
                answer: "both",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u38-so-nor",
        label: "so / neither",
        minutes: 6,
        title: "so and neither",
        blocks: [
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
              {
                id: "u38b1",
                before: "I'm hungry. —",
                after: "am I. (So)",
                answer: "So",
              },
              {
                id: "u38b2",
                before: "He can't drive. — Neither",
                after: "I.",
                answer: "can",
              },
              {
                id: "u38b3",
                before: "We have finished. — So",
                after: "we.",
                answer: "have",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u38-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 38 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u38mx1",
                prompt: "You can have ___ the red bag or the blue one.",
                options: ["both", "either", "neither"],
                answer: "either",
              },
              {
                id: "u38mx2",
                prompt: "I don't like horror films. — ___ do I.",
                options: ["So", "Neither", "Either"],
                answer: "Neither",
              },
              {
                id: "u38mx3",
                prompt: "___ of us wanted to leave early.",
                options: ["Both", "Either", "Neither"],
                answer: "Neither",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 39,
    kind: "Vocabulary",
    name: "Laughing and crying",
    chapters: [
      {
        id: "d1-u39-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 39 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Feelings, reactions, and emotional expressions.",
          },
          {
            type: "goals",
            items: [
              "Name common emotions accurately.",
              "Describe reactions (burst into tears, burst out laughing).",
              "Use adjectives ending in -ed vs -ing carefully.",
            ],
          },
        ],
      },
      {
        id: "d1-u39-feelings",
        label: "Feelings",
        minutes: 6,
        title: "Feelings",
        blocks: [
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
              {
                id: "u39a1",
                prompt: "The film was so ___ that half the audience left.",
                options: ["bored", "boring", "embarrassed"],
                answer: "boring",
              },
              {
                id: "u39a2",
                prompt: "She ___ into tears when she heard the news.",
                options: ["burst", "cheered", "joked"],
                answer: "burst",
              },
              {
                id: "u39a3",
                prompt: "He has a great sense of ___.",
                options: ["tragedy", "humour", "anxiety"],
                answer: "humour",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u39-reactions",
        label: "Reactions",
        minutes: 6,
        title: "Reactions",
        blocks: [
          {
            type: "gap",
            title: "A · Complete",
            items: [
              {
                id: "u39b1",
                before: "Cheer",
                after: "! It's only a practice test.",
                answer: "up",
              },
              {
                id: "u39b2",
                before: "I was really",
                after: "about the interview. (anxious)",
                answer: "anxious",
              },
              {
                id: "u39b3",
                before: "They burst out",
                after: "at his joke.",
                answer: "laughing",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u39-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 39 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u39mx1",
                prompt: "I'm ___ in learning Korean.",
                options: ["interesting", "interested", "embarrassed"],
                answer: "interested",
              },
              {
                id: "u39mx2",
                prompt: "Please ___ down and tell me what happened.",
                options: ["cheer", "calm", "burst"],
                answer: "calm",
              },
              {
                id: "u39mx3",
                prompt: "She felt ___ when everyone clapped.",
                options: ["furious", "proud", "jealous"],
                answer: "proud",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 40,
    kind: "Grammar",
    name: "Connectives",
    chapters: [
      {
        id: "d1-u40-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 40 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Link ideas with contrast, reason, result, and purpose words.",
          },
          {
            type: "goals",
            items: [
              "Contrast with although / even though / despite / however.",
              "Give reasons with because / since / as; results with so / therefore.",
              "Express purpose with to / in order to / so that.",
            ],
          },
        ],
      },
      {
        id: "d1-u40-contrast-reason",
        label: "Contrast & reason",
        minutes: 7,
        title: "Contrast and reason",
        blocks: [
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
              {
                id: "u40a1",
                prompt: "___ it was raining, we played tennis.",
                options: ["Despite", "Although", "Because of"],
                answer: "Although",
              },
              {
                id: "u40a2",
                prompt: "We stayed in ___ the storm.",
                options: ["although", "despite", "however"],
                answer: "despite",
              },
              {
                id: "u40a3",
                prompt: "She was late ___ the traffic.",
                options: ["because", "because of", "although"],
                answer: "because of",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u40-result-purpose",
        label: "Result & purpose",
        minutes: 6,
        title: "Result and purpose",
        blocks: [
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
              {
                id: "u40b1",
                before: "I left early",
                after: "that I could catch the bus.",
                answer: "so",
              },
              {
                id: "u40b2",
                before: "He studies hard in order",
                after: "pass. (to)",
                answer: "to",
              },
              {
                id: "u40b3",
                before: "It was freezing;",
                after: "we lit the fire. (so)",
                answer: "so",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u40-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 40 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u40mx1",
                prompt: "___ feeling ill, she went to work.",
                options: ["Although", "Despite", "Because"],
                answer: "Despite",
              },
              {
                id: "u40mx2",
                prompt: "Take a map ___ you don't get lost.",
                options: ["to", "so that", "despite"],
                answer: "so that",
              },
              {
                id: "u40mx3",
                prompt: "I was tired, ___ I went to bed.",
                options: ["although", "so", "despite"],
                answer: "so",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 41,
    kind: "Grammar",
    name: "The causative",
    chapters: [
      {
        id: "d1-u41-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 41 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Use have/get something done when someone else does the job for you.",
          },
          {
            type: "goals",
            items: [
              "Form have / get + object + past participle.",
              "Contrast with do it yourself.",
              "Use get someone to do / have someone do for arranging people.",
            ],
          },
        ],
      },
      {
        id: "d1-u41-form",
        label: "Form",
        minutes: 8,
        title: "have/get something done",
        blocks: [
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
              {
                id: "u41a1",
                prompt: "We're ___ our kitchen redesigned next month.",
                options: ["having", "making", "doing"],
                answer: "having",
              },
              {
                id: "u41a2",
                prompt: "I need to get this document ___.",
                options: ["translate", "translated", "translating"],
                answer: "translated",
              },
              {
                id: "u41a3",
                prompt: "She ___ her car serviced yesterday.",
                options: ["had", "made", "did"],
                answer: "had",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u41-practice",
        label: "Practice",
        minutes: 5,
        title: "Practice",
        blocks: [
          {
            type: "gap",
            title: "A · Complete",
            items: [
              {
                id: "u41b1",
                before: "They had the windows",
                after: "last week. (clean / PP)",
                answer: "cleaned",
              },
              {
                id: "u41b2",
                before: "Can you get someone",
                after: "look at the boiler? (to)",
                answer: "to",
              },
              {
                id: "u41b3",
                before: "I must get my eyes",
                after: ". (test / PP)",
                answer: "tested",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u41-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 41 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u41mx1",
                prompt: "He ___ his suit dry-cleaned for the wedding.",
                options: ["got", "made", "did"],
                answer: "got",
              },
              {
                id: "u41mx2",
                prompt: "We had the roof ___.",
                options: ["repair", "repaired", "repairing"],
                answer: "repaired",
              },
              {
                id: "u41mx3",
                prompt: "I'll ___ the mechanic check the brakes.",
                options: ["have", "get to", "make for"],
                answer: "have",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 42,
    kind: "Vocabulary",
    name: "Problems and solutions",
    chapters: [
      {
        id: "d1-u42-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 42 · Overview",
        blocks: [
          {
            type: "lead",
            text: "Describe problems, causes, and ways to fix them.",
          },
          {
            type: "goals",
            items: [
              "Name problem/solution vocabulary.",
              "Use cause / lead to / solve / deal with.",
              "Talk about complaints and improvements.",
            ],
          },
        ],
      },
      {
        id: "d1-u42-words",
        label: "Key words",
        minutes: 6,
        title: "Key words",
        blocks: [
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
              {
                id: "u42a1",
                prompt: "We need to ___ this issue before Friday.",
                options: ["damage", "resolve", "risk"],
                answer: "resolve",
              },
              {
                id: "u42a2",
                prompt: "Pollution can ___ serious health problems.",
                options: ["deal with", "lead to", "overcome"],
                answer: "lead to",
              },
              {
                id: "u42a3",
                prompt: "Do you have an ___ plan if the train is cancelled?",
                options: ["obstacle", "alternative", "complaint"],
                answer: "alternative",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u42-collocations",
        label: "Collocations",
        minutes: 6,
        title: "Collocations",
        blocks: [
          {
            type: "gap",
            title: "A · Complete",
            items: [
              {
                id: "u42b1",
                before: "How did you deal",
                after: "the delay?",
                answer: "with",
              },
              {
                id: "u42b2",
                before: "They finally found a",
                after: "to the bug.",
                answer: "solution",
              },
              {
                id: "u42b3",
                before: "I'd like to make a",
                after: "about the noise.",
                answer: "complaint",
              },
            ],
          },
        ],
      },
      {
        id: "d1-u42-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Unit 42 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "u42mx1",
                prompt: "Lack of sleep can ___ concentration.",
                options: ["improve", "damage", "resolve"],
                answer: "damage",
              },
              {
                id: "u42mx2",
                prompt: "She overcame every ___ on the project.",
                options: ["solution", "obstacle", "complaint"],
                answer: "obstacle",
              },
              {
                id: "u42mx3",
                prompt: "What's the root ___ of the outage?",
                options: ["cause", "effect", "alternative"],
                answer: "cause",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R13",
    kind: "Review",
    name: "Units 37–39",
    chapters: [
      {
        id: "d1-r13-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 13 · Units 37–39",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 37–39. Work the drills, then mark chapters as read.",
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
        id: "d1-r13-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 13 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r13a1",
                prompt: "I enjoy ___ in the sea.",
                options: ["to swim", "swimming", "swim"],
                answer: "swimming",
              },
              {
                id: "r13a2",
                prompt: "___ of the keys fits this lock.",
                options: ["Both", "Either", "Neither"],
                answer: "Neither",
              },
              {
                id: "r13a3",
                prompt: "I like jazz. — ___ do I.",
                options: ["Neither", "So", "Either"],
                answer: "So",
              },
              {
                id: "r13a4",
                prompt: "The lecture was ___ — I almost fell asleep.",
                options: ["bored", "boring", "proud"],
                answer: "boring",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "R14",
    kind: "Review",
    name: "Units 40–42",
    chapters: [
      {
        id: "d1-r14-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 14 · Units 40–42",
        blocks: [
          {
            type: "lead",
            text: "Quick recycle of Units 40–42. Work the drills, then mark chapters as read.",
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
        id: "d1-r14-mixed",
        label: "Mixed practice",
        minutes: 8,
        title: "Review 14 · Mixed practice",
        blocks: [
          {
            type: "choice",
            title: "A · Choose the best option",
            items: [
              {
                id: "r14a1",
                prompt: "___ the rain, the match continued.",
                options: ["Although", "Despite", "Because"],
                answer: "Despite",
              },
              {
                id: "r14a2",
                prompt: "I had my laptop ___.",
                options: ["repair", "repaired", "repairing"],
                answer: "repaired",
              },
              {
                id: "r14a3",
                prompt: "We must ___ the problem quickly.",
                options: ["lead to", "deal with", "burst into"],
                answer: "deal with",
              },
              {
                id: "r14a4",
                prompt: "She left early ___ catch the train.",
                options: ["so that", "in order to", "despite"],
                answer: "in order to",
              },
            ],
          },
        ],
      },
    ],
  },
];
