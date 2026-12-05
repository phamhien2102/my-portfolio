import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "take / pass",
  "read / study",
  "test / exam",
  "primary / secondary / high",
  "colleague / classmate",
  "prefect / pupil / student",
  "qualifications / qualities",
  "count / measure",
  "degree / certificate / results",
  "speak / talk",
  "lesson / subject",
  "achieve / reach",
  "task / effort",
  "know / recognise",
  "teach / learn",
];

const phrasal: TermRow[] = [
  { term: "catch on", content: "understand" },
  {
    term: "come (a)round (to)",
    content: "be persuaded to change your mind (about)",
  },
  { term: "cross out", content: "draw a line through sth written" },
  {
    term: "dawn on",
    content: "if something dawns on you, you realise it for the first time",
  },
  { term: "deal with", content: "handle, cope with" },
  {
    term: "drop out (of)",
    content: "leave school, etc before you have finished a course",
  },
  { term: "get at", content: "try to express" },
  { term: "get on with", content: "continue doing" },
  {
    term: "give in",
    content: "stop making an effort to achieve sth difficult",
  },
  { term: "keep up with", content: "stay at the same level as" },
  {
    term: "sail through",
    content: "do something or deal with something very easily",
  },
  {
    term: "set out",
    content: "explain, describe or arrange sth in a clear and detailed way",
  },
  { term: "think over", content: "consider" },
];

const collocations: TermRow[] = [
  {
    term: "attention",
    content: "pay attention (to sth/sb); attract (sb's) attention; draw (sb's) attention to sth",
  },
  {
    term: "break",
    content:
      "have/take a break (from sth/doing); lunch break; tea break; commercial break; give sb a break",
  },
  {
    term: "discussion",
    content: "have a discussion (with sb) about/on sth/doing",
  },
  {
    term: "exam",
    content: "take/do/have/pass/fail an exam; sit (for) an exam",
  },
  {
    term: "homework",
    content: "do your homework; have homework (to do)",
  },
  {
    term: "idea",
    content: "question an idea; have an idea; bright idea; have no idea (about)",
  },
  {
    term: "learn",
    content: "have a lot to learn about sth/doing; learn (how) to do",
  },
  {
    term: "lesson",
    content: "go to/have a lesson; double lesson; learn a/your lesson; teach sb a lesson",
  },
  {
    term: "mind",
    content:
      "make up your mind (about sth/doing); bear (sth) in mind; in two minds about sth/doing; change your mind (about sth/doing); cross your mind; to my mind; (not) mind if",
  },
  {
    term: "opinion",
    content:
      "in my opinion; give/express your/an opinion (of/about sth/doing); hold/have an opinion (of/about sth/doing)",
  },
  {
    term: "pass",
    content: "pass sth (over) to sb; pass an exam/test/etc; pass a building/etc",
  },
  {
    term: "point",
    content:
      "see/take sb's point (about sth/doing); (see) the point in/of sth/doing; there's no point in sth/doing; make a point (of doing)",
  },
  {
    term: "sense",
    content: "make sense of sth; it makes sense (to do); sense of humour/taste/sight/etc",
  },
  {
    term: "suggestion",
    content: "make/accept a suggestion",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "able",
    content: (
      <>
        <strong>able</strong> to do
      </>
    ),
  },
  {
    term: "admire",
    content: (
      <>
        <strong>admire</strong> sb (for sth/doing)
      </>
    ),
  },
  {
    term: "boast",
    content: (
      <>
        <strong>boast</strong> of/about sth/doing (to sb)
      </>
    ),
  },
  {
    term: "capable",
    content: (
      <>
        <strong>capable</strong> of doing
      </>
    ),
  },
  {
    term: "congratulate",
    content: (
      <>
        <strong>congratulate</strong> sb on sth/doing
      </>
    ),
  },
  {
    term: "fail",
    content: (
      <>
        <strong>fail</strong> to do
      </>
    ),
  },
  {
    term: "hope",
    content: (
      <>
        <strong>hope</strong> to do; <strong>hope</strong> that
      </>
    ),
  },
  {
    term: "learn",
    content: (
      <>
        <strong>learn</strong> about sth/doing; <strong>learn</strong> to do; <strong>learn</strong>{" "}
        by doing
      </>
    ),
  },
  {
    term: "settle",
    content: (
      <>
        <strong>settle</strong> for/on sth
      </>
    ),
  },
  {
    term: "similar",
    content: (
      <>
        <strong>similar</strong> to sth/sb/doing
      </>
    ),
  },
  {
    term: "study",
    content: (
      <>
        <strong>study</strong> sth; for sth
      </>
    ),
  },
  {
    term: "succeed",
    content: (
      <>
        <strong>succeed</strong> in sth/doing
      </>
    ),
  },
  {
    term: "suitable",
    content: (
      <>
        <strong>suitable</strong> for sth/doing; <strong>suitable</strong> to do
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  { term: "academy", content: "academic, academically" },
  {
    term: "attend",
    content: "attention, (in)attentive(ly), attendance, attendant",
  },
  { term: "behave", content: "behaviour" },
  { term: "certify", content: "certificate, certified" },
  {
    term: "educate",
    content: "education, educator, educational(ly)",
  },
  { term: "fail", content: "failure, failing" },
  { term: "improve", content: "improvement, improved" },
  { term: "intense", content: "intensity, intensify, intensely" },
  {
    term: "literate",
    content: "illiterate, (il)literacy, literature",
  },
  {
    term: "reason",
    content: "(un)reasonable, (un)reasonably, reasoning",
  },
  { term: "revise", content: "revision, revised" },
  { term: "scholar", content: "scholarship, scholarly, scholastic" },
  { term: "solve", content: "solution, (un)solvable" },
  { term: "study", content: "student, studies, studious" },
  { term: "teach", content: "teacher, taught" },
  {
    term: "think",
    content: "thought, (un)thinkable, thoughtful, thoughtless",
  },
  {
    term: "understand",
    content: "(mis)understanding, (mis)understood, understandable, understandably",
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

export function Unit18Overview() {
  return (
    <article id="b2-u18-overview" className="c1-overview">
      <h2>Unit 18 · Vocabulary · Education and learning</h2>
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
