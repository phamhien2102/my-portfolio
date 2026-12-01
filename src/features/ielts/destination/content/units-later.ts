import type { UnitSpec } from "./types";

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
        minutes: 2,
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
        ],
      },
      {
        id: "d1-u15-topic-vocabulary",
        label: "Topic vocabulary",
        minutes: 8,
        title: "Buying and selling · Topic vocabulary",
        blocks: [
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
        ],
        workbookLetters: "ABC",
      },
      {
        id: "d1-u15-phrasal-verbs",
        label: "Phrasal verbs",
        minutes: 7,
        title: "Buying and selling · Phrasal verbs",
        blocks: [
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["add up", "find the total"],
              ["come back (from)", "return from"],
              ["give away", "give something free of charge"],
              ["hurry up", "do something more quickly"],
              ["pay back", "return money to someone"],
              ["save up (for)", "save money for a specific purpose"],
              ["take back", "return something to the place it came from"],
              ["take down", "remove from a high place"],
            ],
          },
        ],
        workbookLetters: "D",
      },
      {
        id: "d1-u15-prepositional-phrases",
        label: "Prepositional phrases",
        minutes: 5,
        title: "Buying and selling · Prepositional phrases",
        blocks: [
          {
            type: "table",
            caption: "Prepositional phrases",
            headers: ["Phrases"],
            rows: [
              ["by credit card / cheque"],
              ["for rent"],
              ["for sale"],
              ["in cash"],
              ["in debt"],
              ["in good / bad condition"],
            ],
          },
        ],
        workbookLetters: "E",
      },
      {
        id: "d1-u15-word-formation",
        label: "Word formation",
        minutes: 8,
        title: "Buying and selling · Word formation",
        blocks: [
          {
            type: "table",
            caption: "Word families",
            headers: ["Base word", "Related forms"],
            rows: [
              ["add", "addition"],
              ["afford", "affordable"],
              ["compare", "comparison"],
              ["decide", "decision"],
              ["expense", "(in)expensive"],
              ["judge", "judgement"],
              ["serve", "service, servant"],
              ["true", "truth, untrue, truthful"],
              ["use", "useful, useless"],
              ["value", "valuable"],
            ],
          },
        ],
        workbookLetters: "F",
      },
      {
        id: "d1-u15-word-patterns",
        label: "Word patterns",
        minutes: 8,
        title: "Buying and selling · Word patterns",
        blocks: [
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Pattern", "Examples"],
            rows: [
              ["Adjectives", "wrong about / with"],
              [
                "Verbs",
                "belong to · decide on · lend something to · borrow something from · pay for · buy something from · spend something on · choose between",
              ],
              ["Nouns", "an advertisement for · compare something to / with"],
            ],
          },
        ],
        workbookLetters: "GH",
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
        minutes: 2,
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
        ],
      },
      {
        id: "d1-u18-topic-vocabulary",
        label: "Topic vocabulary",
        minutes: 8,
        title: "Inventions and discoveries · Topic vocabulary",
        blocks: [
          {
            type: "p",
            text: "Words for science and technology include artificial, automatic, complicated, digital, equipment, experiment, gadget, hardware, invent, laboratory, operate, program, research, screen, software and technology.",
          },
        ],
        workbookLetters: "ABC",
      },
      {
        id: "d1-u18-phrases-patterns",
        label: "Phrases and word patterns",
        minutes: 12,
        title: "Inventions and discoveries · Phrases and word patterns",
        blocks: [
          {
            type: "table",
            caption: "Phrasal verbs and prepositional phrases",
            headers: ["Group", "Examples"],
            rows: [
              [
                "Phrasal verbs",
                "break down · come across · find out · make up · pull off · throw away · turn off/on",
              ],
              [
                "Prepositional phrases",
                "at last · by chance · in my opinion · in the end · in the future · out of order",
              ],
            ],
          },
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Pattern", "Examples"],
            rows: [
              ["Adjectives", "different from/to · full of"],
              [
                "Verbs",
                "begin something with · connect something to/with · disconnect something from · fill something with · result in",
              ],
              ["Nouns", "difference between · idea about · number of · reason for · type of"],
            ],
          },
          {
            type: "p",
            text: "Word families include boil/boiling, chemist/chemistry, conclude/conclusion, examine/examination, fascinate/fascinating, history/historian, identical/identically, long/length, measure/measurement and science/scientist.",
          },
        ],
        workbookLetters: "DEFGH",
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
];
