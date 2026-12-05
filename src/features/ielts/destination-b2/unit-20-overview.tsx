import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "urban / suburban / rural",
  "smog / fog / smoke / mist",
  "weather / climate",
  "forecast / prediction",
  "waste / litter / rubbish",
  "clean / clear",
  "pour / drizzle / flood",
  "environment / surroundings",
  "wind / air",
  "reservoir / lake / puddle / pond",
  "thunder / lightning",
  "global / worldwide",
  "plain / land / field / desert",
  "extinct / endangered",
  "recycle / reuse",
];

const phrasal: TermRow[] = [
  { term: "call for", content: "require; need; demand" },
  { term: "call off", content: "cancel" },
  {
    term: "clear up",
    content: "become brighter and better (for weather)",
  },
  {
    term: "cut off",
    content: "make a place difficult or impossible to enter, leave or communicate with; disconnect",
  },
  {
    term: "die down",
    content: "become less noisy, powerful or active",
  },
  { term: "do up", content: "repair, paint or improve" },
  {
    term: "face up to",
    content: "accept sth and try to deal with it",
  },
  {
    term: "get (sb) down",
    content: "make sb feel sad or lose hope",
  },
  {
    term: "put down to",
    content: "suggest that sth is the result of",
  },
  { term: "put out", content: "make something stop burning" },
  {
    term: "set in",
    content:
      "start and be likely to continue for a while (for rain, winter, an economic depression, etc)",
  },
  {
    term: "stand for",
    content: "represent (for abbreviations and symbols); put up with",
  },
  {
    term: "tear down",
    content: "destroy or remove (for buildings, statues, etc)",
  },
  { term: "throw away", content: "get rid of, discard" },
];

const collocations: TermRow[] = [
  {
    term: "control",
    content: "lose/take/have control (of sth); in control; out of control",
  },
  {
    term: "effect",
    content: "have an effect (on sth/sb); take effect",
  },
  {
    term: "end",
    content:
      "in the end; at the end (of sth); come to an end; come to/reach the end (of sth); happy ending",
  },
  {
    term: "floor",
    content: "on the floor; on the ground/first/second/etc floor",
  },
  {
    term: "fuss",
    content: "make/cause a fuss (about sth/doing)",
  },
  {
    term: "long",
    content:
      "(for) as long as; (for) a long time; take a long time (to do); long to do; long for sth (to do)",
  },
  {
    term: "look",
    content: "have/take a look at sth/sb; look like sth/sb; look at/for sth/sb",
  },
  {
    term: "mess",
    content: "make a mess (of sth); in a mess",
  },
  {
    term: "responsibility",
    content: "have/take (the) responsibility for sth/doing",
  },
  {
    term: "shower",
    content: "take/have a shower; a rain shower; a light/heavy shower of rain",
  },
  {
    term: "sight",
    content: "catch/lose sight of sth/sb; in sight of sth; at first sight",
  },
  {
    term: "waste",
    content: "a waste of time; waste your time; industrial/household waste",
  },
  {
    term: "weather",
    content: "weather forecast; under the weather",
  },
  {
    term: "world",
    content:
      "all over the world; around the world; throughout the world; the whole world; in the world; world record",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "aware",
    content: (
      <>
        <strong>aware</strong> of sth; <strong>aware</strong> that
      </>
    ),
  },
  {
    term: "covered",
    content: (
      <>
        <strong>covered</strong> in/with sth
      </>
    ),
  },
  {
    term: "disappointed",
    content: (
      <>
        <strong>disappointed</strong> with/by sth; in sb
      </>
    ),
  },
  {
    term: "except",
    content: (
      <>
        <strong>except</strong> (for) sth/doing
      </>
    ),
  },
  {
    term: "expect",
    content: (
      <>
        <strong>expect</strong> sth/sb (to do); <strong>expect</strong> that
      </>
    ),
  },
  {
    term: "familiar",
    content: (
      <>
        <strong>familiar</strong> with sth; <strong>familiar</strong> to sb
      </>
    ),
  },
  {
    term: "famous",
    content: (
      <>
        <strong>famous</strong> for sth/doing
      </>
    ),
  },
  {
    term: "glance",
    content: (
      <>
        <strong>glance</strong> at sth/sb
      </>
    ),
  },
  {
    term: "hard",
    content: (
      <>
        <strong>hard</strong> to do; <strong>hard</strong> doing
      </>
    ),
  },
  {
    term: "prevent",
    content: (
      <>
        <strong>prevent</strong> sth; <strong>prevent</strong> sb from doing;{" "}
        <strong>prevent</strong> sth from happening
      </>
    ),
  },
  {
    term: "short",
    content: (
      <>
        <strong>short</strong> of sth; <strong>short</strong> on sth
      </>
    ),
  },
  {
    term: "warn",
    content: (
      <>
        <strong>warn</strong> sb about/against sth/doing; <strong>warn</strong> sb of sth;{" "}
        <strong>warn</strong> sb not to do; <strong>warn</strong> (sb) that
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  {
    term: "accurate",
    content: "accurately, inaccurate(ly), (in)accuracy",
  },
  {
    term: "danger",
    content: "dangerous(ly); endanger; endangered",
  },
  {
    term: "develop",
    content: "(un)developed, developing, developer, development",
  },
  {
    term: "environment",
    content: "environmental(ly), environmentalist",
  },
  {
    term: "extreme",
    content: "extremely, extremity, extremist",
  },
  {
    term: "freeze",
    content: "froze, frozen, freezing, freezer",
  },
  { term: "globe", content: "global(ly)" },
  { term: "great", content: "greatly, greatness" },
  {
    term: "harm",
    content: "harmful(ly), harmless(ly), (un)harmed",
  },
  { term: "likely", content: "unlikely, likelihood" },
  { term: "low", content: "lower, lowness" },
  { term: "nature", content: "(un)natural(ly)" },
  {
    term: "neighbour",
    content: "neighbourly, neighbouring, neighbourhood",
  },
  {
    term: "pollute",
    content: "(un)polluted, pollution, pollutant",
  },
  {
    term: "reside",
    content: "residential, resident, residence",
  },
  { term: "sun", content: "sunny, sunshine" },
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

export function Unit20Overview() {
  return (
    <article id="b2-u20-overview" className="c1-overview">
      <h2>Unit 20 · Vocabulary · Weather and the environment</h2>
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
