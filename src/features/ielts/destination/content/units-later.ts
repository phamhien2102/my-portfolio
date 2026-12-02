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
        minutes: 2,
        title: "Unit 21 · Sending and receiving",
        blocks: [
          { type: "lead", text: "Build vocabulary for communication, media and technology." },
          {
            type: "goals",
            items: [
              "Use topic vocabulary and communication phrasal verbs.",
              "Learn common word forms and patterns.",
            ],
          },
        ],
      },
      {
        id: "d1-u21-topic-vocabulary",
        label: "Topic vocabulary",
        minutes: 8,
        title: "Sending and receiving · Topic vocabulary",
        blocks: [
          {
            type: "table",
            caption: "Communication and media",
            headers: ["Nouns", "Verbs", "Adjectives"],
            rows: [
              [
                "announcement · channel · file · image · media · mobile phone · signal · viewer · website",
                "broadcast · click · contact · interrupt · pause · publish · persuade · report · request · ring · swear · type · whisper",
                "accent · clear · formal · informal · online",
              ],
            ],
          },
        ],
        workbookLetters: "ABC",
      },
      {
        id: "d1-u21-phrasal-verbs",
        label: "Phrasal verbs",
        minutes: 7,
        title: "Sending and receiving · Phrasal verbs",
        blocks: [
          {
            type: "table",
            caption: "Communication phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["call back", "ring again"],
              ["come out", "be published"],
              ["cut off", "disconnect a phone or service"],
              ["fill in", "complete a form"],
              ["hang up", "end a phone call"],
              ["log off / log on (to)", "disconnect from / connect to a website"],
              ["print out", "make a paper copy"],
            ],
          },
        ],
        workbookLetters: "D",
      },
      {
        id: "d1-u21-prepositional-phrases",
        label: "Prepositional phrases",
        minutes: 6,
        title: "Sending and receiving · Prepositional phrases",
        blocks: [
          {
            type: "ul",
            items: ["by e-mail / phone / letter", "on the Internet / news / phone / radio / TV"],
          },
        ],
        workbookLetters: "E",
      },
      {
        id: "d1-u21-word-formation",
        label: "Word formation",
        minutes: 7,
        title: "Sending and receiving · Word formation",
        blocks: [
          {
            type: "table",
            caption: "Word families",
            headers: ["Root", "Related forms"],
            rows: [
              ["certain", "certainly · certainty"],
              ["communicate", "communication"],
              ["connect", "connection · disconnect"],
              ["deliver", "delivery"],
              ["express", "expression · expressive"],
              ["inform", "informative · information"],
              ["predict", "prediction · predictable"],
              ["secret", "secretly · secrecy"],
              ["speak", "spoke · spoken · speaker · speech"],
              ["translate", "translation · translator"],
            ],
          },
        ],
        workbookLetters: "F",
      },
      {
        id: "d1-u21-word-patterns",
        label: "Word patterns",
        minutes: 8,
        title: "Sending and receiving · Word patterns",
        blocks: [
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Group", "Patterns"],
            rows: [
              [
                "Verbs",
                "comment on · communicate with · glance at · receive something from · reply to · send something to someone · talk to someone about · tell someone about · translate from … into · write to someone about",
              ],
              ["Nouns", "information about · a letter from someone about something"],
            ],
          },
        ],
        workbookLetters: "GH",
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
        minutes: 2,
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
        ],
      },
      {
        id: "d1-u24-topic-vocabulary",
        label: "Topic vocabulary",
        minutes: 9,
        title: "People and daily life · Topic vocabulary",
        blocks: [
          {
            type: "p",
            text: "Topic vocabulary includes admit, arrest, charity, commit, community, court, criminal, culture, familiar, government, habit, identity card, illegal, population, prison, protest, resident, responsible, routine, schedule, social, society, steal, tradition, typical, vote and youth club.",
          },
        ],
        workbookLetters: "AB",
      },
      {
        id: "d1-u24-phrasal-verbs",
        label: "Phrasal verbs",
        minutes: 7,
        title: "People and daily life · Phrasal verbs",
        blocks: [
          {
            type: "table",
            caption: "Phrasal verbs",
            headers: ["Phrasal verb", "Meaning"],
            rows: [
              ["break in (to)", "enter illegally"],
              ["catch up with", "reach the same point or level as"],
              ["get away with", "escape punishment for"],
              ["get up / wake up", "leave your bed / stop being asleep"],
              ["move in", "start living in a new home"],
              ["put away", "return something to its place"],
              ["wash up", "wash dishes"],
            ],
          },
        ],
        workbookLetters: "CD",
      },
      {
        id: "d1-u24-prepositional-phrases",
        label: "Prepositional phrases",
        minutes: 6,
        title: "People and daily life · Prepositional phrases",
        blocks: [
          {
            type: "ul",
            items: [
              "against the law",
              "at the age of",
              "in public",
              "in response to",
              "in touch with",
              "in your teens/twenties/etc.",
            ],
          },
        ],
        workbookLetters: "E",
      },
      {
        id: "d1-u24-word-formation",
        label: "Word formation",
        minutes: 7,
        title: "People and daily life · Word formation",
        blocks: [
          {
            type: "table",
            caption: "Word families",
            headers: ["Root", "Related forms"],
            rows: [
              ["agree", "agreement · disagree"],
              ["believe", "belief · believable"],
              ["courage", "courageous"],
              ["elect", "election"],
              ["equal", "equality · unequal"],
              ["live", "life · live · alive"],
              ["nation", "nationality · international"],
              ["peace", "peaceful · peacefully"],
              ["prison", "prisoner"],
              ["shoot", "shot · shooting"],
            ],
          },
        ],
        workbookLetters: "F",
      },
      {
        id: "d1-u24-word-patterns",
        label: "Word patterns",
        minutes: 7,
        title: "People and daily life · Word patterns",
        blocks: [
          {
            type: "table",
            caption: "Word patterns",
            headers: ["Pattern", "Examples"],
            rows: [
              ["Adjectives", "angry with someone about · guilty of"],
              [
                "Verbs",
                "accuse someone of · invite someone to · blame someone for · punish someone for · blame something on · share something with · criticise someone for · smile at",
              ],
              ["Nouns", "in response to · in touch with"],
            ],
          },
        ],
        workbookLetters: "GH",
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
];
