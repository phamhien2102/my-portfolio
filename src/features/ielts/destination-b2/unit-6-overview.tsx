import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: string };

const contrast: string[] = [
  "artificial / false",
  "natural / physical",
  "true / accurate",
  "method / way",
  "engine / machine / motor",
  "aim / cause / reason",
  "estimate / calculate",
  "electric / electronic",
  "invent / discover",
  "research / experiment",
  "progress / development",
  "modern / new",
  "industry / factory",
  "award / reward",
  "take place / occur",
];

const phrasal: TermRow[] = [
  { term: "break down", content: "stop working (for a machine, etc)" },
  { term: "carry out", content: "perform an experiment, etc" },
  { term: "come off", content: "succeed" },
  { term: "come on", content: "develop or make progress" },
  { term: "come up with", content: "think of (an idea, a plan, etc)" },
  { term: "cut off", content: "stop the supply of sth" },
  { term: "find out", content: "discover information, etc" },
  { term: "give off", content: "produce sth such as heat or a smell" },
  { term: "narrow down", content: "reduce the number of possibilities" },
  { term: "plug in", content: "connect to the electricity supply" },
  { term: "put through", content: "connect by phone" },
  { term: "turn into", content: "change into sth different" },
  { term: "turn off", content: "stop a machine working" },
  { term: "work out", content: "find the solution to a problem, etc" },
];

const collocations: TermRow[] = [
  {
    term: "attempt",
    content: "make an attempt (at sth/doing / to do); attempt to do; in an attempt to do",
  },
  { term: "average", content: "on average" },
  {
    term: "beginning",
    content: "in the beginning; at the beginning (of sth); beginning with",
  },
  { term: "bottom", content: "at/on the bottom (of sth)" },
  { term: "cause", content: "(be/find/look for/etc) the cause of sth" },
  {
    term: "conclusion",
    content: "come to/reach the conclusion (that); in conclusion",
  },
  {
    term: "experiment",
    content: "do/perform/carry out an experiment (on sth); experiment with sth/doing",
  },
  {
    term: "fact",
    content: "in fact; as a matter of fact; the fact (of the matter) is (that); face the facts",
  },
  {
    term: "introduction",
    content: "with the introduction of sth; an introduction to sth/sb",
  },
  { term: "phone call", content: "make/receive/get a phone call" },
  { term: "photo(graph)", content: "take a photo (of sth/sb)" },
  { term: "research", content: "carry out / do research (on/into sth)" },
];

const wordPatterns: TermRow[] = [
  { term: "cause", content: "cause sth (to do)" },
  {
    term: "consider",
    content:
      "consider sth/doing; consider if/whether; consider sb for sth; consider it strange, etc (for sb to do)",
  },
  { term: "discuss", content: "discuss sth/doing (with sb)" },
  { term: "explain", content: "explain that; explain sth (to sb)" },
  { term: "intend", content: "intend to do/doing" },
  {
    term: "know",
    content: "know (about) sth/doing; know of sb; be known as sth",
  },
  {
    term: "look",
    content: "look at/for sth/sb; look forward to sth/doing",
  },
  { term: "manage", content: "manage to do" },
  { term: "plan", content: "plan sth; plan to do" },
  {
    term: "possible",
    content: "possible (for sb) to do; find sth possible; find it impossible to do",
  },
  {
    term: "result",
    content:
      "result of sth/doing; result in sth; result in (your) doing; result from sth/doing; as a result of sth",
  },
  {
    term: "wonder",
    content: "wonder about sth/doing; wonder if/whether/why",
  },
];

const wordFormation: TermRow[] = [
  { term: "appear", content: "appearance, apparently" },
  { term: "build", content: "builder, building" },
  { term: "discover", content: "discovery" },
  { term: "explain", content: "explanation" },
  { term: "important", content: "unimportant, importance, importantly" },
  { term: "introduce", content: "introduction, introductory" },
  { term: "invent", content: "inventor, invention" },
  { term: "observe", content: "observer, observation" },
  { term: "possible", content: "impossible, (im)possibility, (im)possibly" },
  { term: "psychology", content: "psychologist, psychological(ly)" },
  { term: "research", content: "researcher" },
  { term: "revolution", content: "revolutionary" },
  { term: "science", content: "scientist, (un)scientific(ally)" },
  {
    term: "technology",
    content: "technological(ly), technical(ly); technician, technique",
  },
  { term: "wood", content: "wooden" },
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

export function Unit6Overview() {
  return (
    <article id="b2-u6-overview" className="c1-overview">
      <h2>Unit 6 · Vocabulary · Science and technology</h2>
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
