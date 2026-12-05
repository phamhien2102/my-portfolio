import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "employer / employee / staff",
  "job / work / career",
  "earn / win / gain",
  "raise / rise",
  "wage(s) / salary / pay",
  "commute / deliver",
  "retire / resign",
  "fire / sack / make redundant",
  "overtime / promotion / pension",
  "company / firm / business",
  "union / charity",
];

const phrasal: TermRow[] = [
  { term: "back out", content: "decide not to do sth you agreed to do" },
  { term: "bring out", content: "produce and start to sell a new product" },
  { term: "close down", content: "stop operating (for companies)" },
  {
    term: "see through (to)",
    content: "continue (or help to continue) to the end of sth unpleasant or difficult",
  },
  { term: "see to", content: "deal with" },
  {
    term: "set to",
    content: "start doing sth in a determined or enthusiastic way",
  },
  {
    term: "set out",
    content: "start working on sth in order to achieve an aim",
  },
  { term: "set up", content: "start (a business, organisation, etc)" },
  { term: "slow down", content: "decrease speed" },
  { term: "speed up", content: "increase speed" },
  {
    term: "stand in for",
    content: "do sb's job for them while they are not available",
  },
  {
    term: "take on",
    content: "start to employ; accept (work or responsibility)",
  },
  { term: "take over", content: "take control of (a business, etc)" },
  { term: "turn down", content: "not accept (an offer, request, etc)" },
];

const collocations: TermRow[] = [
  {
    term: "agreement",
    content: "come to/reach (an) agreement (on/about sth); in agreement (on/about/with) sth",
  },
  {
    term: "arrangement",
    content: "make an arrangement (with/for sb) (to do); have an arrangement (with sb) (to do)",
  },
  {
    term: "business",
    content:
      "do business (with sb); in business; go somewhere on business; business trip; small business; big business",
  },
  {
    term: "complaint",
    content: "have/make a complaint (about sth) (to sb); letter of complaint (to sb) (about sth)",
  },
  {
    term: "day",
    content: "have/take/get a day off; day job; day trip; day by day; the other/next day",
  },
  {
    term: "decision",
    content: "make/take a decision (to do sth); come to/reach/make a decision (about sth)",
  },
  {
    term: "duty",
    content: "do one's duty; a sense of duty; on/off duty; have a duty to sb/to do",
  },
  {
    term: "effort",
    content: "make an effort (to do); put effort into sth/doing",
  },
  {
    term: "experience",
    content:
      "have an experience; have/gain/get experience in/of sth/doing; experienced in/at sth/doing",
  },
  {
    term: "hold",
    content: "put/keep sb on hold; hold on (to sth); hold sth",
  },
  {
    term: "interest",
    content:
      "have/take/express an interest in sth/doing; in your interest to do; earn/get/pay interest",
  },
  {
    term: "interview",
    content: "have/go to/attend an interview; job interview",
  },
  {
    term: "job",
    content: "do a job; have a job (to do); apply for a job; take/get a job; in a job",
  },
  {
    term: "work",
    content:
      "do some work; have work to do; go to work; at work; work hard; out of work; place of work",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "absent",
    content: (
      <>
        <strong>absent</strong> from sth
      </>
    ),
  },
  {
    term: "apply",
    content: (
      <>
        <strong>apply</strong> for sth; <strong>apply</strong> in writing
      </>
    ),
  },
  {
    term: "attach",
    content: (
      <>
        <strong>attach</strong> sth to sth; attached to sth
      </>
    ),
  },
  {
    term: "begin",
    content: (
      <>
        <strong>begin</strong> doing/to do/sth; <strong>begin</strong> by doing
      </>
    ),
  },
  {
    term: "depend",
    content: (
      <>
        <strong>depend</strong> on sth/sb
      </>
    ),
  },
  {
    term: "experienced",
    content: (
      <>
        <strong>experienced</strong> in/at sth/doing
      </>
    ),
  },
  {
    term: "good",
    content: (
      <>
        <strong>good</strong> for sb (to do sth); <strong>good</strong> at sth/doing;{" "}
        <strong>good</strong> to sb
      </>
    ),
  },
  {
    term: "qualify",
    content: (
      <>
        <strong>qualify</strong> as/in sth
      </>
    ),
  },
  {
    term: "responsible",
    content: (
      <>
        <strong>responsible</strong> for sth/doing
      </>
    ),
  },
  {
    term: "specialise",
    content: (
      <>
        <strong>specialise</strong> in sth/doing
      </>
    ),
  },
  {
    term: "train",
    content: (
      <>
        <strong>train</strong> to do
      </>
    ),
  },
  {
    term: "work",
    content: (
      <>
        <strong>work</strong> as/at/in sth; <strong>work</strong> for sb
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  { term: "add", content: "added, addition, additional(ly)" },
  {
    term: "apply",
    content: "(in)applicable, applied, applicant, application",
  },
  { term: "commerce", content: "commercial(ly)" },
  { term: "dedicate", content: "dedicated, dedication" },
  { term: "effect", content: "(in)effective(ly)" },
  {
    term: "employ",
    content: "(un)employed, (un)employable, (un)employment, employer, employee",
  },
  {
    term: "help",
    content: "(un)helpful(ly), helpless(ly), helping, helper",
  },
  { term: "industry", content: "industrial(ly), industrious(ly)" },
  { term: "machine", content: "machinery" },
  { term: "manage", content: "managing, management, manager" },
  { term: "meet", content: "met, meeting" },
  { term: "profession", content: "(un)professional(ly)" },
  {
    term: "qualify",
    content: "(un)qualified, qualifying, qualification",
  },
  {
    term: "responsible",
    content: "irresponsible, (ir)responsibly, (ir)responsibility",
  },
  { term: "supervise", content: "supervision, supervisor" },
  { term: "work", content: "working, (un)workable, worker, works" },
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

export function Unit28Overview() {
  return (
    <article id="b2-u28-overview" className="c1-overview">
      <h2>Unit 28 · Vocabulary · Work and business</h2>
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
