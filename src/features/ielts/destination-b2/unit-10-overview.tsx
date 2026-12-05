import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "relationship / connection",
  "blame / fault",
  "old / ancient",
  "crowd / audience",
  "enjoy / please",
  "support / assist",
  "kind / polite",
  "sympathetic / likeable",
  "nervous / bad-tempered",
  "sensitive / sensible",
  "company / group",
  "popular / famous",
  "typical / usual / ordinary",
  "close / near",
  "unknown / infamous",
];

const phrasal: TermRow[] = [
  { term: "ask after", content: "ask for news about" },
  {
    term: "bring up",
    content: "look after a child until he or she becomes an adult",
  },
  {
    term: "fall for",
    content: "fall in love with; believe (a lie/trick/etc)",
  },
  {
    term: "fall out (with)",
    content: "have an argument with and stop being friends",
  },
  {
    term: "get on (with)",
    content: "have a good relationship (with)",
  },
  { term: "grow up", content: "become older" },
  {
    term: "look down on",
    content: "think that you are better than",
  },
  { term: "look up to", content: "admire and respect" },
  {
    term: "make up",
    content: "become friends again after an argument",
  },
  { term: "pass away", content: "die" },
  {
    term: "pick on",
    content: "keep treating someone badly or unfairly",
  },
  {
    term: "put down",
    content: "criticise, make someone feel stupid",
  },
  {
    term: "settle down",
    content:
      "become calm after being upset, etc; stay in one place or get married and live quietly",
  },
  {
    term: "stand up for",
    content: "support in an argument or fight",
  },
  {
    term: "take aback",
    content: "surprise (usually in passive voice)",
  },
];

const collocations: TermRow[] = [
  {
    term: "approval",
    content: "show/give (your) approval of/for sth; meet with sb's approval",
  },
  {
    term: "argument",
    content: "have an argument (with sb) (about sth/doing); win/lose an argument",
  },
  {
    term: "care",
    content: "take care (of sth/sb); care for/about sth/sb",
  },
  {
    term: "courage",
    content: "have the courage to do; it takes courage to do",
  },
  {
    term: "disguise",
    content: "in disguise; wear a disguise; disguise yourself; disguised as sth/sb",
  },
  {
    term: "dream",
    content: "have a dream (about sth/sb/doing); daydream; dream of/about doing",
  },
  {
    term: "family",
    content: "have/start a family; nuclear family; extended family",
  },
  {
    term: "favour",
    content: "do/owe sb a favour; be in favour of",
  },
  {
    term: "friend",
    content: "make/become/be/stay friends (with sb); best friend",
  },
  { term: "love", content: "be/fall in love with sb" },
  {
    term: "mood",
    content: "in a good/bad mood; in the right/wrong mood; in the mood for sth",
  },
  {
    term: "pity",
    content: "pity sb; take pity on sb; feel pity for sb; it's a pity (that)",
  },
  {
    term: "promise",
    content: "promise to do; give/make sb a promise; break a/your promise",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "agree",
    content: (
      <>
        <strong>agree</strong> with/on/to sth; <strong>agree</strong> with sb;{" "}
        <strong>agree to</strong> do; <strong>agree that</strong>
      </>
    ),
  },
  {
    term: "allow",
    content: (
      <>
        <strong>allow</strong> sb to do; <strong>allow</strong> sth
      </>
    ),
  },
  {
    term: "approve",
    content: (
      <>
        <strong>approve of</strong> sth/doing; <strong>approve</strong> sth
      </>
    ),
  },
  {
    term: "ask",
    content: (
      <>
        <strong>ask</strong> sb sth; <strong>ask</strong> sb to do sth (for you);{" "}
        <strong>ask</strong> about/for sth; <strong>ask if/whether</strong>
      </>
    ),
  },
  {
    term: "attack",
    content: (
      <>
        <strong>attack</strong> sth; <strong>attack</strong> sb for sth/doing; an{" "}
        <strong>attack on</strong> sth/sb
      </>
    ),
  },
  {
    term: "ban",
    content: (
      <>
        <strong>ban</strong> sb from sth/doing; <strong>ban</strong> sth
      </>
    ),
  },
  {
    term: "convince",
    content: (
      <>
        <strong>convince</strong> sb (of sth); <strong>convince</strong> sb to do;{" "}
        <strong>convince</strong> sb that
      </>
    ),
  },
  {
    term: "force",
    content: (
      <>
        <strong>force</strong> sb to do sth; <strong>force</strong> sb into sth/doing
      </>
    ),
  },
  {
    term: "independent",
    content: (
      <>
        <strong>independent</strong> of/from sth
      </>
    ),
  },
  {
    term: "let",
    content: (
      <>
        <strong>let</strong> sb do sth
      </>
    ),
  },
  {
    term: "object",
    content: (
      <>
        <strong>object to</strong> sth/doing
      </>
    ),
  },
  {
    term: "pretend",
    content: (
      <>
        <strong>pretend to</strong> be; <strong>pretend to</strong> do;{" "}
        <strong>pretend that</strong>
      </>
    ),
  },
  {
    term: "rely",
    content: (
      <>
        <strong>rely on</strong> sth/sb
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  { term: "able", content: "unable, (in)ability, disabled, disability" },
  { term: "achieve", content: "achievement" },
  { term: "argue", content: "argument, argumentative" },
  { term: "care", content: "careful(ly), careless(ly), (un)caring" },
  { term: "correspond", content: "correspondence" },
  { term: "friend", content: "friendship, (un)friendly" },
  { term: "happy", content: "unhappy, (un)happiness, (un)happily" },
  { term: "jealous", content: "jealousy, jealously" },
  { term: "kind", content: "unkind, (un)kindness, kindly" },
  { term: "marry", content: "marriage, (un)married" },
  { term: "nerve", content: "nervous(ly), nervousness" },
  {
    term: "obey",
    content: "disobey, (dis)obedient(ly), (dis)obedience",
  },
  {
    term: "person",
    content: "(im)personal(ly), personality",
  },
  {
    term: "polite",
    content: "impolite, (im)politely, (im)politeness",
  },
  {
    term: "relate",
    content: "relative(ly), relation, relationship",
  },
  {
    term: "willing",
    content: "unwilling, (un)willingness, (un)willingly",
  },
];

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="c1-rule">
      <h3>{title}</h3>
      <div className="c1-vocab-body">{children}</div>
    </section>
  );
}

function TermTable({ rows, caption }: { rows: TermRow[]; caption: string }) {
  const columnSize = Math.ceil(rows.length / 2);
  const pairedRows = Array.from({ length: columnSize }, (_, index) => [
    rows[index],
    rows[index + columnSize],
  ]);

  return (
    <div className="c1-table-scroll">
      <table className="c1-detail-table">
        <caption className="sr-only">{caption}</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Term</th>
            <th scope="col">Information</th>
            <th scope="col">Term</th>
            <th scope="col">Information</th>
          </tr>
        </thead>
        <tbody>
          {pairedRows.map(([left, right]) => (
            <tr key={left!.term}>
              <th scope="row">{left!.term}</th>
              <td>{left!.content}</td>
              {right ? (
                <>
                  <th scope="row">{right.term}</th>
                  <td>{right.content}</td>
                </>
              ) : (
                <td colSpan={2} />
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ContrastList({ items }: { items: string[] }) {
  const columnSize = Math.ceil(items.length / 2);
  const paired = Array.from({ length: columnSize }, (_, index) => [
    items[index],
    items[index + columnSize],
  ]);

  return (
    <div className="c1-table-scroll">
      <table className="c1-detail-table">
        <caption className="sr-only">Topic vocabulary in contrast</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Group</th>
            <th scope="col">Group</th>
          </tr>
        </thead>
        <tbody>
          {paired.map(([left, right]) => (
            <tr key={left}>
              <td>{left}</td>
              <td>{right ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Unit10Overview() {
  return (
    <article id="b2-u10-overview" className="c1-overview">
      <h2>Unit 10 · Vocabulary · People and society</h2>
      <p>
        Topic vocabulary in contrast, phrasal verbs, phrases and collocations, word patterns, word
        formation
      </p>

      <Card title="Topic vocabulary in contrast">
        <ContrastList items={contrast} />
      </Card>

      <Card title="Phrasal verbs">
        <TermTable rows={phrasal} caption="Phrasal verbs and definitions" />
      </Card>

      <Card title="Phrases and collocations">
        <TermTable rows={collocations} caption="Phrases and collocations" />
      </Card>

      <Card title="Word patterns">
        <TermTable rows={wordPatterns} caption="Word patterns" />
      </Card>

      <Card title="Word formation">
        <TermTable rows={wordFormation} caption="Word formation families" />
      </Card>
    </article>
  );
}
