import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

type TermRow = { term: string; content: ReactNode };

const contrast: string[] = [
  "deny / refuse",
  "agree / accept",
  "headline / heading",
  "feature / article",
  "talk show / quiz show / game show",
  "announcer / commentator",
  "tabloid / broadsheet",
  "journalist / columnist",
  "press / media",
  "programme / program",
  "channel / broadcast",
  "bulletin / newsflash",
];

const phrasal: TermRow[] = [
  { term: "bring up", content: "start discussing a subject" },
  { term: "come on", content: "start to be broadcast" },
  { term: "come out", content: "be published" },
  { term: "fill in", content: "add information in the spaces on a document" },
  {
    term: "flick through",
    content: "turn and look at the pages of a magazine, etc quickly",
  },
  { term: "go into", content: "deal with sth in detail" },
  { term: "hand out", content: "give things to people in a group" },
  { term: "look up", content: "try to find information in a book or list, etc" },
  {
    term: "make out",
    content: "pretend that something is true; see, hear or understand sb or sth with difficulty",
  },
  {
    term: "make up",
    content: "invent an explanation, excuse, etc; create a story, poem, etc",
  },
  { term: "put forward", content: "suggest" },
  {
    term: "see through",
    content: "recognise that sth is not true and not be tricked by it",
  },
  { term: "stand out", content: "be easy to see because of being different" },
  {
    term: "turn over",
    content: "turn a page so that the other side is towards you",
  },
];

const collocations: TermRow[] = [
  {
    term: "control",
    content:
      "in control (of sth); take control (of sth); under control; under the control of sb; out of control",
  },
  { term: "description", content: "give a description of sth/sb" },
  {
    term: "difference",
    content:
      "make a difference (to sth/sb); tell the difference (between); there's no/some/little/etc difference between",
  },
  { term: "granted", content: "take sth/sb for granted" },
  {
    term: "influence",
    content: "influence sth/sb; have/be an influence on sth/sb",
  },
  {
    term: "Internet",
    content: "on the Internet; over the Internet; surf the Internet",
  },
  {
    term: "news",
    content: "in the news; on the news; hear the news; newsflash; newspaper",
  },
  { term: "place", content: "take place; in place of; at a place" },
  {
    term: "question",
    content: "ask/answer a question; question sth/sb; in question; question mark",
  },
  {
    term: "view",
    content:
      "have/hold/take a view; be sb's view that; in my view; in view of; look at/see the view; view of sth; view from sth/swh",
  },
  {
    term: "watch",
    content: "watch sth/sb; watch (out) for sth/sb; keep watch",
  },
];

const wordPatterns: TermRow[] = [
  {
    term: "according",
    content: (
      <>
        <strong>according to</strong> sb
      </>
    ),
  },
  {
    term: "announce",
    content: (
      <>
        <strong>announce</strong> sth (to sb); <strong>announce that</strong>
      </>
    ),
  },
  {
    term: "believe",
    content: (
      <>
        <strong>believe</strong> sth; <strong>believe in</strong> sth; <strong>believe that</strong>
        ; <strong>believe</strong> to be
      </>
    ),
  },
  {
    term: "comment",
    content: (
      <>
        <strong>comment on</strong> sth; <strong>make a comment</strong> (to sb) about sth
      </>
    ),
  },
  {
    term: "confuse",
    content: (
      <>
        <strong>confuse</strong> sth/sb <strong>with</strong> sth/sb; <strong>confused</strong>{" "}
        about/by sth
      </>
    ),
  },
  {
    term: "correspond",
    content: (
      <>
        <strong>correspond with</strong> sth/sb
      </>
    ),
  },
  {
    term: "describe",
    content: (
      <>
        <strong>describe</strong> sth/sb <strong>as</strong>; <strong>describe</strong> sth/sb to sb
      </>
    ),
  },
  {
    term: "hear",
    content: (
      <>
        <strong>hear</strong> sth/sb; <strong>hear about</strong> sth/sb; <strong>hear from</strong>{" "}
        sb
      </>
    ),
  },
  {
    term: "inform",
    content: (
      <>
        <strong>inform</strong> sb that; <strong>inform</strong> sb about/of sth
      </>
    ),
  },
  {
    term: "likely",
    content: (
      <>
        <strong>likely to</strong> do; <strong>likely that</strong>
      </>
    ),
  },
  {
    term: "persuade",
    content: (
      <>
        <strong>persuade</strong> sb to do; <strong>persuade</strong> sb that;{" "}
        <strong>persuade</strong> sb of sth
      </>
    ),
  },
  {
    term: "point",
    content: (
      <>
        <strong>point (in)</strong> doing
      </>
    ),
  },
  {
    term: "send",
    content: (
      <>
        <strong>send</strong> sb sth; <strong>send</strong> sth (to sb)
      </>
    ),
  },
  {
    term: "surprise",
    content: (
      <>
        take <strong>by surprise</strong>; <strong>surprised</strong> at/by sth
      </>
    ),
  },
  {
    term: "tell",
    content: (
      <>
        <strong>tell</strong> sb sth; <strong>tell</strong> sb that; <strong>tell</strong> sb about
        sth/doing; <strong>tell</strong> sb (not) to do
      </>
    ),
  },
];

const wordFormation: TermRow[] = [
  { term: "announce", content: "announcement, (un)announced" },
  {
    term: "believe",
    content: "belief, disbelief, (un)believable, (un)believably",
  },
  {
    term: "communicate",
    content: "communication, (un)communicative, communicator",
  },
  { term: "convince", content: "convinced, (un)convincing" },
  { term: "discuss", content: "discussion" },
  { term: "edit", content: "editor, editorial, edited" },
  { term: "humour", content: "humorous, humourless" },
  {
    term: "inform",
    content: "information, (un)informed, (un)informative",
  },
  { term: "journal", content: "journalist, journalism, journalistic" },
  { term: "politics", content: "political(ly), politician" },
  {
    term: "power",
    content: "powerful(ly), powerless(ly), empower",
  },
  { term: "ridicule", content: "ridiculous(ly), ridiculousness" },
  { term: "second", content: "secondly, secondary" },
  { term: "write", content: "writer, writing, wrote, (un)written" },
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

export function Unit8Overview() {
  return (
    <article id="b2-u8-overview" className="c1-overview">
      <h2>Unit 8 · Vocabulary · The media</h2>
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
