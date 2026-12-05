import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "proof / evidence",
  "suspect / arrest / charge",
  "suspect / accused",
  "decision / verdict",
  "commit / break",
  "rule / law / justice / right",
  "judge / jury",
  "prosecute / persecute",
  "capital punishment / corporal punishment",
  "robber / burglar / thief",
  "vandal / hooligan",
  "sentence / imprison",
  "innocent / guilty",
  "witness / bystander",
  "lawyer / solicitor",
];

const phrasal: TermRow[] = [
  { term: "back down", content: "stop demanding sth, stop saying that you will do sth" },
  { term: "break out", content: "escape (from prison)" },
  { term: "bring in", content: "introduce a new law or system" },
  {
    term: "chase after",
    content: "follow sb/sth quickly in order to catch them",
  },
  { term: "come forward", content: "offer help or information" },
  { term: "get away with", content: "escape punishment for" },
  {
    term: "go off",
    content: "explode; be fired (for a gun, usually accidentally)",
  },
  { term: "hand in", content: "give to a person in authority" },
  {
    term: "hold up",
    content: "rob while threatening violence; delay",
  },
  {
    term: "let off",
    content: "give little or no punishment; make a bomb, etc explode",
  },
  { term: "look into", content: "investigate" },
  { term: "make off", content: "escape" },
  { term: "take down", content: "write down what someone says" },
  {
    term: "take in",
    content: "trick sb into believing sth that is not true",
  },
];

const collocations: TermRow[] = [
  {
    term: "account",
    content: "on account of; take into account; account for sth",
  },
  {
    term: "advantage",
    content:
      "take advantage of sth/sb; have an advantage over sth/sb; at an advantage; an/one/etc advantage (of sth)",
  },
  {
    term: "blame",
    content:
      "be to blame (for sth/doing); get/take the blame (for sth/doing); put the blame on sth/sb; blame sth (on sb); blame sb for sth/doing",
  },
  { term: "damage", content: "do/cause damage (to sth)" },
  { term: "fault", content: "at fault; find fault with sth/sb" },
  { term: "intention", content: "have the/no intention of doing" },
  {
    term: "mistake",
    content: "make a mistake; a mistake (to do); mistake sb for sb; do sth by mistake",
  },
  { term: "necessary", content: "necessary (for sb) to do" },
  {
    term: "order",
    content: "in order; put sth in order; in order to do; give an order (to sb) (to do)",
  },
  {
    term: "permission",
    content:
      "give sb permission to do; ask (sb) for permission to do; have/ask for/get permission (from sb) to do",
  },
  { term: "purpose", content: "do sth on purpose; purpose of sth" },
  { term: "reason", content: "reason why; reason for sth; reason with sb" },
  {
    term: "solution",
    content: "have/find/think of/work out/come up with/figure out a solution (to sth)",
  },
  {
    term: "wrong",
    content: "do wrong; do the wrong thing; the wrong thing to do; go wrong; the wrong way up",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "accuse",
    content: (
      <>
        <strong>accuse</strong> sb of sth/doing
      </>
    ),
  },
  {
    term: "arrest",
    content: (
      <>
        <strong>arrest</strong> sb for sth/doing
      </>
    ),
  },
  {
    term: "charge",
    content: (
      <>
        <strong>charge</strong> sb with sth
      </>
    ),
  },
  {
    term: "claim",
    content: (
      <>
        <strong>claim</strong> to be/do; <strong>claim that</strong>
      </>
    ),
  },
  {
    term: "deny",
    content: (
      <>
        <strong>deny</strong> sth/doing
      </>
    ),
  },
  {
    term: "doubt",
    content: (
      <>
        <strong>doubt</strong> sth; <strong>doubt that</strong>; <strong>doubt if/whether</strong>
      </>
    ),
  },
  {
    term: "forgive",
    content: (
      <>
        <strong>forgive</strong> sb for sth/doing
      </>
    ),
  },
  {
    term: "glimpse",
    content: (
      <>
        <strong>glimpse</strong> sth; catch a <strong>glimpse</strong> of sth
      </>
    ),
  },
  {
    term: "guilty",
    content: (
      <>
        <strong>guilty</strong> of sth/doing
      </>
    ),
  },
  {
    term: "legal",
    content: (
      <>
        <strong>legal</strong> (for sb) to do
      </>
    ),
  },
  {
    term: "make",
    content: (
      <>
        <strong>make</strong> sb do; be <strong>made</strong> to do
      </>
    ),
  },
  {
    term: "refuse",
    content: (
      <>
        <strong>refuse</strong> to do sth; <strong>refuse</strong> sth
      </>
    ),
  },
  {
    term: "respect",
    content: (
      <>
        <strong>respect</strong> sth; <strong>respect</strong> sb for sth/doing; have{" "}
        <strong>respect</strong> for sth/sb
      </>
    ),
  },
  {
    term: "threaten",
    content: (
      <>
        <strong>threaten</strong> to do; <strong>threaten</strong> sb with sth
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  { term: "accuse", content: "accused, accusation" },
  { term: "addict", content: "addicted, addictive, addiction" },
  { term: "convict", content: "convicted, conviction" },
  { term: "crime", content: "criminal" },
  { term: "evident", content: "evidence, evidently" },
  { term: "forge", content: "forgery, forger" },
  { term: "honest", content: "dishonest, (dis)honesty, (dis)honestly" },
  {
    term: "investigate",
    content: "investigative, investigation, investigator",
  },
  { term: "law", content: "lawyer, (un)lawful" },
  { term: "murder", content: "murderer" },
  { term: "offence", content: "offensive, offend, offender" },
  { term: "prison", content: "prisoner, imprison(ed), imprisonment" },
  { term: "prove", content: "proof, (un)proven, disprove" },
  { term: "rob", content: "robbery, robber" },
  { term: "secure", content: "insecure, (in)security" },
  { term: "theft", content: "thief" },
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

export function Unit12Overview() {
  return (
    <article id="b2-u12-overview" className="c1-overview">
      <h2>Unit 12 · Vocabulary · The law and crime</h2>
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
