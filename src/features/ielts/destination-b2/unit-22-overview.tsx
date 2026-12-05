import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "economic / economical",
  "discount / offer",
  "till / checkout",
  "receipt / bill",
  "price / cost",
  "products / goods",
  "make / brand",
  "change / cash",
  "refund / exchange",
  "bargain / sale",
  "wealth / fortune",
  "fake / plastic",
];

const phrasal: TermRow[] = [
  { term: "bank on", content: "depend on sth happening" },
  { term: "come across", content: "find sth or meet sb by chance" },
  {
    term: "come by",
    content: "get sth, especially sth that is hard to get",
  },
  { term: "come into", content: "inherit" },
  {
    term: "do without",
    content: "live without (sth you can't afford)",
  },
  { term: "get by", content: "manage to survive (financially)" },
  { term: "get through", content: "use all of; finish" },
  {
    term: "give away",
    content: "give free of charge; reveal sth you are trying to hide",
  },
  { term: "live on", content: "use as a source of money" },
  { term: "look round", content: "examine (a place)" },
  {
    term: "make out",
    content: "write all the necessary information on a cheque, etc",
  },
  {
    term: "make up for",
    content: "provide sth good, so that sth bad seems less important",
  },
  {
    term: "put by",
    content: "save an amount of money for the future",
  },
  {
    term: "save up (for)",
    content: "save money little by little (for a specific purpose)",
  },
];

const collocations: TermRow[] = [
  {
    term: "amount",
    content: "an amount of sth; in large/small/etc amounts; amount to",
  },
  {
    term: "charge",
    content:
      "charge sb (an amount of money); pay a charge; take charge (of sth/doing); in charge (of sth/doing)",
  },
  {
    term: "debt",
    content: "in debt (to sb); get in/into debt; clear a debt; owe sb a debt of gratitude",
  },
  {
    term: "demand",
    content: "in demand; on demand; a demand for sth",
  },
  {
    term: "enough",
    content: "have enough (of sth); have enough sth (to do); enough is enough",
  },
  {
    term: "expense",
    content: "at sb's/your own expense; go to the expense of; business expense; expense account",
  },
  {
    term: "fortune",
    content: "make/earn/win/spend a fortune; cost (you) a fortune; make your fortune",
  },
  {
    term: "increase",
    content: "an increase in sth (of a certain amount); a wage/price increase",
  },
  {
    term: "least",
    content: "at least; at the very least; last but not least; to say the least",
  },
  {
    term: "money",
    content:
      "make/earn/win/save/have money; spend money (on sth/doing); short of money; do sth for the money",
  },
  {
    term: "notice",
    content: "notice sb doing/do; take notice of sth; at short notice; give sb notice of",
  },
  {
    term: "profit",
    content: "make a profit (from sth)",
  },
  {
    term: "save",
    content: "save money/time; save sth for later",
  },
  {
    term: "shopping",
    content: "do the shopping; go shopping; shopping centre; window shopping",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "afford",
    content: (
      <>
        <strong>afford</strong> to do
      </>
    ),
  },
  {
    term: "argue",
    content: (
      <>
        <strong>argue</strong> with sb; <strong>argue</strong> about sth/doing;{" "}
        <strong>argue</strong> that
      </>
    ),
  },
  {
    term: "beg",
    content: (
      <>
        <strong>beg</strong> sb (for sth); <strong>beg</strong> sb to do
      </>
    ),
  },
  {
    term: "belong",
    content: (
      <>
        <strong>belong</strong> to sb/sth
      </>
    ),
  },
  {
    term: "borrow",
    content: (
      <>
        <strong>borrow</strong> sth (from sb)
      </>
    ),
  },
  {
    term: "charge",
    content: (
      <>
        <strong>charge</strong> sb (for sth/doing)
      </>
    ),
  },
  {
    term: "demand",
    content: (
      <>
        <strong>demand</strong> sth (from sb); <strong>demand</strong> that
      </>
    ),
  },
  {
    term: "forget",
    content: (
      <>
        <strong>forget</strong> to do; <strong>forget</strong> doing; <strong>forget</strong> about
        sth/doing; <strong>forget</strong> if/whether
      </>
    ),
  },
  {
    term: "lend",
    content: (
      <>
        <strong>lend</strong> sth to sb; <strong>lend</strong> sb sth
      </>
    ),
  },
  {
    term: "pay",
    content: (
      <>
        <strong>pay</strong> sb (for sth/doing); <strong>pay</strong> sth (to sb)
      </>
    ),
  },
  {
    term: "profit",
    content: (
      <>
        <strong>profit</strong> from sth/doing
      </>
    ),
  },
  {
    term: "save",
    content: (
      <>
        <strong>save</strong> sb from sth/doing; <strong>save</strong> sth (for sth/sb)
      </>
    ),
  },
  {
    term: "spend",
    content: (
      <>
        <strong>spend</strong> sth (on sth/sb/doing)
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  {
    term: "accept",
    content: "acceptance, accepting, (un)acceptable, (un)acceptably",
  },
  { term: "assist", content: "assistance, assistant" },
  { term: "day", content: "daily, everyday" },
  {
    term: "economy",
    content: "economic, (un)economical(ly), economics, economist",
  },
  { term: "end", content: "endless(ly), ending, unending" },
  { term: "expense", content: "(in)expensive(ly), expenses" },
  { term: "finance", content: "financial(ly), finances" },
  { term: "invest", content: "investment, investor" },
  { term: "luxury", content: "luxuries, luxurious(ly)" },
  { term: "pay", content: "paid, payment, payable" },
  { term: "poor", content: "poorly, poverty" },
  {
    term: "real",
    content: "unreal, really, realise, realisation, reality, realistic(ally)",
  },
  {
    term: "value",
    content: "(in)valuable, (in)valuably, valueless, valuation",
  },
  { term: "wealth", content: "wealthy" },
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

export function Unit22Overview() {
  return (
    <article id="b2-u22-overview" className="c1-overview">
      <h2>Unit 22 · Vocabulary · Money and shopping</h2>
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
