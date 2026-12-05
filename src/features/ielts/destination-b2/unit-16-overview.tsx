import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "chop / slice / grate",
  "bake / grill / fry / roast / boil",
  "cook / cooker / chef",
  "oven / grill / hob",
  "kitchen / cuisine",
  "lunch / dinner",
  "plate / bowl / saucer / dish",
  "vegetable / vegetarian / vegan",
  "fast food / takeaway",
  "kettle / teapot",
  "freezer / fridge",
  "frozen / freezing",
  "mix / stir / whisk",
  "soft drink / fizzy drink",
  "menu / catalogue",
];

const phrasal: TermRow[] = [
  { term: "drop in (on)", content: "visit unexpectedly" },
  {
    term: "get on for",
    content: "be almost a particular time, number, age, etc",
  },
  { term: "go off", content: "be no longer fresh" },
  {
    term: "go on",
    content: "continue happening or doing sth; do sth after doing sth else",
  },
  {
    term: "go/come round",
    content: "go/come to sb's house to visit them",
  },
  { term: "keep on", content: "continue doing sth" },
  { term: "leave out", content: "not include" },
  {
    term: "put off",
    content: "make sb not want to do or not like sth",
  },
  { term: "run into", content: "meet by chance" },
  { term: "run out of", content: "not have any left" },
  {
    term: "take to",
    content: "begin to like; begin to do sth regularly",
  },
  { term: "try out", content: "experiment with" },
  {
    term: "turn out",
    content: "develop in a particular way or have a particular result",
  },
  {
    term: "turn up",
    content: "appear unexpectedly or without making a firm arrangement",
  },
];

const collocations: TermRow[] = [
  {
    term: "cook",
    content: "a good/great/etc cook; cook a meal/chicken/etc; do the cooking",
  },
  {
    term: "drink",
    content:
      "make (sb) a drink; have a drink (of sth); drink sth; drink to sb; drink to sb's health; drink a toast to sb",
  },
  { term: "feed", content: "feed an animal/etc; feed on sth" },
  { term: "fill", content: "fill sth (up); filled with sth; full of sth" },
  {
    term: "food",
    content: "make/prepare/cook/serve food; fast/junk food; pet food; health food",
  },
  {
    term: "meal",
    content: "make/cook/have a meal; go out for a meal",
  },
  {
    term: "note",
    content: "make/take/keep (a) note of sth; note sth (down)",
  },
  {
    term: "occasion",
    content: "on this/that occasion; on occasion; on the occasion of sth; special occasion",
  },
  {
    term: "recipe",
    content: "follow a recipe; recipe book; recipe for disaster",
  },
  {
    term: "table",
    content: "lay/set/clear the table; book/reserve a table",
  },
  {
    term: "wash",
    content: "wash the dishes; wash one's hands; do the washing-up; dishwasher; washing machine",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "associate",
    content: (
      <>
        <strong>associate</strong> sth/sb with sth/sb
      </>
    ),
  },
  {
    term: "careful",
    content: (
      <>
        <strong>careful</strong> with/about/of sth
      </>
    ),
  },
  {
    term: "choose",
    content: (
      <>
        <strong>choose</strong> between; <strong>choose</strong> to do
      </>
    ),
  },
  {
    term: "compliment",
    content: (
      <>
        <strong>compliment</strong> sb on sth
      </>
    ),
  },
  {
    term: "full",
    content: (
      <>
        <strong>full</strong> of sth
      </>
    ),
  },
  {
    term: "lack",
    content: (
      <>
        <strong>lack</strong> sth; <strong>lack</strong> of sth; <strong>lacking</strong> in sth
      </>
    ),
  },
  {
    term: "offer",
    content: (
      <>
        <strong>offer</strong> sb sth; <strong>offer</strong> sth (to sb); <strong>offer</strong> to
        do
      </>
    ),
  },
  {
    term: "regard",
    content: (
      <>
        <strong>regard</strong> sb as (being) sth
      </>
    ),
  },
  {
    term: "remember",
    content: (
      <>
        <strong>remember</strong> to do; <strong>remember</strong> sth/sb/doing;{" "}
        <strong>remember</strong> that
      </>
    ),
  },
  {
    term: "suggest",
    content: (
      <>
        <strong>suggest</strong> sth/doing (to sb); <strong>suggest</strong> that
      </>
    ),
  },
  {
    term: "tend",
    content: (
      <>
        <strong>tend</strong> to do
      </>
    ),
  },
  {
    term: "wait",
    content: (
      <>
        <strong>wait</strong> for sth/sb; <strong>wait</strong> (for sth) to do;{" "}
        <strong>wait</strong> and see
      </>
    ),
  },
  {
    term: "willing",
    content: (
      <>
        <strong>willing</strong> to do
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  { term: "anxious", content: "anxiously, anxiety" },
  { term: "appreciate", content: "(un)appreciative(ly), appreciation" },
  { term: "contain", content: "container, content(s)" },
  { term: "create", content: "creative(ly), creation, creativity, creator" },
  { term: "disgust", content: "disgusting, disgusted" },
  {
    term: "grow",
    content: "growth, grown-up, growing, grown, home-grown, grower",
  },
  { term: "mix", content: "mixed, mixture, mixer" },
  { term: "origin", content: "(un)original(ly), originate, originator" },
  { term: "prepare", content: "preparation, preparatory, (un)prepared" },
  {
    term: "safe",
    content: "unsafe, (un)safely, save, safety, saviour, saver",
  },
  { term: "surprise", content: "(un)surprising(ly), surprised" },
  { term: "sweet", content: "sweetly, sweetener, sweetness" },
  { term: "thorough", content: "thoroughly, thoroughness" },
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

export function Unit16Overview() {
  return (
    <article id="b2-u16-overview" className="c1-overview">
      <h2>Unit 16 · Vocabulary · Food and drink</h2>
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
