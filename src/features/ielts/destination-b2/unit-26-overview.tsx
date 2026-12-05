import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "put on / wear",
  "costume / suit",
  "dye / paint",
  "fit / suit / match",
  "cloth / clothing",
  "blouse / top",
  "design / manufacture",
  "current / new / modern",
  "look / appearance",
  "supply / produce",
  "glimpse / glance",
  "average / everyday",
];

const phrasal: TermRow[] = [
  { term: "catch on", content: "become popular or fashionable" },
  { term: "do away with", content: "get rid of" },
  { term: "draw up", content: "create (plans, etc)" },
  { term: "dress up", content: "put on fancy or unusual clothes" },
  {
    term: "go over",
    content: "repeat or think about again in order to understand completely",
  },
  { term: "grow out of", content: "develop from; become too big for" },
  {
    term: "hand down",
    content: "give something valuable to your children or grandchildren, usually when you die",
  },
  { term: "line up", content: "get/put into lines" },
  { term: "pop in(to)", content: "visit quickly or for a short time" },
  { term: "show (a)round", content: "take sb on a tour of a place" },
  { term: "take off", content: "remove (a piece of clothing)" },
  { term: "tear up", content: "rip into pieces" },
  {
    term: "try on",
    content: "put on (a piece of clothing) to see how it looks and whether it fits",
  },
  { term: "wear out", content: "become old and unusable" },
];

const collocations: TermRow[] = [
  {
    term: "art",
    content: "work of art; modern art; art gallery; art exhibition",
  },
  {
    term: "clothes",
    content: "put on/try on/wear/take off clothes; clothes line; clothes peg; best clothes",
  },
  {
    term: "combination",
    content: "in combination with; combination of",
  },
  {
    term: "compliment",
    content: "pay sb a compliment; compliment sb on sth",
  },
  {
    term: "example",
    content: "be/set an example; an example of; for example; follow an/sb's example",
  },
  {
    term: "fashion",
    content: "in fashion; be/go out of fashion; follow fashion; fashion model/show",
  },
  {
    term: "hair",
    content:
      "cut/brush sb's hair; have/get a new hairdo/hairstyle; have a haircut; let your hair down",
  },
  {
    term: "make-up",
    content: "put on/apply/wear/take off make-up",
  },
  {
    term: "pattern",
    content: "follow a pattern; a checked/striped/plain pattern",
  },
  {
    term: "style",
    content: "in style; be/go out of style; do sth/go somewhere in style; have style",
  },
  {
    term: "taste",
    content: "have/show good/bad taste (in sth); in good/bad taste",
  },
  {
    term: "tendency",
    content: "have a tendency to do",
  },
  {
    term: "trend",
    content: "a trend in sth; follow/set a trend",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "advise",
    content: (
      <>
        <strong>advise</strong> sb to do; <strong>advise</strong> sb that; <strong>advise</strong>{" "}
        sb on/about sth; <strong>advise</strong> (sb) against sth/doing
      </>
    ),
  },
  {
    term: "anxious",
    content: (
      <>
        <strong>anxious</strong> about sth/doing; <strong>anxious</strong> to do
      </>
    ),
  },
  {
    term: "criticise",
    content: (
      <>
        <strong>criticise</strong> sb (for sth/doing)
      </>
    ),
  },
  {
    term: "insist",
    content: (
      <>
        <strong>insist</strong> on sth/doing; <strong>insist</strong> that
      </>
    ),
  },
  {
    term: "plenty",
    content: (
      <>
        <strong>plenty</strong> of sth; <strong>plenty</strong> more sth; <strong>plenty</strong> to
        do
      </>
    ),
  },
  {
    term: "prepare",
    content: (
      <>
        <strong>prepare</strong> (sb) for sth; <strong>prepare</strong> to do
      </>
    ),
  },
  {
    term: "proud",
    content: (
      <>
        <strong>proud</strong> of sth/sb/doing; <strong>proud</strong> to do
      </>
    ),
  },
  {
    term: "refer",
    content: (
      <>
        <strong>refer</strong> to sth; <strong>refer</strong> sb to sth
      </>
    ),
  },
  {
    term: "seem",
    content: (
      <>
        <strong>seem</strong> to be; it <strong>seems</strong> that
      </>
    ),
  },
  {
    term: "stare",
    content: (
      <>
        <strong>stare</strong> at sth/sb
      </>
    ),
  },
  {
    term: "use",
    content: (
      <>
        <strong>use</strong> sth (for sth/doing); <strong>use</strong> sth to do
      </>
    ),
  },
  {
    term: "useful",
    content: (
      <>
        <strong>useful</strong> for sth/doing; <strong>useful</strong> to sb
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  {
    term: "advertise",
    content: "advertisement, ad(vert), advertising, advertiser",
  },
  { term: "attract", content: "(un)attractive(ly), attraction" },
  { term: "beauty", content: "beautiful(ly)" },
  { term: "decide", content: "decision, (in)decisive(ly), undecided" },
  { term: "desire", content: "(un)desirable" },
  {
    term: "enthuse",
    content: "(un)enthusiastic(ally), enthusiasm, enthusiast",
  },
  {
    term: "expect",
    content: "(un)expected(ly), expectation, expectancy",
  },
  { term: "fashion", content: "(un)fashionable, (un)fashionably" },
  {
    term: "like",
    content: "alike, dislike, unlike, likeness, (un)likeable, liking",
  },
  {
    term: "produce",
    content: "product, producer, production, (un)productive(ly)",
  },
  { term: "similar", content: "dissimilar(ly), similarity" },
  { term: "style", content: "(un)stylish(ly), stylist, stylishness" },
  { term: "succeed", content: "success, (un)successful(ly)" },
  {
    term: "use",
    content: "usage, useful(ly), useless(ly), user, (un)usable",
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

export function Unit26Overview() {
  return (
    <article id="b2-u26-overview" className="c1-overview">
      <h2>Unit 26 · Vocabulary · Fashion and design</h2>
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
