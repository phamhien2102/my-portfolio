import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "prescription / recipe",
  "operation / surgery",
  "sore / hurt / pain",
  "illness / disease",
  "injured / damaged",
  "thin / slim",
  "remedy / cure / therapy",
  "effect / result",
  "healthy / fit",
  "examine / investigate",
  "infection / pollution",
  "plaster / bandage",
  "ward / clinic",
  "dose / fix",
  "fever / rash",
];

const phrasal: TermRow[] = [
  {
    term: "break out",
    content: "start suddenly (for a war, fire, etc)",
  },
  { term: "bring on", content: "cause (an illness, etc)" },
  {
    term: "come down with",
    content: "start to suffer from a minor illness",
  },
  { term: "come round/to", content: "become conscious" },
  {
    term: "cut down (on)",
    content: "do less of (smoking, etc); reduce an amount of",
  },
  { term: "feel up to", content: "feel well enough to do" },
  { term: "get over", content: "recover from (an illness, etc)" },
  { term: "give up", content: "stop doing sth you do regularly" },
  { term: "look after", content: "take care of" },
  { term: "pass out", content: "suddenly become unconscious" },
  { term: "pull through", content: "survive (a serious illness, etc)" },
  { term: "put down", content: "kill (a sick/old animal)" },
  { term: "put on", content: "gain (weight)" },
  {
    term: "wear off",
    content: "stop being effective (for a drug, etc)",
  },
];

const collocations: TermRow[] = [
  {
    term: "alternative",
    content: "alternative medicine/therapy; find an alternative (to sth)",
  },
  {
    term: "appointment",
    content: "make/have/break an appointment",
  },
  {
    term: "bath",
    content: "have/take a bath; run a bath (for sb)",
  },
  { term: "danger", content: "in danger; out of danger" },
  {
    term: "exercise",
    content: "do an exercise; do exercise; take/get (some) exercise",
  },
  {
    term: "fit",
    content: "get/stay/keep/be fit; fit and healthy",
  },
  {
    term: "good",
    content: "do sb good; sth does you good; good for sb (to do)",
  },
  {
    term: "health",
    content: "in good/bad/poor/etc health; health centre; health care",
  },
  {
    term: "injection",
    content: "have an injection (for/against sth); give sb an injection",
  },
  {
    term: "medicine",
    content:
      "take/prescribe medicine; practise/study medicine; the best medicine; alternative medicine",
  },
  {
    term: "shape",
    content: "get in/into shape; stay/keep in shape; the shape of sth; in the shape of",
  },
  {
    term: "spread",
    content: "spread sth; spread sth over/on sth; spread to a place",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "addicted",
    content: (
      <>
        <strong>addicted</strong> to sth
      </>
    ),
  },
  {
    term: "attempt",
    content: (
      <>
        <strong>attempt</strong> to do
      </>
    ),
  },
  {
    term: "benefit",
    content: (
      <>
        <strong>benefit</strong> from sth; a <strong>benefit</strong> of sth
      </>
    ),
  },
  {
    term: "complain",
    content: (
      <>
        <strong>complain</strong> (to sb) (about sth/sb doing); <strong>complain</strong> of sth
      </>
    ),
  },
  {
    term: "cope",
    content: (
      <>
        <strong>cope</strong> with sth/doing
      </>
    ),
  },
  {
    term: "inject",
    content: (
      <>
        <strong>inject</strong> sth into sth/sb
      </>
    ),
  },
  {
    term: "lead",
    content: (
      <>
        <strong>lead</strong> to sth/(your) doing
      </>
    ),
  },
  {
    term: "likely",
    content: (
      <>
        <strong>likely</strong> to do; it is (un)<strong>likely</strong> that
      </>
    ),
  },
  {
    term: "need",
    content: (
      <>
        <strong>need</strong> to do; <strong>need</strong> doing; in <strong>need</strong> of; no{" "}
        <strong>need</strong> for
      </>
    ),
  },
  {
    term: "operate",
    content: (
      <>
        <strong>operate</strong> on sb/sth
      </>
    ),
  },
  {
    term: "suffer",
    content: (
      <>
        <strong>suffer</strong> from sth; <strong>suffer</strong> sth
      </>
    ),
  },
  {
    term: "tired",
    content: (
      <>
        <strong>tired</strong> of sth/doing
      </>
    ),
  },
  {
    term: "try",
    content: (
      <>
        <strong>try</strong> to do; <strong>try</strong> sth/sb/doing; <strong>try</strong> and do
      </>
    ),
  },
  {
    term: "worry",
    content: (
      <>
        <strong>worry</strong> about sth/sb doing; <strong>worried</strong> that;{" "}
        <strong>worried</strong> about/by
      </>
    ),
  },
  {
    term: "worth",
    content: (
      <>
        <strong>worth</strong> sth/doing
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  { term: "allergy", content: "allergic" },
  { term: "aware", content: "unaware, awareness" },
  { term: "benefit", content: "beneficial" },
  {
    term: "comfort",
    content: "discomfort, (un)comfortable, (un)comfortably",
  },
  { term: "emphasis", content: "emphasise, emphatic" },
  { term: "fit", content: "unfit, fitness" },
  { term: "ill", content: "illness" },
  { term: "inject", content: "injection" },
  { term: "injure", content: "injury, injuries" },
  {
    term: "operate",
    content: "operation, operator, operating, cooperate, cooperation, (un)cooperative",
  },
  { term: "poison", content: "poisonous, poisoning" },
  { term: "recover", content: "recovery" },
  { term: "strong", content: "strength, strengthen, strongly" },
  { term: "surgery", content: "surgeon, surgical(ly)" },
  { term: "treat", content: "treatment" },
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

export function Unit14Overview() {
  return (
    <article id="b2-u14-overview" className="c1-overview">
      <h2>Unit 14 · Vocabulary · Health and fitness</h2>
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
