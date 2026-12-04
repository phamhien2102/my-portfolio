import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "voyage / journey / trip / travel / excursion",
  "view / sight",
  "world / earth",
  "area / territory",
  "season / period",
  "fare / ticket / fee",
  "miss / lose",
  "take / bring / go",
  "book / keep",
  "arrive / reach",
  "live / stay",
  "border / edge / line",
  "length / distance",
  "guide / lead",
  "native / home",
];

const phrasal: TermRow[] = [
  { term: "catch up with", content: "reach the same point/level as" },
  { term: "check in", content: "register at a hotel or an airport" },
  { term: "check out", content: "leave a hotel; investigate" },
  { term: "drop off", content: "let someone get out of a vehicle; fall asleep" },
  { term: "get back", content: "return from a place" },
  { term: "go away", content: "go on holiday" },
  { term: "keep up with", content: "stay at the same point/level as" },
  { term: "make for", content: "go in the direction of" },
  { term: "pick up", content: "stop in a vehicle to give someone a lift" },
  { term: "pull in", content: "stop by the side of the road in a car" },
  { term: "run over", content: "hit with a car" },
  { term: "see off", content: "go to a train station, etc, to see someone leave" },
  { term: "set out/off", content: "start a journey" },
  { term: "take off", content: "leave the ground" },
  { term: "turn round", content: "go back in the opposite direction" },
];

const collocations: TermRow[] = [
  {
    term: "accident",
    content: "have an accident; be (involved) in an accident; do sth by accident",
  },
  { term: "advance", content: "in advance; advance to/towards a place" },
  { term: "ahead", content: "go straight ahead; go ahead; be ahead of sth/sb" },
  {
    term: "direction",
    content: "a change of direction; in the direction of sth; in this/that direction",
  },
  {
    term: "head",
    content: "off the top of your head; head for/towards a place; head over heels (in love)",
  },
  { term: "holiday", content: "go/be on holiday; have/take a holiday; bank holiday" },
  {
    term: "left",
    content:
      "go/turn/etc left; on the left; on the left-hand side; in the left-hand corner; left-handed",
  },
  { term: "route", content: "plan your/a route; take a route" },
  { term: "sights", content: "see the sights" },
  { term: "sightseeing", content: "go sightseeing" },
  { term: "speed", content: "at (high/full/etc) speed; a burst of speed; speed limit" },
  {
    term: "tour",
    content: "go on/take a tour of/(a)round somewhere; tour a place; tour guide",
  },
  { term: "trip", content: "business trip; school trip; go on a trip; take a trip (to a place)" },
  {
    term: "way",
    content: "lose/make/find your way; in a way; on the way; go all the way (to sth/swh)",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "afraid",
    content: (
      <>
        <strong>afraid of</strong> sth/sb/doing; <strong>afraid to</strong> do
      </>
    ),
  },
  {
    term: "appear",
    content: (
      <>
        <strong>appear to</strong> be
      </>
    ),
  },
  {
    term: "arrange",
    content: (
      <>
        <strong>arrange</strong> sth (with sb); <strong>arrange for</strong> sb to do
      </>
    ),
  },
  {
    term: "arrive",
    content: (
      <>
        <strong>arrive in/at</strong> a place; <strong>arrive</strong> here/there
      </>
    ),
  },
  {
    term: "continue",
    content: (
      <>
        <strong>continue</strong> sth/doing; <strong>continue to</strong> do;{" "}
        <strong>continue with</strong> sth
      </>
    ),
  },
  {
    term: "differ",
    content: (
      <>
        <strong>differ from</strong> sth/sb
      </>
    ),
  },
  {
    term: "dream",
    content: (
      <>
        <strong>dream about/of</strong> sth/sb/doing
      </>
    ),
  },
  {
    term: "invite",
    content: (
      <>
        <strong>invite</strong> sb to do
      </>
    ),
  },
  {
    term: "keen",
    content: (
      <>
        <strong>keen to</strong> do; <strong>keen on</strong> sth/sb/doing
      </>
    ),
  },
  {
    term: "live",
    content: (
      <>
        <strong>live in/at</strong> a place; <strong>live on/for</strong> sth; <strong>live</strong>{" "}
        here/there
      </>
    ),
  },
  {
    term: "regret",
    content: (
      <>
        <strong>regret (not) doing</strong>; <strong>regret</strong> sth;{" "}
        <strong>regret to tell/inform</strong> you
      </>
    ),
  },
  {
    term: "think",
    content: (
      <>
        <strong>think of/about</strong> sth/sb/doing
      </>
    ),
  },
  {
    term: "write",
    content: (
      <>
        <strong>write about</strong> sth/sb/doing; <strong>write</strong> (sth) (to sb);{" "}
        <strong>write</strong> sb sth; <strong>write</strong> sth down
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  { term: "arrange", content: "rearrange, arrangement" },
  { term: "arrive", content: "arrival" },
  { term: "broad", content: "breadth, broaden" },
  { term: "culture", content: "cultural(ly), (un)cultured" },
  { term: "differ", content: "different(ly), difference" },
  { term: "direct", content: "indirect, direction, director, (in)directly" },
  { term: "distant", content: "distantly, distance" },
  { term: "enter", content: "entrance" },
  { term: "inhabit", content: "inhabitant" },
  { term: "photograph", content: "photography, photographer, photographic" },
  { term: "recognise", content: "(un)recognisable, recognition" },
  { term: "time", content: "timetable" },
  { term: "tour", content: "tourism, tourist" },
  { term: "world", content: "worldwide" },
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

export function Unit2Overview() {
  return (
    <article id="b2-u2-overview" className="c1-overview">
      <h2>Unit 2 · Vocabulary · Travel and transport</h2>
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
