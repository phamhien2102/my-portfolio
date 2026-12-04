import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: string };

const topicGroups = [
  "pitch / track / court / course / ring / rink",
  "win / beat / score",
  "play / game",
  "spectator / viewer",
  "umpire / referee",
  "final / finale / end / ending",
  "bat / stick / rod / racket",
  "amateur / professional",
  "sport / athletics",
  "interval / half time",
  "draw / equal",
  "competitor / opponent",
];

const phrasal: TermRow[] = [
  {
    term: "bring forward",
    content: "change the date/time of an event so it happens earlier",
  },
  { term: "carry on", content: "continue" },
  {
    term: "get round to",
    content: "start (after planning to do sth for a long time)",
  },
  { term: "get up to", content: "do; do sth you should not do" },
  { term: "go in for", content: "enter (a competition, etc); like" },
  { term: "go off", content: "stop liking" },
  { term: "join in", content: "participate, take part" },
  {
    term: "knock out",
    content: "defeat and remove from a competition; make unconscious",
  },
  { term: "look out", content: "be careful" },
  { term: "pull out", content: "stop being involved in an activity" },
  { term: "put off", content: "delay, postpone" },
  { term: "put up with", content: "tolerate" },
  { term: "take to", content: "start (as a habit)" },
  {
    term: "take up",
    content: "start (a hobby, sport, etc); fill an amount of space/time",
  },
];

const collocations: TermRow[] = [
  {
    term: "best",
    content: "make the best of sth; do your best; the best at sth/doing",
  },
  {
    term: "chance",
    content:
      "have/take/get a chance to do; have a chance of doing; some/little/etc chance of (your) doing; the chances of (your) doing; take a chance (on sth); chance of a lifetime",
  },
  { term: "go", content: "your go; have a go" },
  { term: "height", content: "in height; afraid of heights; height of sth" },
  {
    term: "mad",
    content: "mad about/on sth/sb/doing; go/become mad",
  },
  {
    term: "pleasure",
    content: "take pleasure in sth/doing; gain/get pleasure from sth/doing",
  },
  { term: "popular", content: "popular with/among" },
  {
    term: "side",
    content: "(on) the opposite side; (on) the far side; side with sb; on the winning/losing side",
  },
  {
    term: "talent",
    content: "have a talent (for sth/doing); talent contest",
  },
  {
    term: "time",
    content:
      "on time; (just) in time; the whole time; high/about time; take your time (doing); take time to do; sth takes up (your) time; spend time doing; spend time on; at/for a certain time; time passes; find time to do; make/find time for; for the time being; have a good/nice time (doing); tell the time; free/spare/leisure time",
  },
  {
    term: "turn",
    content:
      "turn (a)round/away; turn sth over; in turn; take turns; take it in turn(s) (to do); your turn (to do)",
  },
];

const patterns: TermRow[] = [
  { term: "compete", content: "against/with sb; compete for/in sth" },
  { term: "concentrate", content: "on sth/doing" },
  {
    term: "difficult",
    content: "to do; find sth difficult; find it difficult to do",
  },
  { term: "fond", content: "of sth/sb/doing" },
  { term: "free", content: "to do; free from/of sth; free for sth" },
  { term: "interested", content: "in sth/doing" },
  { term: "involve", content: "sth/doing; involved in sth/doing" },
  { term: "listen", content: "to sth/sb" },
  { term: "love", content: "sth/sb/doing; love to do" },
  {
    term: "mean",
    content: "to do; it/this means that; it/this means sth/doing",
  },
  {
    term: "prefer",
    content:
      "to do (rather than [to] do); prefer sth (rather than sth); prefer sth/doing (to sth/doing)",
  },
  {
    term: "stop",
    content: "sth/doing; stop to do; stop sb from doing",
  },
  {
    term: "sure/certain",
    content: "make/be sure/certain that; sure/certain to do; be sure/certain of sth",
  },
];

const wordFormation: TermRow[] = [
  { term: "allow", content: "disallow, allowance, allowable" },
  {
    term: "associate",
    content: "disassociate, association, (un)associated",
  },
  {
    term: "compete",
    content: "competition, competitor, competitive(ly)",
  },
  { term: "enjoy", content: "enjoyment, enjoyable" },
  { term: "equip", content: "equipment, equipped" },
  { term: "fortune", content: "misfortune, (un)fortunate(ly)" },
  { term: "interest", content: "(un)interesting(ly)" },
  { term: "know", content: "knowledge, (un)knowledgeable" },
  { term: "lose", content: "lost, loss" },
  { term: "maintain", content: "maintenance" },
  { term: "medal", content: "medallist, medallion" },
  {
    term: "oppose",
    content: "opposition, opponent, opposite, opposing",
  },
  { term: "practice", content: "practise, (im)practical(ly)" },
  { term: "train", content: "retrain, trainer" },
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
            <tr key={left.term}>
              <th scope="row">{left.term}</th>
              <td>{left.content}</td>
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

export function Unit4Overview() {
  return (
    <article id="b2-u4-overview" className="c1-overview">
      <h2>Unit 4 · Vocabulary · Hobbies, sport and games</h2>
      <p>
        Topic vocabulary in contrast, phrasal verbs, collocations, word patterns and word formation.
      </p>
      <Card title="Topic vocabulary in contrast">
        <div className="c1-table-scroll">
          <table className="c1-detail-table">
            <caption className="sr-only">Topic vocabulary in contrast</caption>
            <tbody>
              {topicGroups.map((group) => (
                <tr key={group}>
                  <td>{group}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card title="Phrasal verbs">
        <TermTable rows={phrasal} caption="Phrasal verbs and definitions" />
      </Card>
      <Card title="Phrases and collocations">
        <TermTable rows={collocations} caption="Phrases and collocations" />
      </Card>
      <Card title="Word patterns">
        <TermTable rows={patterns} caption="Word patterns" />
      </Card>
      <Card title="Word formation">
        <TermTable rows={wordFormation} caption="Word formation families" />
      </Card>
    </article>
  );
}
