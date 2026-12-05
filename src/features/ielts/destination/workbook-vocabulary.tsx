import {
  VOCABULARY_CHAPTERS,
  VOCABULARY_PRACTICE_LETTERS,
  type VocabularyUnit,
} from "./vocabulary-outline";
import { WorkbookPractice } from "./workbook-practice";

const topicWords = [
  [
    "beat (v)",
    "board game (n phr)",
    "captain (n)",
    "challenge (v, n)",
    "champion (n)",
    "cheat (v)",
    "classical music (n phr)",
    "club (n)",
    "coach (n)",
    "competition (n)",
  ],
  [
    "concert (n)",
    "defeat (v, n)",
    "entertaining (adj)",
    "folk music (n phr)",
    "group (n)",
    "gym (n)",
    "have fun (v phr)",
    "interest (v, n)",
    "member (n)",
    "opponent (n)",
  ],
  [
    "organise (v)",
    "pleasure (n)",
    "referee (n)",
    "rhythm (n)",
    "risk (v, n)",
    "score (v, n)",
    "support (v, n)",
    "team (n)",
    "train (v)",
    "video game (n phr)",
  ],
];

const formation = [
  ["act", "action, (in)active, actor"],
  ["athlete", "athletic, athletics"],
  ["child", "children, childhood"],
  ["collect", "collection, collector"],
  ["entertain", "entertainment"],
  ["hero", "heroic, heroine"],
  ["music", "musical, musician"],
  ["play", "player, playful"],
  ["sail", "sailing, sailor"],
  ["sing", "sang, sung, song, singer, singing"],
];

const phrasalVerbs = [
  ["carry on", "continue"],
  ["eat out", "eat at a restaurant"],
  ["give up", "stop doing sth you do regularly"],
  ["join in", "participate, take part"],
  ["send off", "make a player leave a game (eg, football)"],
  ["take up", "start (a hobby, sport, etc)"],
  ["turn down", "lower the volume of"],
  ["turn up", "increase the volume of"],
];

function VocabularyList({ items }: { items: string[] }) {
  return (
    <ul className="d1-vocabulary-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function VocabularyTable({ label, entries }: { label: string; entries: string[][] }) {
  return (
    <table className="d1-grammar-table d1-vocabulary-table" aria-label={label}>
      <tbody>
        {entries.map(([word, meaning]) => (
          <tr key={word}>
            <th scope="row">{word}</th>
            <td>{meaning}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const references = {
  3: {
    title: "Unit 3 · Fun and games",
    lead: "Build vocabulary for sport, music, hobbies and free time.",
    topics: topicWords,
    verbs: phrasalVerbs,
    phrases: [
      "for a long time",
      "for fun",
      "in the middle (of)",
      "in time (for)",
      "on CD/DVD/video",
      "on stage",
    ],
    forms: formation,
    patterns: [
      [
        "adjectives",
        ["bored with", "crazy about", "good at", "interested in", "keen on", "popular with"],
      ],
      ["verbs", ["feel like", "listen to", "take part in"]],
      ["nouns", ["a book (by sb) about", "a fan of", "a game against"]],
    ],
  },
  6: {
    title: "Unit 6 · Learning and doing",
    lead: "Build vocabulary for school, study skills and learning.",
    topics: [
      [
        "achieve (v)",
        "brain (n)",
        "clever (adj)",
        "concentrate (v)",
        "consider (v)",
        "course (n)",
        "degree (n)",
        "experience (v, n)",
        "expert (n, adj)",
        "fail (v)",
      ],
      [
        "guess (v, n)",
        "hesitate (v)",
        "instruction (n)",
        "make progress (v phr)",
        "make sure (v phr)",
        "mark (v, n)",
        "mental (adj)",
        "pass (v)",
        "qualification (n)",
        "remind (v)",
      ],
      [
        "report (n)",
        "revise (v)",
        "search (v, n)",
        "skill (n)",
        "smart (adj)",
        "subject (n)",
        "take an exam (v phr)",
        "talented (adj)",
        "term (n)",
        "wonder (v)",
      ],
    ],
    verbs: [
      ["cross out", "draw a line through sth written"],
      ["look up", "try to find information in a book, etc"],
      ["point out", "tell sb important information"],
      ["read out", "say sth out loud which you are reading"],
      ["rip up", "tear into pieces"],
      ["rub out", "remove with a rubber"],
      ["turn over", "turn sth so the other side is towards you"],
      ["write down", "write information on a piece of paper"],
    ],
    phrases: [
      "by heart",
      "for instance",
      "in conclusion",
      "in fact",
      "in favour (of)",
      "in general",
    ],
    forms: [
      ["begin", "began, begun, beginner, beginning"],
      ["brave", "bravery"],
      ["correct", "correction, incorrect"],
      ["divide", "division"],
      ["educate", "education"],
      ["instruct", "instruction, instructor"],
      ["memory", "memorise, memorial"],
      ["refer", "reference"],
      ["silent", "silence, silently"],
      ["simple", "simplify, simplicity"],
    ],
    patterns: [
      ["adjectives", ["capable of", "talented at"]],
      [
        "verbs",
        [
          "cheat at/in",
          "confuse sth with",
          "continue with",
          "cope with",
          "help (sb) with",
          "know about",
          "learn about",
          "succeed in",
        ],
      ],
      ["nouns", ["an opinion about/of", "a question about"]],
    ],
  },
  9: {
    title: "Unit 9 · Coming and going",
    lead: "Build vocabulary for journeys, transport and travel.",
    topics: [
      [
        "abroad (adv)",
        "accommodation (n)",
        "book (v)",
        "break (n)",
        "cancel (v)",
        "catch (v)",
        "coach (n)",
        "convenient (adj)",
        "crash (v, n)",
        "crowded (adj)",
      ],
      [
        "cruise (n)",
        "delay (v, n)",
        "destination (n)",
        "ferry (n)",
        "flight (n)",
        "foreign (adj)",
        "harbour (n)",
        "journey (n)",
        "luggage (n)",
        "nearby (adj, adv)",
      ],
      [
        "pack (v)",
        "passport (n)",
        "platform (n)",
        "public transport (n phr)",
        "reach (v)",
        "resort (n)",
        "souvenir (n)",
        "traffic (n)",
        "trip (n)",
        "vehicle (n)",
      ],
    ],
    verbs: [
      ["get in(to)", "enter a car"],
      ["get off", "leave a bus/train/etc"],
      ["get on(to)", "enter a bus/train/etc"],
      ["get out (of)", "leave a car/building/room/etc"],
      ["go away", "leave a place/sb"],
      ["go back (to)", "return (to)"],
      ["set off", "start a journey"],
      ["take off", "leave the ground"],
    ],
    phrases: [
      "by air/sea/bus/car/etc",
      "on board",
      "on foot",
      "on holiday",
      "on schedule",
      "on the coast",
    ],
    forms: [
      ["attract", "attractive, attraction"],
      ["back", "backwards"],
      ["choose", "chose, chosen, choice"],
      ["comfort", "(un)comfortable"],
      ["depart", "departure"],
      ["direct", "direction"],
      ["drive", "drove, driven, driver"],
      ["fly", "flew, flown, flight"],
      ["travel", "traveller"],
      ["visit", "visitor"],
    ],
    patterns: [
      ["adjectives", ["close to", "famous for", "far from", "late for", "suitable for"]],
      [
        "verbs",
        [
          "arrive at/in",
          "ask (sb) about",
          "ask for",
          "look at",
          "prepare for",
          "provide sb with",
          "wait for",
        ],
      ],
    ],
  },
} satisfies Record<
  VocabularyUnit,
  {
    title: string;
    lead: string;
    topics: string[][];
    verbs: string[][];
    phrases: string[];
    forms: string[][];
    patterns: [string, string[]][];
  }
>;

function VocabularyOverview({ unit }: { unit: VocabularyUnit }) {
  const { title, lead, topics, verbs, phrases, forms, patterns } = references[unit];
  return (
    <section id={`d1-u${unit}-overview`} className="chapter d1-chapter">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      <h2>Topic vocabulary</h2>
      <div className="d1-vocabulary-columns">
        {topics.map((column) => (
          <VocabularyList key={column[0]} items={column} />
        ))}
      </div>
      <h2>Phrasal verbs</h2>
      <VocabularyTable label="Phrasal verbs and meanings" entries={verbs} />
      <h2>Prepositional phrases</h2>
      <VocabularyList items={phrases} />
      <h2>Word formation</h2>
      <div className="d1-vocabulary-columns">
        <VocabularyTable label="Word formation, first group" entries={forms.slice(0, 5)} />
        <VocabularyTable label="Word formation, second group" entries={forms.slice(5)} />
      </div>
      <h2>Word patterns</h2>
      <dl className="d1-vocabulary-patterns">
        {patterns.map(([type, items]) => (
          <div key={type}>
            <dt>{type}</dt>
            <dd>
              <VocabularyList items={items} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function VocabularyUnitChapters({ unit }: { unit: VocabularyUnit }) {
  const practiceId = VOCABULARY_CHAPTERS[unit][1].id;
  return (
    <>
      <VocabularyOverview unit={unit} />
      <section id={practiceId} className="chapter d1-chapter d1-practice-chapter">
        <h1>Unit {unit} · Practice</h1>
        <WorkbookPractice unit={unit} letters={VOCABULARY_PRACTICE_LETTERS[unit]} />
      </section>
    </>
  );
}
