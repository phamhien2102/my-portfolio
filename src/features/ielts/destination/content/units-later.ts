import type { UnitSpec } from "./types";

const FINAL_UNITS: readonly UnitSpec[] = [
  {
    key: 34,
    kind: "Grammar",
    name: "Direct and indirect objects",
    chapters: [
      {
        id: "d1-u34-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 34 · Direct and indirect objects",
        blocks: [
          {
            type: "lead",
            text: "Some verbs take no object, some take one object, and some take a direct object and an indirect object.",
          },
          {
            type: "goals",
            items: [
              "Recognise direct and indirect objects.",
              "Place the indirect object before the direct object or use to/for.",
              "Use the correct preposition and passive form.",
            ],
          },
        ],
      },
      {
        id: "d1-u34-objects",
        label: "Object patterns",
        minutes: 8,
        title: "Direct and indirect objects · Patterns",
        blocks: [
          {
            type: "table",
            caption: "Verb patterns",
            headers: ["Pattern", "Example"],
            rows: [
              ["subject + verb", "The flowers grew."],
              ["subject + verb + object", "We picked up the rubbish."],
              ["verb + indirect object + direct object", "Simon gave Jill some flowers."],
              [
                "verb + direct object + to/for + indirect object",
                "Simon gave some flowers to Jill. · I bought an umbrella for George.",
              ],
            ],
          },
          {
            type: "p",
            text: "Use to with give, send, show, tell and similar verbs. Use for with buy, make and get. Do not use a preposition before the indirect object when it comes before the direct object: Simon gave Jill flowers. Some patterns can be made passive: Jill was given flowers.",
          },
        ],
      },
      {
        id: "d1-u34-practice",
        label: "Workbook practice",
        minutes: 20,
        title: "Unit 34 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDEF",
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
        title: "Unit 35 · wish",
        blocks: [
          {
            type: "lead",
            text: "Use wish to talk about situations that are unreal or different from what you want.",
          },
        ],
      },
      {
        id: "d1-u35-forms",
        label: "wish forms",
        minutes: 8,
        title: "wish · Forms",
        blocks: [
          {
            type: "table",
            caption: "wish patterns",
            headers: ["Meaning", "Form", "Example"],
            rows: [
              ["Now or generally", "wish + past simple", "I wish I had a telescope."],
              ["Past regret", "wish + past perfect", "I wish I’d seen the programme."],
              [
                "Complaint or criticism",
                "wish + would + infinitive",
                "I wish people would recycle.",
              ],
              [
                "Ability or permission",
                "wish + could + infinitive",
                "I wish I could travel through time.",
              ],
            ],
          },
          {
            type: "p",
            text: "If only can be used in the same way as wish. Was and were are both possible after wish, with were more formal. Do not use would for wishes about yourself. Use hope for possible future events.",
          },
        ],
      },
      {
        id: "d1-u35-practice",
        label: "Workbook practice",
        minutes: 20,
        title: "Unit 35 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDEF",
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
        minutes: 12,
        title: "Unit 36 · Nature and the universe",
        blocks: [
          {
            type: "lead",
            text: "Build vocabulary for weather, wildlife, the environment and space.",
          },
          {
            type: "goals",
            items: [
              "Learn topic words for nature, climate and the universe.",
              "Use phrasal verbs, prepositional phrases, word families and word patterns accurately.",
            ],
          },
          {
            type: "table",
            caption: "Topic vocabulary",
            headers: ["Words", "Words", "Words"],
            rows: [
              ["amazing (adj)", "lightning (n)", "recycle (v)"],
              ["climate (n)", "litter (v, n)", "reptile (n)"],
              ["countryside (n)", "local (adj)", "rescue (v, n)"],
              ["environment (n)", "locate (v)", "satellite (n)"],
              ["extinct (adj)", "mammal (n)", "shower (n)"],
              ["forecast (v, n)", "mild (adj)", "solar system (n phr)"],
              ["freezing (adj)", "name (v, n)", "species (n)"],
              ["global (adj)", "origin (n)", "thunder (n)"],
              ["heatwave (n)", "planet (n)", "wild (adj)"],
              ["insect (n)", "preserve (v)", "wildlife (n)"],
            ],
          },
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["blow up", "explode"],
              ["build up", "increase"],
              ["clear up", "tidy"],
              ["go out", "stop burning"],
              ["keep out", "prevent from entering"],
              ["put down", "stop holding"],
              ["put out", "make something stop burning"],
              ["put up", "put something on a wall (e.g. a picture)"],
            ],
          },
          {
            type: "p",
            text: "Prepositional phrases: at most · at the top / bottom (of) · in the beginning · in the distance · in total · on top (of).",
          },
          {
            type: "table",
            caption: "Word formation",
            headers: ["Base word", "Related forms"],
            rows: [
              ["centre", "central"],
              ["circle", "circular"],
              ["danger", "dangerous"],
              ["deep", "deeply · depth"],
              ["destroy", "destruction · destructive"],
              ["fog", "foggy"],
              ["garden", "gardener · gardening"],
              ["invade", "invasion · invader"],
              ["nature", "natural · naturally"],
              ["pollute", "pollution · polluted"],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Type", "Examples"],
            rows: [
              [
                "Adjectives",
                "afraid of · aware of · enthusiastic about · serious about · short of",
              ],
              [
                "Verbs",
                "escape from · prevent someone from · save something from · think about · worry about",
              ],
              ["Nouns", "damage to · an increase in"],
            ],
          },
        ],
      },
      {
        id: "d1-u36-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 36 · Practice",
        blocks: [],
        workbookLetters: "ABCDEFG",
      },
    ],
  },
  {
    key: "R12",
    kind: "Review",
    name: "Review 12",
    chapters: [
      {
        id: "d1-r12-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 12",
        blocks: [
          {
            type: "lead",
            text: "Review direct and indirect objects, wish, and nature and environment vocabulary from Units 34–36.",
          },
        ],
      },
      {
        id: "d1-r12-mixed",
        label: "Workbook practice",
        minutes: 25,
        title: "Review 12 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDE",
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
        title: "Unit 37 · -ing and infinitive",
        blocks: [
          {
            type: "lead",
            text: "Different verbs take an -ing form, a full infinitive, or an object followed by an infinitive.",
          },
        ],
      },
      {
        id: "d1-u37-forms",
        label: "Verb patterns",
        minutes: 9,
        title: "-ing and infinitive · Verb patterns",
        blocks: [
          {
            type: "table",
            caption: "Common patterns",
            headers: ["Pattern", "Examples"],
            rows: [
              ["verb + -ing", "enjoy · avoid · finish · suggest · give up"],
              ["verb + to-infinitive", "decide · hope · manage · promise · refuse"],
              ["verb + object + infinitive", "want me to tell · let him go · make them laugh"],
              [
                "Both forms; meaning changes",
                "remember doing/to do · stop doing/to do · try doing/to do",
              ],
            ],
          },
          {
            type: "p",
            text: "Use -ing after a preposition, including phrases ending in to: look forward to hearing from you. Use -ing as the subject of a sentence. Make is followed by a bare infinitive in the active, but by a full infinitive in the passive.",
          },
        ],
      },
      {
        id: "d1-u37-practice",
        label: "Workbook practice",
        minutes: 20,
        title: "Unit 37 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDEF",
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
        title: "Unit 38 · Both, either, neither, so, nor",
        blocks: [
          {
            type: "lead",
            text: "Use paired conjunctions and short agreement responses to connect ideas.",
          },
        ],
      },
      {
        id: "d1-u38-forms",
        label: "Paired forms",
        minutes: 8,
        title: "Both, either, neither, so, nor · Forms",
        blocks: [
          {
            type: "table",
            caption: "Paired structures",
            headers: ["Use", "Pattern", "Example"],
            rows: [
              ["Two positive things", "both … and", "Both Adam and Vicky were kind."],
              ["A choice", "either … or", "You can either call or write."],
              [
                "Two negative things",
                "neither … nor",
                "Neither the time nor the energy is available.",
              ],
              ["Agree with a positive", "so + auxiliary + subject", "‘I like it.’ ‘So do I.’"],
              [
                "Agree with a negative",
                "nor + auxiliary + subject",
                "‘I don't like it.’ ‘Nor do I.’",
              ],
            ],
          },
          {
            type: "p",
            text: "Use of before a pronoun: both of them, either of us, neither of you. Match the auxiliary in so/nor responses to the original statement.",
          },
        ],
      },
      {
        id: "d1-u38-practice",
        label: "Workbook practice",
        minutes: 20,
        title: "Unit 38 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDEF",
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
        minutes: 12,
        title: "Unit 39 · Laughing and crying",
        blocks: [
          {
            type: "lead",
            text: "Describe feelings, reactions, personality and the way people behave.",
          },
          {
            type: "goals",
            items: [
              "Learn topic words for feelings, behaviour and personality.",
              "Use phrasal verbs, prepositional phrases, word families and word patterns accurately.",
            ],
          },
          {
            type: "table",
            caption: "Topic vocabulary",
            headers: ["Words", "Words", "Words"],
            rows: [
              ["amusing (adj)", "embarrassing (adj)", "react (v)"],
              ["annoy (v)", "emotion (n)", "regret (v, n)"],
              ["attitude (n)", "enthusiastic (adj)", "ridiculous (adj)"],
              ["bad-tempered (adj)", "feeling (n)", "romantic (adj)"],
              ["behave (v)", "glad (adj)", "rude (adj)"],
              ["bully (v, n)", "hurt (v, adj)", "sense of humour (n phr)"],
              ["calm (adj)", "miserable (adj)", "shy (adj)"],
              ["celebrate (v)", "naughty (adj)", "stress (n)"],
              ["character (n)", "noisy (adj)", "tell a joke (v phr)"],
              ["depressed (adj)", "polite (adj)", "upset (v, adj)"],
            ],
          },
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["calm down", "become / make calmer"],
              ["cheer up", "become / make happier"],
              ["come on", "be quicker"],
              ["go on", "continue happening or doing something"],
              ["hang on", "wait"],
              ["run away (from)", "escape by running"],
              ["shut up", "stop talking / stop making a noise"],
              ["speak up", "talk more loudly so someone can hear you"],
            ],
          },
          {
            type: "p",
            text: "Prepositional phrases: at first · at least · at times · in secret · in spite of · in tears.",
          },
          {
            type: "table",
            caption: "Word formation",
            headers: ["Base word", "Related forms"],
            rows: [
              ["bore", "boring · bored"],
              ["comedy", "comedian"],
              ["emotion", "emotional"],
              ["energy", "energetic"],
              ["excite", "excitement · exciting · excited"],
              ["feel", "felt · feeling(s)"],
              ["happy", "unhappy · (un)happiness"],
              ["hate", "hatred"],
              ["noise", "noisy · noisily"],
              ["sympathy", "sympathise · sympathetic"],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Type", "Examples"],
            rows: [
              [
                "Adjectives",
                "ashamed of · embarrassed about · frightened of · happy about/with · nervous about · scared of · sorry about/for · surprised at/by · tired of",
              ],
              ["Verbs", "congratulate someone on · laugh at"],
              ["Nouns", "a joke about"],
            ],
          },
        ],
      },
      {
        id: "d1-u39-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 39 · Practice",
        blocks: [],
        workbookLetters: "ABCDEFGH",
      },
    ],
  },
  {
    key: "R13",
    kind: "Review",
    name: "Review 13",
    chapters: [
      {
        id: "d1-r13-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 13",
        blocks: [{ type: "lead", text: "Review grammar and vocabulary from Units 37–39." }],
      },
      {
        id: "d1-r13-mixed",
        label: "Workbook practice",
        minutes: 25,
        title: "Review 13 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDE",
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
        title: "Unit 40 · Connectives",
        blocks: [
          {
            type: "lead",
            text: "Use time clauses, contrast linkers and unless to connect ideas clearly.",
          },
        ],
      },
      {
        id: "d1-u40-forms",
        label: "Time and contrast",
        minutes: 8,
        title: "Connectives · Forms",
        blocks: [
          {
            type: "table",
            caption: "Connectives",
            headers: ["Meaning", "Form", "Example"],
            rows: [
              [
                "Future time clause",
                "present simple after when, until, before, after, while, as soon as",
                "I'll call when I get home.",
              ],
              ["Contrast", "although + clause", "Although it rained, we went out."],
              [
                "Contrast",
                "despite / in spite of + noun or -ing",
                "Despite the rain, we went out.",
              ],
              ["Contrast", "however + clause", "It was raining. However, we went out."],
              ["Condition", "unless = if … not", "Unless you hurry, we'll be late."],
            ],
          },
        ],
      },
      {
        id: "d1-u40-practice",
        label: "Workbook practice",
        minutes: 20,
        title: "Unit 40 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDEF",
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
        title: "Unit 41 · The causative",
        blocks: [
          {
            type: "lead",
            text: "Use have or get something done when you arrange for someone else to do a service for you.",
          },
        ],
      },
      {
        id: "d1-u41-forms",
        label: "Causative forms",
        minutes: 8,
        title: "The causative · Forms",
        blocks: [
          {
            type: "table",
            caption: "Have something done",
            headers: ["Tense", "Example"],
            rows: [
              ["Present simple", "She has her car cleaned."],
              ["Present continuous", "She's having the tyres checked."],
              ["Present perfect", "She's had the windscreen replaced."],
              ["Past simple", "She had the car filled up."],
              ["Modal", "She will have an alarm fitted."],
              ["Infinitive / -ing", "to have a radio installed · having the car cleaned"],
            ],
          },
          {
            type: "p",
            text: "Form: subject + have/get in the correct form + object + past participle. Get is more informal. The object comes before the past participle, including in questions.",
          },
        ],
        workbookLetters: "A",
      },
      {
        id: "d1-u41-practice",
        label: "Workbook practice",
        minutes: 20,
        title: "Unit 41 · Workbook practice",
        blocks: [],
        workbookLetters: "BCDE",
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
        minutes: 12,
        title: "Unit 42 · Problems and solutions",
        blocks: [
          {
            type: "lead",
            text: "Talk about problems, opinions, solutions and everyday actions.",
          },
          {
            type: "goals",
            items: [
              "Learn topic words for problems, opinions and solutions.",
              "Use phrasal verbs, prepositional phrases, word families and word patterns accurately.",
            ],
          },
          {
            type: "table",
            caption: "Topic vocabulary",
            headers: ["Words", "Words", "Words"],
            rows: [
              ["accident (n)", "encourage (v)", "purpose (n)"],
              ["assume (v)", "get rid of (v phr)", "refuse (v)"],
              ["cause (v, n)", "gossip (v, n)", "result (v, n)"],
              ["claim (v)", "ideal (adj)", "rumour (n)"],
              ["complain (v)", "insult (v, n)", "sensible (adj)"],
              ["convince (v)", "investigate (v)", "serious (adj)"],
              ["criticise (v)", "negative (adj)", "spare (adj)"],
              ["deny (v)", "positive (adj)", "theory (n)"],
              ["discussion (n)", "praise (v, n)", "thought (n)"],
              ["doubt (v, n)", "pretend (v)", "warn (v)"],
            ],
          },
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["hang up", "put clothes in a wardrobe, etc."],
              ["pick up", "lift something from the floor, a table, etc."],
              ["put back", "return something to where it was"],
              ["run out (of)", "not have any left"],
              ["share out", "give a part of something to a group of people"],
              ["sort out", "solve a problem"],
              ["watch out", "be careful"],
              ["work out", "find the solution to a problem, etc."],
            ],
          },
          {
            type: "p",
            text: "Prepositional phrases: by accident / mistake · in a mess · in danger (of) · in my view · in trouble · under pressure.",
          },
          {
            type: "table",
            caption: "Word formation",
            headers: ["Base word", "Related forms"],
            rows: [
              ["advice", "advise · adviser"],
              ["confuse", "confused · confusion"],
              ["except", "exception"],
              ["help", "(un)helpful · helpless"],
              ["luck", "(un)lucky · (un)luckily"],
              ["prefer", "preference · preferable"],
              ["recommend", "recommendation"],
              ["refuse", "refusal"],
              ["solve", "solution"],
              ["suggest", "suggestion"],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Type", "Examples"],
            rows: [
              ["Adjectives", "sure about/of"],
              [
                "Verbs",
                "advise against · agree (with someone) about · approve of · believe in · deal with · happen to · hide something from someone · insist on · rely on",
              ],
              ["Nouns", "an advantage of · a solution to"],
            ],
          },
        ],
      },
      {
        id: "d1-u42-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 42 · Practice",
        blocks: [],
        workbookLetters: "ABCDEFGH",
      },
    ],
  },
  {
    key: "R14",
    kind: "Review",
    name: "Review 14",
    chapters: [
      {
        id: "d1-r14-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 14",
        blocks: [
          {
            type: "lead",
            text: "Review connectives, the causative and problems and solutions vocabulary from Units 40–42.",
          },
        ],
      },
      {
        id: "d1-r14-mixed",
        label: "Workbook practice",
        minutes: 25,
        title: "Review 14 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDE",
      },
    ],
  },
];

/** Destination B1 content beyond the generated Units 7–10 and Reviews 1–3 data. */
export const UNITS_LATER: readonly UnitSpec[] = [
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
        minutes: 12,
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
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["bring up", "take care of a child until he or she becomes an adult"],
              ["fall out (with)", "have an argument with someone and stop being friends"],
              ["get on (with)", "have a good relationship (with)"],
              ["go out with", "be the boyfriend / girlfriend of"],
              ["grow up", "become older (for children)"],
              ["let down", "disappoint"],
              ["look after", "take care of"],
              ["split up", "end a relationship"],
            ],
          },
          {
            type: "p",
            text: "Prepositional phrases: by yourself · in common (with) · in contact (with) · in love (with) · on purpose · on your own.",
          },
          {
            type: "table",
            caption: "Word formation",
            headers: ["Base word", "Related forms"],
            rows: [
              ["able", "ability · disabled · unable"],
              ["admire", "admiration"],
              ["care", "careful · careless"],
              ["confident", "confidence"],
              ["forgive", "forgave · forgiven · forgiveness"],
              ["honest", "dishonest · honesty"],
              ["introduce", "introduction"],
              ["lie", "liar · lying"],
              ["person", "personality · personal"],
              ["relate", "relative · relation · relationship"],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Type", "Examples"],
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
      },
      {
        id: "d1-u12-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 12 · Practice",
        blocks: [],
        workbookLetters: "ABCDEFGHI",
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
            text: "Review the passive, friends and relations vocabulary, phrasal verbs, word formation and word patterns from Units 10–12.",
          },
          {
            type: "goals",
            items: [
              "Recall the language from Units 10–12.",
              "Complete the mixed review and check your answers against the key.",
            ],
          },
        ],
      },
      {
        id: "d1-r4-mixed",
        label: "Workbook practice",
        minutes: 25,
        title: "Review 4 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDE",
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
        title: "Unit 13 · Countable and uncountable nouns",
        blocks: [
          {
            type: "lead",
            text: "Countable nouns have singular and plural forms. Uncountable nouns have no plural form and take a singular verb.",
          },
          {
            type: "goals",
            items: [
              "Choose determiners that agree with countable and uncountable nouns.",
              "Use countable and uncountable meanings of nouns such as paper correctly.",
            ],
          },
        ],
      },
      {
        id: "d1-u13-countable",
        label: "Countable nouns",
        minutes: 7,
        title: "Countable nouns",
        blocks: [
          {
            type: "p",
            text: "Countable nouns have a singular and a plural form and take a singular or plural verb.",
          },
          {
            type: "table",
            caption: "Countable nouns",
            headers: ["Singular", "Plural", "Example"],
            rows: [
              ["shop", "shops", "There are over 100 shops in the new shopping centre."],
              ["baby", "babies", "They've got some great toys for babies."],
              ["dish", "dishes", "We need to get some new dishes for this evening."],
              ["child", "children", "one child, two children"],
              ["person", "people", "one person, two people"],
              ["foot", "feet", "one foot, two feet"],
              ["tooth", "teeth", "one tooth, two teeth"],
              ["man / woman", "men / women", "one man, two men; one woman, two women"],
            ],
          },
          {
            type: "table",
            caption: "Words used with countable nouns",
            headers: ["Determiners", "Examples"],
            rows: [
              ["a, an", "a shop; an apple"],
              ["a few, many", "a few shops; many shops"],
              ["one, two, etc.", "one shop; two shops"],
            ],
          },
        ],
      },
      {
        id: "d1-u13-uncountable",
        label: "Uncountable nouns",
        minutes: 8,
        title: "Uncountable nouns",
        blocks: [
          {
            type: "p",
            text: "Uncountable nouns do not have a plural form and take a singular verb, even when they end in -s.",
          },
          {
            type: "table",
            caption: "Uncountable nouns and determiners",
            headers: ["Noun group", "Examples"],
            rows: [
              [
                "Uncountable nouns",
                "advice, bread, fruit, furniture, hair, homework, information, money, news, paper, rice, work",
              ],
              ["Used with uncountable nouns", "a little · a bit of · much · a piece of"],
              [
                "Used with both uncountable and plural countable nouns",
                "a lot of · lots of · some · the",
              ],
              ["Used in questions and negative sentences", "any"],
            ],
          },
          {
            type: "ul",
            items: [
              "Clothes and jeans are plural nouns and take a plural verb.",
              "Paper is uncountable when it means material for writing, but a paper can mean a newspaper.",
            ],
          },
        ],
      },
      {
        id: "d1-u13-practice",
        label: "Workbook practice",
        minutes: 20,
        title: "Unit 13 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDEF",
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
        title: "Unit 14 · Articles",
        blocks: [
          {
            type: "lead",
            text: "Use a/an for a non-specific singular countable noun, the for a specific noun, and no article for general plural or uncountable nouns.",
          },
          {
            type: "goals",
            items: [
              "Choose a, an, the or no article.",
              "Apply article rules to places, activities, time expressions and groups of people.",
            ],
          },
        ],
      },
      {
        id: "d1-u14-uses",
        label: "Article use",
        minutes: 9,
        title: "Articles · Use",
        blocks: [
          {
            type: "table",
            caption: "Articles",
            headers: ["Article", "Use", "Example"],
            rows: [
              ["a", "A non-specific singular countable noun", "I need to get a new coat."],
              ["an", "Before a vowel sound", "an expensive dress"],
              [
                "the",
                "A specific singular or plural countable noun",
                "the new shopping centre; the books I ordered",
              ],
              ["the", "A specific uncountable noun", "the money"],
              [
                "No article",
                "General plural countable or uncountable nouns",
                "Prices have gone up. Fresh fruit is good for you.",
              ],
            ],
          },
          {
            type: "table",
            caption: "Special rules",
            headers: ["Context", "Use the", "Use no article"],
            rows: [
              [
                "Places",
                "the Atlantic, the Amazon, the USA, the UK, the theatre, the Earth, the environment",
                "Moscow, France, Europe, Baker Street, Mars",
              ],
              [
                "Activities",
                "have a job; play the piano; the media",
                "go to work/school; go shopping; play tennis; listen to music; on TV",
              ],
              [
                "Time",
                "in the morning; on the 20th of March; in the 1950s",
                "Thursday; May; 2009; at night",
              ],
              [
                "People",
                "the King; the Prime Minister; the army; the Germans",
                "become king; speak English; he's English",
              ],
            ],
          },
        ],
        workbookLetters: "ABCDEF",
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
        minutes: 12,
        title: "Unit 15 · Buying and selling",
        blocks: [
          {
            type: "lead",
            text: "Learn the vocabulary and patterns used when buying, selling, saving and spending money.",
          },
          {
            type: "goals",
            items: [
              "Use topic words and phrasal verbs for shopping and business.",
              "Learn prepositional phrases, word families and word patterns.",
            ],
          },
          {
            type: "table",
            caption: "Topic vocabulary",
            headers: ["Words", "Words", "Words"],
            rows: [
              ["advertisement (n)", "demand (v)", "property (n)"],
              ["afford (v)", "export (v)", "purchase (v, n)"],
              ["bargain (n)", "fee (n)", "receipt (n)"],
              ["brand (n)", "fortune (n)", "require (v)"],
              ["catalogue (n)", "import (v)", "sale (n)"],
              ["change (n)", "invest (v)", "save (v)"],
              ["coin (n)", "obtain (v)", "select (v)"],
              ["cost (v, n)", "owe (v)", "supply (v, n)"],
              ["customer (n)", "own (v)", "variety (n)"],
              ["debt (n)", "profit (n)", "waste (v, n)"],
            ],
          },
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["add up", "find the total of"],
              ["come back (from)", "return (from)"],
              ["give away", "give something free of charge"],
              ["hurry up", "do something more quickly"],
              ["pay back", "return money (to someone)"],
              ["save up (for)", "save money (for a specific purpose)"],
              ["take back", "return something to the place it came from"],
              ["take down", "remove (from a high place)"],
            ],
          },
          {
            type: "p",
            text: "Prepositional phrases: by credit card / cheque · for rent · for sale · in cash · in debt · in good / bad condition.",
          },
          {
            type: "table",
            caption: "Word formation",
            headers: ["Base word", "Related forms"],
            rows: [
              ["add", "addition"],
              ["afford", "affordable"],
              ["compare", "comparison"],
              ["decide", "decision"],
              ["expense", "(in)expensive"],
              ["judge", "judgement"],
              ["serve", "service · servant"],
              ["true", "truth · untrue · truthful"],
              ["use", "useful · useless"],
              ["value", "valuable"],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Type", "Examples"],
            rows: [
              ["Adjectives", "wrong about / with"],
              [
                "Verbs",
                "belong to · borrow something from · buy something from · choose between · decide on · lend something to · pay for · spend something on",
              ],
              ["Nouns", "an advert(isement) for · compare something to / with"],
            ],
          },
        ],
      },
      {
        id: "d1-u15-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 15 · Practice",
        blocks: [],
        workbookLetters: "ABCDEFGH",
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
            text: "Review countable and uncountable nouns, articles and buying-and-selling vocabulary from Units 13–15.",
          },
          {
            type: "goals",
            items: [
              "Recall the language from Units 13–15.",
              "Complete the mixed review and check your answers against the key.",
            ],
          },
        ],
      },
      {
        id: "d1-r5-mixed",
        label: "Workbook practice",
        minutes: 25,
        title: "Review 5 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDEF",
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
        title: "Unit 16 · Pronouns and possessive determiners",
        blocks: [
          {
            type: "lead",
            text: "Choose subject and object pronouns, possessive forms and reflexive pronouns.",
          },
          {
            type: "goals",
            items: [
              "Use pronouns to avoid repeating nouns.",
              "Choose possessive determiners, possessive pronouns and reflexive pronouns correctly.",
            ],
          },
        ],
      },
      {
        id: "d1-u16-forms",
        label: "Pronoun forms",
        minutes: 7,
        title: "Pronouns and possessive determiners · Forms",
        blocks: [
          {
            type: "table",
            caption: "Pronoun forms",
            headers: [
              "Subject",
              "Object",
              "Possessive determiner",
              "Possessive pronoun",
              "Reflexive",
            ],
            rows: [
              ["I", "me", "my", "mine", "myself"],
              ["you", "you", "your", "yours", "yourself/yourselves"],
              ["he", "him", "his", "his", "himself"],
              ["she", "her", "her", "hers", "herself"],
              ["it", "it", "its", "—", "itself"],
              ["we", "us", "our", "ours", "ourselves"],
              ["they", "them", "their", "theirs", "themselves"],
            ],
          },
          {
            type: "p",
            text: "Use a possessive determiner before a noun (my book); use a possessive pronoun without a noun (The book is mine). Reflexive pronouns refer back to the subject.",
          },
        ],
        workbookLetters: "ABCDEF",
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
        title: "Unit 17 · Relative clauses",
        blocks: [
          {
            type: "lead",
            text: "Use relative clauses to identify people and things or add extra information.",
          },
          {
            type: "goals",
            items: [
              "Choose who, which, where or whose.",
              "Punctuate defining and non-defining relative clauses correctly.",
            ],
          },
        ],
      },
      {
        id: "d1-u17-clauses",
        label: "Relative clauses",
        minutes: 8,
        title: "Relative clauses · Forms and punctuation",
        blocks: [
          {
            type: "table",
            caption: "Relative pronouns",
            headers: ["Use", "Relative word", "Example"],
            rows: [
              ["People", "who", "The girl who lives next door is friendly."],
              ["Things and animals", "which", "The book which you lent me is great."],
              ["Places", "where", "This is the café where we met."],
              ["Possession", "whose", "I know a boy whose dad is a pilot."],
            ],
          },
          {
            type: "p",
            text: "Defining clauses identify which person or thing we mean and have no commas. Non-defining clauses add extra information and use commas. We can use that instead of who or which in defining clauses.",
          },
        ],
        workbookLetters: "ABCDEF",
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
        minutes: 12,
        title: "Unit 18 · Inventions and discoveries",
        blocks: [
          {
            type: "lead",
            text: "Learn vocabulary for science and technology, common phrasal verbs and word patterns.",
          },
          {
            type: "goals",
            items: [
              "Use topic vocabulary and phrasal verbs in context.",
              "Build word families and learn adjective, verb and noun patterns.",
            ],
          },
          {
            type: "table",
            caption: "Topic vocabulary",
            headers: ["Words", "Words", "Words"],
            rows: [
              ["artificial (adj)", "experiment (v, n)", "operate (v)"],
              ["automatic (adj)", "gadget (n)", "plastic (n, adj)"],
              ["complicated (adj)", "hardware (n)", "program (v, n)"],
              ["decrease (v, n)", "invent (v)", "research (n)"],
              ["digital (adj)", "involve (v)", "run (v)"],
              ["discover (v)", "laboratory (n)", "screen (n)"],
              ["effect (n)", "lack (v, n)", "software (n)"],
              ["equipment (n)", "laptop (n)", "sudden (adj)"],
              ["estimate (v)", "maximum (adj)", "technology (n)"],
              ["exact (adj)", "minimum (adj)", "unique (adj)"],
            ],
          },
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["break down", "stop working (for a machine, etc.)"],
              ["come across", "find something by chance"],
              ["find out", "discover information, etc."],
              ["make up", "invent an explanation, excuse, etc."],
              ["pull off", "break by pulling"],
              ["throw away", "put something in a rubbish bin"],
              ["turn off", "stop a machine working"],
              ["turn on", "start a machine working"],
            ],
          },
          {
            type: "p",
            text: "Prepositional phrases: at last · by chance · in my opinion · in the end · in the future · out of order.",
          },
          {
            type: "table",
            caption: "Word formation",
            headers: ["Base word", "Related forms"],
            rows: [
              ["boil", "boiler · boiling"],
              ["chemist", "chemical · chemistry"],
              ["conclude", "conclusion"],
              ["examine", "exam(ination) · examiner"],
              ["fascinate", "fascination · fascinating"],
              ["history", "historic · historian"],
              ["identical", "identically"],
              ["long", "length"],
              ["measure", "measurement"],
              ["science", "scientist"],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Type", "Examples"],
            rows: [
              ["Adjectives", "different from/to · full of"],
              [
                "Verbs",
                "begin something with · connect something to/with · disconnect something from · fill something with · result in",
              ],
              [
                "Nouns",
                "a difference between · an idea about · a number of · a reason for · a type of",
              ],
            ],
          },
        ],
      },
      {
        id: "d1-u18-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 18 · Practice",
        blocks: [],
        workbookLetters: "ABCDEFGH",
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
            text: "Review pronouns, relative clauses, inventions and discoveries vocabulary from Units 16–18.",
          },
          {
            type: "goals",
            items: [
              "Recall key language from Units 16–18.",
              "Complete the mixed review and check your answers against the key.",
            ],
          },
        ],
      },
      {
        id: "d1-r6-mixed",
        label: "Workbook practice",
        minutes: 25,
        title: "Review 6 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDE",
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
        title: "Unit 19 · Modals 1: ability, permission, advice",
        blocks: [
          { type: "lead", text: "Use modal verbs to talk about ability, permission and advice." },
          {
            type: "goals",
            items: [
              "Form modal verbs and questions correctly.",
              "Choose can, could, be able to, may, should and ought to for the right meaning.",
            ],
          },
        ],
      },
      {
        id: "d1-u19-modals",
        label: "Modal verbs",
        minutes: 9,
        title: "Modals 1 · Forms and uses",
        blocks: [
          {
            type: "table",
            caption: "Ability, permission and advice",
            headers: ["Meaning", "Forms", "Example"],
            rows: [
              [
                "Ability",
                "can (present); could (past); be able to (other tenses)",
                "She can swim. She'll be able to drive next year.",
              ],
              ["Permission", "can, could, may", "May I leave early?"],
              ["Advice", "should, ought to", "You should talk to your teacher."],
            ],
          },
          {
            type: "p",
            text: "A modal is followed by the bare infinitive. Make questions by putting the modal before the subject. Use a modal plus be plus a past participle to form a passive: The form should be signed.",
          },
        ],
        workbookLetters: "ABCDEF",
      },
    ],
  },
  {
    key: 20,
    kind: "Grammar",
    name: "Modals 2: obligation, probability, possibility",
    chapters: [
      {
        id: "d1-u20-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 20 · Modals 2: obligation, probability, possibility",
        blocks: [
          {
            type: "lead",
            text: "Use modal verbs and semi-modals to express obligation, probability and possibility.",
          },
          {
            type: "goals",
            items: [
              "Distinguish mustn’t from don’t have to.",
              "Choose a modal that matches the strength of your evidence or prediction.",
            ],
          },
        ],
      },
      {
        id: "d1-u20-modals",
        label: "Obligation and probability",
        minutes: 9,
        title: "Modals 2 · Obligation, probability and possibility",
        blocks: [
          {
            type: "table",
            caption: "Obligation",
            headers: ["Meaning", "Forms", "Example"],
            rows: [
              ["Present/future obligation", "must, have to, need to", "You have to press ‘send’."],
              [
                "No present/future obligation",
                "don’t have to, don’t need to, needn’t",
                "You don’t have to pay.",
              ],
              ["Past obligation", "had to", "Sam had to buy more stamps."],
              [
                "No past obligation",
                "didn’t have to, didn’t need to",
                "I didn’t have to use Italian.",
              ],
            ],
          },
          {
            type: "table",
            caption: "Probability and possibility",
            headers: ["Meaning", "Forms", "Example"],
            rows: [
              ["Strong probability", "must", "The phone is ringing; it must be Simon."],
              [
                "Strong negative probability",
                "can’t, couldn’t",
                "This can’t be from Japan; it has a French stamp.",
              ],
              ["Probable", "should, ought to", "We should hear from Cheryl this weekend."],
              ["Possible", "could, may, might", "It might be Polish."],
            ],
          },
          {
            type: "p",
            text: "We often use must, can’t and couldn’t for a conclusion based on evidence. Use mustn’t for prohibition, not for something that is unnecessary.",
          },
        ],
        workbookLetters: "ABCDE",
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
        minutes: 12,
        title: "Unit 21 · Sending and receiving",
        blocks: [
          {
            type: "lead",
            text: "Build vocabulary for communication, media and technology.",
          },
          {
            type: "goals",
            items: [
              "Use topic vocabulary and communication phrasal verbs.",
              "Learn common word forms and patterns.",
            ],
          },
          {
            type: "table",
            caption: "Topic vocabulary",
            headers: ["Words", "Words", "Words"],
            rows: [
              ["accent (n)", "informal (adj)", "publish (v)"],
              ["announcement (n)", "Internet (n)", "report (v, n)"],
              ["broadcast (v, n)", "interrupt (v)", "request (v, n)"],
              ["channel (n)", "link (v, n)", "ring (v)"],
              ["clear (adj)", "media (n)", "signal (n)"],
              ["click (v)", "mobile phone (n phr)", "swear (v)"],
              ["contact (v, n)", "online (adj, adv)", "type (v)"],
              ["file (n)", "pause (v, n)", "viewer (n)"],
              ["formal (adj)", "persuade (v)", "website (n)"],
              ["image (n)", "pronounce (v)", "whisper (v, n)"],
            ],
          },
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["call back", "ring again"],
              ["come out", "be published"],
              ["cut off", "disconnect (phone, electricity, etc.)"],
              ["fill in", "add information in the spaces on a form, etc."],
              ["hang up", "put the receiver down to end a phone call"],
              ["log off", "disconnect from the Internet / a website"],
              ["log on (to)", "connect to the Internet / a website"],
              ["print out", "make a paper copy of something on a computer"],
            ],
          },
          {
            type: "p",
            text: "Prepositional phrases: by e-mail / phone / letter · on the Internet · on the news · on the phone · on the radio · on TV.",
          },
          {
            type: "table",
            caption: "Word formation",
            headers: ["Base word", "Related forms"],
            rows: [
              ["certain", "certainly · certainty"],
              ["communicate", "communication"],
              ["connect", "connection · disconnect"],
              ["deliver", "delivery"],
              ["express", "expression · expressive"],
              ["inform", "informative · information"],
              ["predict", "prediction · (un)predictable"],
              ["secret", "secretly · secrecy"],
              ["speak", "spoke · spoken · speaker · speech"],
              ["translate", "translation · translator"],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Type", "Examples"],
            rows: [
              [
                "Verbs",
                "comment on · communicate with · glance at · receive something from · reply to · send something to someone · talk (to someone) about · tell someone about · translate (from something) into · write (to someone) about",
              ],
              ["Nouns", "information about · a letter (from someone) about"],
            ],
          },
        ],
      },
      {
        id: "d1-u21-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 21 · Practice",
        blocks: [],
        workbookLetters: "ABCDEFGH",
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
            text: "Review modals, communication vocabulary and word patterns from Units 19–21.",
          },
          {
            type: "goals",
            items: [
              "Recall language from Units 19–21.",
              "Complete the mixed review and check your score out of 50.",
            ],
          },
        ],
      },
      {
        id: "d1-r7-mixed",
        label: "Workbook practice",
        minutes: 25,
        title: "Review 7 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDE",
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
        title: "Unit 22 · Modals 3: the modal perfect",
        blocks: [
          {
            type: "lead",
            text: "Use modal verbs with the perfect infinitive to talk about past ability, criticism, probability, possibility and expectations.",
          },
          {
            type: "goals",
            items: [
              "Form modal + have + past participle.",
              "Choose a modal perfect form that conveys the intended meaning.",
            ],
          },
        ],
      },
      {
        id: "d1-u22-modal-perfect",
        label: "Modal perfect",
        minutes: 9,
        title: "The modal perfect · Form and uses",
        blocks: [
          {
            type: "table",
            caption: "Modal + perfect infinitive",
            headers: ["Use", "Forms", "Example"],
            rows: [
              [
                "Past opportunity not taken",
                "could have + past participle",
                "We could have gone, but we decided not to.",
              ],
              [
                "Past criticism",
                "should / ought to have + past participle",
                "You should have invited Carol.",
              ],
              [
                "Strong probability",
                "must have; can’t have",
                "They must have had a lovely holiday.",
              ],
              ["Possibility", "could / may / might have", "Helen might have found a new house."],
              [
                "Unmet expectation",
                "should / ought to have",
                "Jim should have arrived half an hour ago.",
              ],
            ],
          },
          {
            type: "p",
            text: "Use could + bare infinitive for general past ability. Use could have + past participle for an opportunity that existed but was not taken.",
          },
        ],
        workbookLetters: "ABCDEF",
      },
    ],
  },
  {
    key: 23,
    kind: "Grammar",
    name: "Questions, question tags, indirect questions",
    chapters: [
      {
        id: "d1-u23-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 23 · Questions, question tags and indirect questions",
        blocks: [
          {
            type: "lead",
            text: "Form questions and question tags, and ask questions politely using indirect word order.",
          },
          {
            type: "goals",
            items: [
              "Use the correct auxiliary and inversion in direct questions.",
              "Build matching question tags and keep normal word order in indirect questions.",
            ],
          },
        ],
      },
      {
        id: "d1-u23-questions",
        label: "Questions",
        minutes: 8,
        title: "Questions · Forms",
        blocks: [
          {
            type: "table",
            caption: "Question formation",
            headers: ["Sentence type", "Example"],
            rows: [
              ["Main verb in a simple tense", "Do you feel cold? · Did they go?"],
              ["Continuous/perfect tense", "Were they waiting? · Have you seen it?"],
              ["Be as main verb", "Am I late? · Were you all right?"],
              ["Modal verb", "Should I call the police?"],
              ["Object question with who/what", "Who did you tell?"],
            ],
          },
          {
            type: "p",
            text: "For a question about the object with who or what, use do as an auxiliary when needed. For a question about the subject, do not add do: Who told you?",
          },
        ],
        workbookLetters: "AB",
      },
      {
        id: "d1-u23-question-tags",
        label: "Question tags",
        minutes: 7,
        title: "Question tags · Forms",
        blocks: [
          {
            type: "p",
            text: "Use a question tag to ask someone to agree or to check whether something is true. A positive statement usually takes a negative tag; a negative statement usually takes a positive tag.",
          },
          {
            type: "table",
            caption: "Common tags",
            headers: ["Statement", "Tag"],
            rows: [
              ["Phil works here.", "doesn’t he?"],
              ["They didn’t leave.", "did they?"],
              ["You’re coming.", "aren’t you?"],
              ["They’ve gone.", "haven’t they?"],
              ["Jan should be here.", "shouldn’t she?"],
            ],
          },
        ],
        workbookLetters: "CD",
      },
      {
        id: "d1-u23-indirect-questions",
        label: "Indirect questions",
        minutes: 7,
        title: "Indirect questions · Normal word order",
        blocks: [
          {
            type: "p",
            text: "Use Can/Could you tell me…, Do you know… or I wonder if… to ask politely. In the clause after the phrase, use statement word order: Could you tell me where the bank is? Do you know if Alison lives there?",
          },
        ],
        workbookLetters: "EF",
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
        minutes: 12,
        title: "Unit 24 · People and daily life",
        blocks: [
          {
            type: "lead",
            text: "Learn vocabulary for communities and daily life, plus related phrasal verbs and word patterns.",
          },
          {
            type: "goals",
            items: [
              "Use topic words accurately.",
              "Learn phrasal verbs, prepositional phrases and word families.",
            ],
          },
          {
            type: "table",
            caption: "Topic vocabulary",
            headers: ["Words", "Words", "Words"],
            rows: [
              ["admit (v)", "habit (n)", "routine (n, adj)"],
              ["arrest (v)", "identity card (n phr)", "schedule (n)"],
              ["charity (n)", "illegal (adj)", "situation (n)"],
              ["commit (v)", "politics (n)", "social (adj)"],
              ["community (n)", "population (n)", "society (n)"],
              ["court (n)", "prison (n)", "steal (v)"],
              ["criminal (n, adj)", "protest (v, n)", "tradition (n)"],
              ["culture (n)", "resident (n)", "typical (adj)"],
              ["familiar (adj)", "responsible (adj)", "vote (v, n)"],
              ["government (n)", "rob (v)", "youth club (n phr)"],
            ],
          },
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["break in (to)", "enter illegally"],
              ["catch up (with)", "reach the same point / level as"],
              ["get away with", "escape punishment for"],
              ["get up", "leave your bed"],
              ["move in", "start living in a new house, etc."],
              ["put away", "return something to where it belongs"],
              ["wake up", "stop being asleep"],
              ["wash up", "wash plates, cups, cutlery, etc."],
            ],
          },
          {
            type: "p",
            text: "Prepositional phrases: against the law · at the age of · in public · in response to · in touch (with) · in your teens / twenties / etc.",
          },
          {
            type: "table",
            caption: "Word formation",
            headers: ["Base word", "Related forms"],
            rows: [
              ["agree", "agreement · disagree"],
              ["belief", "believe · (un)believable"],
              ["courage", "courageous"],
              ["elect", "election"],
              ["equal", "equality · unequal"],
              ["life", "live · alive"],
              ["nation", "nationality · (inter)national"],
              ["peace", "peaceful(ly)"],
              ["prison", "prisoner"],
              ["shoot", "shot · shooting"],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Type", "Examples"],
            rows: [
              ["Adjectives", "angry (with someone) about · guilty of"],
              [
                "Verbs",
                "accuse someone of · blame someone for · blame something on · criticise someone for · forget about · forgive someone for · invite someone to · punish someone for · share something with · smile at",
              ],
            ],
          },
        ],
      },
      {
        id: "d1-u24-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 24 · Practice",
        blocks: [],
        workbookLetters: "ABCDEFGH",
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
            text: "Review modal perfect forms, questions and people-and-daily-life vocabulary from Units 22–24.",
          },
          {
            type: "goals",
            items: [
              "Recall language from Units 22–24.",
              "Complete the mixed review and check your score out of 50.",
            ],
          },
        ],
      },
      {
        id: "d1-r8-mixed",
        label: "Workbook practice",
        minutes: 25,
        title: "Review 8 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDE",
      },
    ],
  },
  {
    key: 25,
    kind: "Grammar",
    name: "So and such, too and enough",
    chapters: [
      {
        id: "d1-u25-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 25 · So and such, too and enough",
        blocks: [
          {
            type: "lead",
            text: "Use so and such to describe results, and too and enough to describe amount or degree.",
          },
          {
            type: "goals",
            items: [
              "Choose the correct form before adjectives, adverbs and nouns.",
              "Use too for more than necessary and enough for the right amount.",
            ],
          },
        ],
      },
      {
        id: "d1-u25-forms",
        label: "So, such, too and enough",
        minutes: 8,
        title: "So and such, too and enough",
        blocks: [
          {
            type: "table",
            caption: "So and such show a result",
            headers: ["Pattern", "Example"],
            rows: [
              [
                "so + adjective/adverb + that",
                "Al is so good that he was made manager. · Al works so well that he was made manager.",
              ],
              ["so + many/much + noun + that", "Al sells so many cars that he was made manager."],
              [
                "such + a/an + adjective + singular noun + that",
                "Al is such a good worker that he was made manager.",
              ],
              [
                "such + adjective + plural noun + that",
                "Al gets such good results that he was made manager.",
              ],
              [
                "such + a lot of + noun + that",
                "Al makes such a lot of money that he was made manager.",
              ],
            ],
          },
          {
            type: "table",
            caption: "Too and enough describe degree or amount",
            headers: ["Pattern", "Example"],
            rows: [
              ["too + adjective/adverb (+ infinitive)", "It's too cold to work in the garden."],
              [
                "adjective/adverb + enough (+ infinitive)",
                "Carol isn't patient enough to work as a teacher.",
              ],
              ["too many/much + noun", "Jonty works too many hours to have any hobbies."],
              ["enough + noun", "We don't have enough money to pay our bills."],
            ],
          },
          {
            type: "p",
            text: "Too describes a negative excess; it does not mean very. Enough comes after an adjective but before a noun. Both too and enough can be followed by for.",
          },
        ],
        workbookLetters: "ABCDEF",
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
        title: "Unit 26 · Comparatives and superlatives",
        blocks: [
          {
            type: "lead",
            text: "Compare people, things and actions using comparative and superlative adjectives and adverbs.",
          },
          {
            type: "goals",
            items: [
              "Form regular and irregular comparisons.",
              "Use than with comparatives and usually the with superlatives.",
            ],
          },
        ],
      },
      {
        id: "d1-u26-comparatives",
        label: "Comparatives",
        minutes: 8,
        title: "Comparatives",
        blocks: [
          {
            type: "table",
            caption: "Forming comparatives",
            headers: ["Word", "Rule", "Example"],
            rows: [
              ["One-syllable adjective", "+ -er", "hard → harder"],
              ["Ending in -e", "+ -r", "late → later"],
              ["Vowel + consonant ending", "Double final letter + -er", "big → bigger"],
              ["Two syllables ending in -y", "-y → -ier", "pretty → prettier"],
              ["Longer adjective", "more/less + adjective", "more/less interesting"],
              [
                "Irregular adjective",
                "good → better · bad → worse · little → less · far → farther/further",
                "many/much → more",
              ],
              ["Adverbs", "Usually more/less + adverb", "carefully → more/less carefully"],
              [
                "Irregular adverbs",
                "well → better · badly → worse · early → earlier · fast → faster",
                "near → nearer · far → farther/further",
              ],
            ],
          },
          {
            type: "p",
            text: "Comparatives are often followed by than: My working day is longer than it used to be.",
          },
        ],
        workbookLetters: "ABC",
      },
      {
        id: "d1-u26-superlatives",
        label: "Superlatives",
        minutes: 8,
        title: "Superlatives",
        blocks: [
          {
            type: "table",
            caption: "Forming superlatives",
            headers: ["Word", "Rule", "Example"],
            rows: [
              ["One-syllable adjective", "+ -est", "hard → hardest"],
              ["Ending in -e", "+ -st", "late → latest"],
              ["Vowel + consonant ending", "Double final letter + -est", "big → biggest"],
              ["Two syllables ending in -y", "-y → -iest", "pretty → prettiest"],
              ["Longer adjective", "most/least + adjective", "most/least interesting"],
              [
                "Irregular adjective",
                "good → best · bad → worst · little → least · far → farthest/furthest",
                "many/much → most",
              ],
              ["Adverbs", "Usually most/least + adverb", "carefully → most/least carefully"],
              [
                "Irregular adverbs",
                "well → best · badly → worst · early → earliest · near → nearest",
                "fast → fastest · far → farthest/furthest",
              ],
            ],
          },
          {
            type: "p",
            text: "We usually use the before a superlative: Today was the worst day since I started working there.",
          },
        ],
        workbookLetters: "DEF",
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
        minutes: 12,
        title: "Unit 27 · Working and earning",
        blocks: [
          {
            type: "lead",
            text: "Learn vocabulary for jobs, careers, money and the workplace.",
          },
          {
            type: "goals",
            items: [
              "Use topic words, phrasal verbs and prepositional phrases about work.",
              "Form related words and use common word patterns.",
            ],
          },
          {
            type: "table",
            caption: "Topic vocabulary",
            headers: ["Words", "Words", "Words"],
            rows: [
              ["ambition (n)", "earn (v)", "poverty (n)"],
              ["application (n)", "fame (n)", "pressure (n)"],
              ["bank account (n phr)", "goal (n)", "previous (adj)"],
              ["boss (n)", "impress (v)", "profession (n)"],
              ["career (n)", "income (n)", "retire (v)"],
              ["colleague (n)", "industry (n)", "salary (n)"],
              ["company (n)", "interview (v, n)", "staff (n)"],
              ["contract (n)", "leader (n)", "strike (n)"],
              ["department (n)", "manager (n)", "tax (v, n)"],
              ["deserve (v)", "pension (n)", "wealthy (adj)"],
            ],
          },
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["call off", "cancel"],
              ["give back", "return something you have taken / borrowed"],
              ["go on", "happen"],
              ["put off", "delay to a later time"],
              ["set up", "start (a business, organisation, etc.)"],
              ["stay up", "go to bed late"],
              ["take away", "remove"],
              ["take over", "take control of (a business, etc.)"],
            ],
          },
          {
            type: "p",
            text: "Prepositional phrases: at the moment · in charge (of) · on business · on strike · on time · on / off duty.",
          },
          {
            type: "table",
            caption: "Word formation",
            headers: ["Base word", "Related forms"],
            rows: [
              ["assist", "assistant · assistance"],
              ["beg", "beggar"],
              ["boss", "bossy"],
              ["employ", "(un)employment · employer · employee · unemployed"],
              ["fame", "famous"],
              ["occupy", "occupation"],
              ["office", "officer · (un)official"],
              ["retire", "retired · retirement"],
              ["safe", "save · unsafe · safety"],
              ["succeed", "success · (un)successful"],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Type", "Examples"],
            rows: [
              [
                "Adjectives",
                "careful with · difficult for · fed up with · ready for · responsible for",
              ],
              [
                "Verbs",
                "apply for · depend on · inform someone about · refer to · work as · work for",
              ],
              ["Nouns", "a kind of"],
            ],
          },
        ],
      },
      {
        id: "d1-u27-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 27 · Practice",
        blocks: [],
        workbookLetters: "ABCDEFGHI",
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
            text: "Review so and such, too and enough, comparisons, and vocabulary for working and earning.",
          },
          {
            type: "goals",
            items: [
              "Recall and combine language from Units 25–27.",
              "Complete the mixed review and check your score out of 50.",
            ],
          },
        ],
      },
      {
        id: "d1-r9-mixed",
        label: "Workbook practice",
        minutes: 25,
        title: "Review 9 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDE",
      },
    ],
  },
  {
    key: 28,
    kind: "Grammar",
    name: "Conditionals 1: (zero, first, second)",
    chapters: [
      {
        id: "d1-u28-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 28 · Conditionals 1",
        blocks: [
          {
            type: "lead",
            text: "Conditional sentences describe a situation and the result of that situation. The situation starts with if.",
          },
          {
            type: "goals",
            items: [
              "Recognise zero, first and second conditional forms.",
              "Choose a conditional to match facts, likely events and unlikely or imaginary situations.",
            ],
          },
        ],
      },
      {
        id: "d1-u28-zero-first",
        label: "Zero and first conditional",
        minutes: 8,
        title: "Zero and first conditional",
        blocks: [
          {
            type: "table",
            caption: "Zero and first conditional forms",
            headers: ["Conditional", "Form", "Use and example"],
            rows: [
              [
                "Zero",
                "if + present simple, present simple",
                "General or scientific facts: If people eat too much, they often get fat.",
              ],
              [
                "First",
                "if + present simple, will + bare infinitive",
                "Real or likely situations now or in the future: If you take these pills, you'll start to feel better.",
              ],
            ],
          },
          {
            type: "p",
            text: "With if at the start, put a comma between the situation and result. If the result comes first, do not use a comma.",
          },
        ],
        workbookLetters: "ABC",
      },
      {
        id: "d1-u28-second",
        label: "Second conditional",
        minutes: 8,
        title: "Second conditional",
        blocks: [
          {
            type: "table",
            caption: "Second conditional",
            headers: ["Form", "Use", "Example"],
            rows: [
              [
                "if + past simple, would + bare infinitive",
                "Impossible or unlikely situations now or in the future and their results",
                "If my legs were longer, I would be a much faster runner!",
              ],
            ],
          },
          {
            type: "p",
            text: "Use If I were you ... or If I was you ... to give advice. If I were you is more formal.",
          },
        ],
        workbookLetters: "DEF",
      },
    ],
  },
  {
    key: 29,
    kind: "Grammar",
    name: "Conditionals 2: (third)",
    chapters: [
      {
        id: "d1-u29-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 29 · Conditionals 2",
        blocks: [
          {
            type: "lead",
            text: "Use the third conditional to talk about unreal situations in the past and their imagined past results.",
          },
          {
            type: "goals",
            items: [
              "Build third conditional clauses with the past perfect and would have + past participle.",
              "Use could and might when the result describes ability or possibility.",
            ],
          },
        ],
      },
      {
        id: "d1-u29-third-conditional",
        label: "Third conditional",
        minutes: 9,
        title: "Third conditional",
        blocks: [
          {
            type: "table",
            caption: "Third conditional form and meaning",
            headers: ["Form", "Meaning", "Example"],
            rows: [
              [
                "if + past perfect simple, would + have + past participle",
                "Unreal past situation and unreal past result",
                "If the chemist had been open, I would have bought some aspirin. (= The chemist wasn't open, so I didn't buy any aspirin.)",
              ],
              [
                "if + past perfect simple, could/might + have + past participle",
                "Past ability or possible result",
                "If Mary had told me she was coming, I could have cooked a nice meal.",
              ],
            ],
          },
          {
            type: "p",
            text: "The third conditional refers to the past. The past simple in a second conditional does not refer to the past.",
          },
        ],
        workbookLetters: "ABCDE",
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
        minutes: 12,
        title: "Unit 30 · Body and lifestyle",
        blocks: [
          {
            type: "lead",
            text: "Build vocabulary for health, food, exercise and lifestyle.",
          },
          {
            type: "goals",
            items: [
              "Learn the topic words for the body, food and health.",
              "Use phrasal verbs, prepositional phrases, word families and word patterns accurately.",
            ],
          },
          {
            type: "table",
            caption: "Topic vocabulary",
            headers: ["Words", "Words", "Words"],
            rows: [
              ["affect (v)", "flu (n)", "recover (v)"],
              ["balance (v, n)", "have an operation (v phr)", "salty (adj)"],
              ["benefit (v, n)", "healthy (adj)", "slice (v, n)"],
              ["breathe (v)", "ignore (v)", "sour (adj)"],
              ["chew (v)", "infection (n)", "spicy (adj)"],
              ["chop (v)", "ingredient (n)", "stir (v)"],
              ["contain (v)", "injury (n)", "suffer (v)"],
              ["cough (v, n)", "limit (v, n)", "taste (v, n)"],
              ["cure (v, n)", "meal (n)", "treatment (n)"],
              ["exercise (v, n)", "pill (n)", "vitamin (n)"],
            ],
          },
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["cut down (on)", "do less of something (smoking, etc.)"],
              ["fall down", "trip and fall"],
              ["get over", "recover from an illness, etc."],
              ["go off", "no longer be fresh"],
              ["lie down", "start lying (on a bed, etc.)"],
              ["put on", "gain (weight)"],
              ["sit down", "(start to) sit"],
              ["stand up", "(start to) stand"],
            ],
          },
          {
            type: "p",
            text: "Prepositional phrases: at night · at risk · in addition (to) · in comparison to/with · in shape · on a diet.",
          },
          {
            type: "table",
            caption: "Word formation",
            headers: ["Base word", "Related forms"],
            rows: [
              ["bake", "baker · bakery"],
              ["bend", "bent"],
              ["cook", "cooker · cookery"],
              ["intend", "intention · intentional"],
              ["jog", "jogging · jogger"],
              ["medicine", "medical"],
              ["pain", "painful · painless"],
              ["reduce", "reduction"],
              ["sense", "sensible · sensitive"],
              ["weigh", "weight"],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Type", "Examples"],
            rows: [
              [
                "Adjectives",
                "addicted to · allergic to · covered in/with · pleased with · smell of",
              ],
              [
                "Verbs",
                "combine something with · complain (to someone) about · die from/of · fight against · recover from",
              ],
              ["Nouns", "a cure for · a recipe for"],
            ],
          },
        ],
      },
      {
        id: "d1-u30-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 30 · Practice",
        blocks: [],
        workbookLetters: "ABCDEFGHI",
      },
    ],
  },
  {
    key: "R10",
    kind: "Review",
    name: "Review 10",
    chapters: [
      {
        id: "d1-r10-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 10",
        blocks: [{ type: "lead", text: "Review vocabulary and grammar from Units 28–30." }],
      },
      {
        id: "d1-r10-mixed",
        label: "Workbook practice",
        minutes: 25,
        title: "Review 10 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDE",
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
        title: "Unit 31 · Reported speech",
        blocks: [
          {
            type: "lead",
            text: "Report what someone said, changing pronouns, verb tenses and time expressions when needed.",
          },
          {
            type: "goals",
            items: [
              "Use backshift after a past reporting verb.",
              "Change pronouns and time and place expressions to fit the new context.",
              "Report statements with say and tell.",
            ],
          },
        ],
      },
      {
        id: "d1-u31-forms",
        label: "Reported statements",
        minutes: 8,
        title: "Reported speech · Forms",
        blocks: [
          {
            type: "table",
            caption: "Common changes in reported speech",
            headers: ["Direct speech", "Reported speech"],
            rows: [
              ["present simple", "past simple"],
              ["present continuous", "past continuous"],
              ["past simple", "past perfect simple"],
              ["present perfect", "past perfect simple"],
              ["will / can", "would / could"],
              ["here / this / now", "there / that / then"],
              ["tomorrow / yesterday", "the next day / the day before"],
            ],
          },
          {
            type: "p",
            text: "Use said (that) + clause. Use told + object + (that) clause. Change pronouns to match the speaker and listener. When the reporting verb is in the past, move the tense back where appropriate. Past perfect and would, should, could and might do not change.",
          },
        ],
        workbookLetters: "A",
      },
      {
        id: "d1-u31-practice",
        label: "Workbook practice",
        minutes: 20,
        title: "Unit 31 · Workbook practice",
        blocks: [],
        workbookLetters: "BCDE",
      },
    ],
  },
  {
    key: 32,
    kind: "Grammar",
    name: "Reported questions, orders and requests",
    chapters: [
      {
        id: "d1-u32-overview",
        label: "Overview",
        minutes: 2,
        title: "Unit 32 · Reported questions, orders and requests",
        blocks: [
          {
            type: "lead",
            text: "Report questions, instructions and requests using statement word order and an infinitive.",
          },
          {
            type: "goals",
            items: [
              "Report wh- questions and yes/no questions.",
              "Report orders and requests with tell or ask + object + to-infinitive.",
            ],
          },
        ],
      },
      {
        id: "d1-u32-forms",
        label: "Questions and commands",
        minutes: 8,
        title: "Reported questions, orders and requests · Forms",
        blocks: [
          {
            type: "table",
            caption: "Reported forms",
            headers: ["Direct speech", "Reported form"],
            rows: [
              ["‘Where do you live?’", "She asked me where I lived."],
              ["‘Are you ready?’", "He asked if/whether I was ready."],
              ["‘Open the door.’", "She told me to open the door."],
              ["‘Please help me.’", "He asked me to help him."],
              ["‘Don't move.’", "They told us not to move."],
            ],
          },
          {
            type: "p",
            text: "In reported questions, use a subject before the verb and remove do, does or did. Use if or whether for yes/no questions. Report orders and requests with tell/ask + object + (not) to-infinitive.",
          },
        ],
        workbookLetters: "A",
      },
      {
        id: "d1-u32-practice",
        label: "Workbook practice",
        minutes: 22,
        title: "Unit 32 · Workbook practice",
        blocks: [],
        workbookLetters: "BCDEF",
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
        minutes: 12,
        title: "Unit 33 · Creating and building",
        blocks: [
          {
            type: "lead",
            text: "Learn vocabulary for clothes, materials, design, art and making things.",
          },
          {
            type: "goals",
            items: [
              "Describe clothes, materials and patterns.",
              "Use topic phrasal verbs and prepositional phrases.",
              "Build word families and learn common word patterns.",
            ],
          },
          {
            type: "table",
            caption: "Topic vocabulary",
            headers: ["Words", "Words", "Words"],
            rows: [
              ["ancient (adj)", "maintain (v)", "sleeve (n)"],
              ["checked (adj)", "match (v)", "smooth (adj)"],
              ["cotton (n)", "material (n)", "stretch (v)"],
              ["create (v)", "notice (v, n)", "striped (adj)"],
              ["design (v, n)", "pattern (n)", "style (n)"],
              ["fix (v)", "pile (n)", "suit (v, n)"],
              ["fold (v)", "practical (adj)", "suitable (adj)"],
              ["gallery (n)", "rough (adj)", "tear (v, n)"],
              ["improvement (n)", "shape (n)", "tight (adj)"],
              ["loose (adj)", "silk (n)", "tool (n)"],
            ],
          },
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["cut off", "completely remove by cutting"],
              ["do up", "button / zip up a piece of clothing"],
              ["fill up", "make something completely full"],
              ["have on", "wear (a piece of clothing)"],
              ["leave out", "not include"],
              ["put on", "start wearing (a piece of clothing)"],
              ["take off", "remove (a piece of clothing)"],
              ["try on", "put on (a piece of clothing) to see how it looks and if it fits"],
            ],
          },
          {
            type: "p",
            text: "Prepositional phrases: at the back (of) · at the end (of) · in fashion / style · in front (of) · in the corner (of) · out of fashion / style.",
          },
          {
            type: "table",
            caption: "Word formation",
            headers: ["Base word", "Related forms"],
            rows: [
              ["art", "artist · artistic"],
              ["break", "broke · broken · (un)breakable"],
              ["compose", "composition · composer"],
              ["exhibit", "exhibition"],
              ["free", "freedom"],
              ["hand", "handful · handle"],
              ["imagine", "imagination · imaginative"],
              ["intelligent", "intelligence"],
              ["perfect", "perfection · imperfect"],
              ["prepare", "preparation"],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Type", "Examples"],
            rows: [
              [
                "Adjectives",
                "amazed at/by · disappointed with · familiar with · involved in · similar to",
              ],
              [
                "Verbs",
                "change something (from something) into · describe something as · explain something to · remind someone of · remove something from",
              ],
              ["Nouns", "an influence on · a picture of"],
            ],
          },
        ],
      },
      {
        id: "d1-u33-practice",
        label: "Workbook practice",
        minutes: 25,
        title: "Unit 33 · Practice",
        blocks: [],
        workbookLetters: "ABCDEFGH",
      },
    ],
  },
  {
    key: "R11",
    kind: "Review",
    name: "Review 11",
    chapters: [
      {
        id: "d1-r11-overview",
        label: "Overview",
        minutes: 2,
        title: "Review 11",
        blocks: [{ type: "lead", text: "Review vocabulary and grammar from Units 31–33." }],
      },
      {
        id: "d1-r11-mixed",
        label: "Workbook practice",
        minutes: 25,
        title: "Review 11 · Workbook practice",
        blocks: [],
        workbookLetters: "ABCDE",
      },
    ],
  },
  ...FINAL_UNITS,
];
