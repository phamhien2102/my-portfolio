import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "enjoy / entertain",
  "play / act / star",
  "audition / rehearsal",
  "rehearse / practise",
  "scene / scenery / stage",
  "band / orchestra / group",
  "review / criticism",
  "ticket / fee",
  "novel / fiction",
  "comic / cartoon / comedian",
  "watch / see / look",
  "listen / hear",
];

const phrasal: TermRow[] = [
  {
    term: "come (a)round",
    content: "happen again (for regular events)",
  },
  { term: "count on", content: "rely on; trust" },
  { term: "drop off", content: "fall asleep" },
  {
    term: "drown out",
    content: "prevent a sound from being heard by making a louder noise",
  },
  {
    term: "fall for",
    content: "believe that a trick or joke is true",
  },
  {
    term: "get along (with)",
    content: "have a good relationship (with)",
  },
  {
    term: "go down (as)",
    content: "be remembered for having done something",
  },
  {
    term: "grow on",
    content: "if sth grows on you, you start to like it more",
  },
  { term: "let down", content: "disappoint" },
  {
    term: "name after",
    content: "give sb or sth the same name as sb or sth else",
  },
  {
    term: "put on",
    content: "hold; perform (a show, play, etc)",
  },
  {
    term: "show off",
    content: "try to attract people's attention and make them admire you (usually used negatively)",
  },
  {
    term: "take after",
    content: "look or behave like an older relative",
  },
  {
    term: "take off",
    content: "become successful or popular very fast",
  },
];

const collocations: TermRow[] = [
  {
    term: "fun",
    content: "have/be fun; make fun of sb",
  },
  {
    term: "funny",
    content: "find sth funny",
  },
  {
    term: "home",
    content: "make yourself at home; be/stay at home; go/get/leave home; make your way home",
  },
  {
    term: "impression",
    content:
      "give sb the impression; do an impression of sb; have the impression; make an impression (on sb)",
  },
  {
    term: "joke",
    content: "joke about sth/doing; joke with sb; tell/make/hear/get/understand a joke",
  },
  {
    term: "laugh",
    content: "laugh at/about sth/sb; laugh out loud; roar with laughter; have a laugh",
  },
  {
    term: "part",
    content:
      "take part in sth/doing; be a part of sth; part with sth; have a part (in a play, etc)",
  },
  {
    term: "party",
    content:
      "have/throw a party (for sb); give sb a party; go to a party; dinner/birthday/etc party",
  },
  {
    term: "play",
    content:
      "play a part/role (in sth); play with sth/sb; play sth; have a part/role to play (in sth); be/act/star in a play; watch/see a play",
  },
  {
    term: "queue",
    content: "join a queue; in a queue; queue up; stand/wait in a queue",
  },
  {
    term: "show",
    content:
      "put on a show; show appreciation (for sth/sb); show sth to sb; show sb sth; on show; steal the show; TV/radio/quiz/game show; show business",
  },
  {
    term: "silence",
    content: "in silence",
  },
  {
    term: "voice",
    content: "in a low/deep/high/etc voice; have a good/bad voice; voice an opinion (about sth)",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "apologise",
    content: (
      <>
        <strong>apologise</strong> (to sb) for sth/doing
      </>
    ),
  },
  {
    term: "avoid",
    content: (
      <>
        <strong>avoid</strong> sth/sb/doing
      </>
    ),
  },
  {
    term: "bound",
    content: (
      <>
        <strong>bound</strong> to do
      </>
    ),
  },
  {
    term: "deserve",
    content: (
      <>
        <strong>deserve</strong> sth/to do
      </>
    ),
  },
  {
    term: "enjoy",
    content: (
      <>
        <strong>enjoy</strong> yourself; <strong>enjoy</strong> sth/doing
      </>
    ),
  },
  {
    term: "happy",
    content: (
      <>
        <strong>happy</strong> to do sth; <strong>happy</strong> for sb (to do sth);{" "}
        <strong>happy</strong> about sth/doing
      </>
    ),
  },
  {
    term: "instead of",
    content: (
      <>
        <strong>instead of</strong> sth/doing
      </>
    ),
  },
  {
    term: "like",
    content: (
      <>
        <strong>like</strong> sth/doing; <strong>like</strong> to do; be <strong>like</strong>{" "}
        sth/doing; be <strong>like</strong> sb (to do)
      </>
    ),
  },
  {
    term: "promise",
    content: (
      <>
        <strong>promise</strong> to do; <strong>promise</strong> sb (sth); <strong>promise</strong>{" "}
        that
      </>
    ),
  },
  {
    term: "prove",
    content: (
      <>
        <strong>prove</strong> to do; <strong>prove</strong> sth (to sb)
      </>
    ),
  },
  {
    term: "say",
    content: (
      <>
        <strong>say</strong> sth (to sb); <strong>say</strong> that
      </>
    ),
  },
  {
    term: "supposed",
    content: (
      <>
        <strong>supposed</strong> to do
      </>
    ),
  },
  {
    term: "talented",
    content: (
      <>
        <strong>talented</strong> at sth/doing
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  {
    term: "act",
    content: "(in)active(ly), acting, actor, actress, action, (in)activity",
  },
  {
    term: "amuse",
    content: "(un)amusing(ly), amusement",
  },
  {
    term: "bore",
    content: "boring(ly), bored, boredom",
  },
  { term: "converse", content: "conversation" },
  { term: "current", content: "currently" },
  {
    term: "entertain",
    content: "entertaining, entertainment, entertainer",
  },
  {
    term: "excite",
    content: "(un)exciting, excited(ly), excitement",
  },
  { term: "fame", content: "(in)famous(ly)" },
  {
    term: "involve",
    content: "(un)involved, involvement",
  },
  {
    term: "perform",
    content: "performing, performance, performer",
  },
  {
    term: "popular",
    content: "unpopular, popularly, popularity",
  },
  { term: "say", content: "saying" },
  {
    term: "suggest",
    content: "suggested, suggestive(ly), suggestion",
  },
  {
    term: "vary",
    content: "(in)variable, (in)variably, varying, varied, various(ly), variation, variety",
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

export function Unit24Overview() {
  return (
    <article id="b2-u24-overview" className="c1-overview">
      <h2>Unit 24 · Vocabulary · Entertainment</h2>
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
