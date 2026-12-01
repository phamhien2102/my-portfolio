import type { UnitSpec } from "./types";

/**
 * Original Destination B1 lessons for Units 7–12 and Reviews R1–R3.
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
        title: "Unit 11 · The passive 2",
        blocks: [
          {
            type: "lead",
            text: "Form passive sentences with continuous and perfect tenses, going to, and modal verbs.",
          },
          {
            type: "goals",
            items: [
              "Build each passive form with the right form of be and a past participle.",
              "Use by for the agent and with for the instrument.",
            ],
          },
        ],
      },
      {
        id: "d1-u11-forms",
        label: "Passive forms",
        minutes: 8,
        title: "The passive 2 · Forms",
        blocks: [
          {
            type: "table",
            caption: "Active and passive forms",
            headers: ["Form", "Active", "Passive"],
            rows: [
              [
                "Present continuous",
                "My aunt is doing the washing-up.",
                "The washing-up is being done by my aunt.",
              ],
              [
                "Present perfect simple",
                "My cousin has sent the invitations.",
                "The invitations have been sent by my cousin.",
              ],
              [
                "Past continuous",
                "My uncle was cleaning the car.",
                "The car was being cleaned by my uncle.",
              ],
              [
                "Past perfect simple",
                "Our neighbours had taken the twins to the zoo.",
                "The twins had been taken to the zoo by our neighbours.",
              ],
              [
                "Be going to",
                "They're going to invite Phil to the party.",
                "Phil is going to be invited to the party.",
              ],
              [
                "Modal verbs",
                "We should tell Jenny about the party.",
                "Jenny should be told about the party.",
              ],
              [
                "Modal verbs",
                "We can hold the party at Jack's house.",
                "The party can be held at Jack's house.",
              ],
            ],
          },
          {
            type: "p",
            text: "Use by to emphasise who does something: My sister's bedroom was painted by my parents. Use with to emphasise what someone uses: Soup is usually eaten with a spoon. Omit by or with when the information is unknown or unnecessary.",
          },
          {
            type: "callout",
            text: "Passive pattern: the right form of be + past participle. For present simple, past simple and will, review Unit 10 and Unit 1C.",
          },
        ],
      },
      {
        id: "d1-u11-practice",
        label: "Workbook practice",
        minutes: 20,
        title: "Unit 11 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDE",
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
        title: "Unit 12 · Friends and relations",
        blocks: [
          {
            type: "lead",
            text: "Build vocabulary for describing relationships, personality, and the ways people treat one another.",
          },
          {
            type: "goals",
            items: [
              "Learn the topic words, phrasal verbs and prepositional phrases.",
              "Form related words and use the patterns that follow adjectives, verbs and nouns.",
            ],
          },
        ],
      },
      {
        id: "d1-u12-topic-vocabulary",
        label: "Topic vocabulary",
        minutes: 10,
        title: "Friends and relations · Topic vocabulary",
        blocks: [
          {
            type: "table",
            caption: "Topic vocabulary",
            headers: ["Words", "Words", "Words"],
            rows: [
              ["apologise (v)", "generous (adj)", "ordinary (adj)"],
              ["boyfriend (n)", "girlfriend (n)", "patient (adj)"],
              ["close (adj)", "grateful (adj)", "private (adj)"],
              ["confident (adj)", "guest (n)", "recognise (v)"],
              ["cool (adj)", "independent (adj)", "relation (n)"],
              ["couple (n)", "introduce (v)", "rent (v, n)"],
              ["decorate (v)", "loving (adj)", "respect (v, n)"],
              ["defend (v)", "loyal (adj)", "single (adj)"],
              ["divorced (adj)", "mood (n)", "stranger (n)"],
              ["flat (n)", "neighbourhood (n)", "trust (v, n)"],
            ],
          },
        ],
        workbookLetters: "ABC",
      },
      {
        id: "d1-u12-phrasal-verbs",
        label: "Phrasal verbs",
        minutes: 7,
        title: "Friends and relations · Phrasal verbs",
        blocks: [
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["bring up", "take care of a child until he or she becomes an adult"],
              ["fall out (with)", "have an argument with someone and stop being friends"],
              ["get on (with)", "have a good relationship with"],
              ["go out with", "be the boyfriend or girlfriend of"],
              ["grow up", "become older (for children)"],
              ["let down", "disappoint"],
              ["look after", "take care of"],
              ["split up", "end a relationship"],
            ],
          },
        ],
        workbookLetters: "DE",
      },
      {
        id: "d1-u12-prepositional-phrases",
        label: "Prepositional phrases",
        minutes: 5,
        title: "Friends and relations · Prepositional phrases",
        blocks: [
          {
            type: "table",
            caption: "Prepositional phrases",
            headers: ["Phrases"],
            rows: [
              ["by yourself"],
              ["in common (with)"],
              ["in contact (with)"],
              ["in love (with)"],
              ["on purpose"],
              ["on your own"],
            ],
          },
        ],
        workbookLetters: "F",
      },
      {
        id: "d1-u12-word-formation",
        label: "Word formation",
        minutes: 8,
        title: "Friends and relations · Word formation",
        blocks: [
          {
            type: "table",
            caption: "Word families",
            headers: ["Base word", "Related forms"],
            rows: [
              ["able", "ability, disabled, unable"],
              ["admire", "admiration"],
              ["care", "careful, careless"],
              ["confident", "confidence"],
              ["forgive", "forgave, forgiven, forgiveness"],
              ["honest", "dishonest, honesty"],
              ["introduce", "introduction"],
              ["lie", "liar, lying"],
              ["person", "personality, personal"],
              ["relate", "relative, relation, relationship"],
            ],
          },
        ],
        workbookLetters: "GH",
      },
      {
        id: "d1-u12-word-patterns",
        label: "Word patterns",
        minutes: 8,
        title: "Friends and relations · Word patterns",
        blocks: [
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Pattern", "Examples"],
            rows: [
              ["Adjectives", "fond of · jealous of · kind to · married to · proud of"],
              [
                "Verbs",
                "admire someone for · apologise (to someone) for · argue (with someone) about · care about · chat (to someone) about",
              ],
              ["Nouns", "an argument (with someone) about · a relationship with"],
            ],
          },
        ],
        workbookLetters: "I",
      },
    ],
  },
];
