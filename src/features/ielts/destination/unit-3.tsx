import { UNIT_3_CHAPTERS } from "./data";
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
  "d1-u3-words": (
    <div className="d1-vocabulary-columns">
      {topicWords.map((column) => (
        <VocabularyList key={column[0]} items={column} />
      ))}
    </div>
  ),
  "d1-u3-phrasal-verbs": (
    <VocabularyTable label="Phrasal verbs and meanings" entries={phrasalVerbs} />
  ),
  "d1-u3-prepositional-phrases": (
    <VocabularyList
      items={[
        "for a long time",
        "for fun",
        "in the middle (of)",
        "in time (for)",
        "on CD/DVD/video",
        "on stage",
      ]}
    />
  ),
  "d1-u3-word-formation": (
    <div className="d1-vocabulary-columns">
      <VocabularyTable label="Word formation, act to entertain" entries={formation.slice(0, 5)} />
      <VocabularyTable label="Word formation, hero to sing" entries={formation.slice(5)} />
    </div>
  ),
  "d1-u3-word-patterns": (
    <dl className="d1-vocabulary-patterns">
      <div>
        <dt>adjectives</dt>
        <dd>
          <VocabularyList
            items={[
              "bored with",
              "crazy about",
              "good at",
              "interested in",
              "keen on",
              "popular with",
            ]}
          />
        </dd>
      </div>
      <div>
        <dt>verbs</dt>
        <dd>
          <VocabularyList items={["feel like", "listen to", "take part in"]} />
        </dd>
      </div>
      <div>
        <dt>nouns</dt>
        <dd>
          <VocabularyList items={["a book (by sb) about", "a fan of", "a game against"]} />
        </dd>
      </div>
    </dl>
  ),
};

export function Unit3Chapters() {
  return UNIT_3_CHAPTERS.map(({ id, label, exercises }) => (
    <section key={id} id={id} className="chapter d1-chapter">
      <h1>{label}</h1>
      {references[id]}
      <WorkbookPractice unit={3} letters={exercises} />
    </section>
  ));
}
