import { ReferenceLinks } from "./reference-links";
import "./course.css";

const change = `adapt (v) • adjust (v) • alternate (v, adj) • alternative (n, adj) • amend (v) • conservative (adj) • convert (v, n) • decay (v, n) • deteriorate (v) • distort (v) • novel (adj) • persist (v) • potential (n, adj) • progress (v, n) • radical (adj) • refine (v) • reform (v, n) • remain (v) • revise (v) • revolution (n) • dynamic (adj) • endure (v) • evolve (v) • influence (v, n) • innovation (n) • innovative (adj) • last (v) • maintain (v) • mature (v, adj) • modify (v) • shift (v, n) • spoil (v) • status quo (n phr) • steady (v, adj) • substitute (v, n) • sustain (v) • switch (v, n) • transform (v) • trend (n) • uniform (adj)`;
const technology = `breakthrough (n) • broadband (adj, n) • click (v) • complex (adj) • consumer electronics (n phr) • manual (adj, n) • network (v, n) • nuclear (adj) • offline (adj, adv) • online (adj, adv) • craft (v, n) • data (n) • download (v, n) • file (n) • (games) console (n phr) • primitive (adj) • programmer (n) • resource (n) • technique (n) • upload (v)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "back up",
    content:
      "make a copy of information on your computer; give support to someone by telling other people that you agree with them · backup (n)",
  },
  {
    term: "change around",
    content: "move things so that they are in different places or positions",
  },
  {
    term: "change into",
    content:
      "stop being in one state, condition or form and start being in another, or make something do this; take off the clothes or a piece of clothing you are wearing and put on different ones",
  },
  {
    term: "change out of",
    content:
      "take off the clothes or a piece of clothing you are wearing and put on different ones",
  },
  { term: "do away with", content: "get rid of" },
  {
    term: "do up",
    content:
      "repair, paint and improve an old building, car, boat, etc; fasten (an item of clothing)",
  },
  { term: "fade away", content: "disappear slowly" },
  {
    term: "key in",
    content: "put information into a computer or other electronic machine using keys or a keyboard",
  },
  {
    term: "make into",
    content: "change someone or something so that they become something else",
  },
  {
    term: "mix up",
    content:
      "put things together without any order; think that one person or thing is another person or thing · mix-up (n)",
  },
  {
    term: "switch on/off",
    content: "start/stop a machine/light/etc working",
  },
  { term: "take apart", content: "separate an object into pieces" },
  {
    term: "test out",
    content:
      "try using something such as a machine or product to find out whether it works correctly or is satisfactory",
  },
  {
    term: "turn into",
    content:
      "change or develop into something different; make someone or something change or develop into something different",
  },
  { term: "use up", content: "use all of a supply of something" },
  {
    term: "wear out",
    content: "use something a lot so that it no longer works, or can no longer be used",
  },
];

const collocations: TermRow[] = [
  {
    term: "access",
    content: "(have/gain/provide) access to, internet access, wheelchair access",
  },
  {
    term: "break",
    content:
      "break a habit, break with tradition, make the break (from), take/have/need a break, a welcome break from, lunch/tea/coffee break",
  },
  {
    term: "change",
    content:
      "change from sth to, change sth into, change sth for, change for the better/worse, change your mind, change the subject, make a change, undergo a change",
  },
  {
    term: "clock",
    content:
      "set a clock, watch the clock, against the clock, around the clock, clockwise, clockwork",
  },
  {
    term: "date",
    content:
      "date from, date back to, keep (sth) up to date, set/fix a date, go on / make a date (with sb), at a later/future date, to date",
  },
  {
    term: "demand",
    content:
      "demand sth from sb, meet/satisfy a demand, make a demand, the demand for, in demand, on demand",
  },
  {
    term: "energy",
    content:
      "have/lack the energy to do, put/throw your energy into, nuclear energy, source of energy, energy needs, energy crisis",
  },
  {
    term: "form",
    content:
      "form an impression of, take/assume the form of, fill in/out a form, in the form of, in good/bad form, application form",
  },
  {
    term: "good",
    content:
      "good (for sb) to do, a good deal, a good many/few, good of sb to do, for sb's own good, no good, it's no good doing",
  },
  {
    term: "know",
    content:
      "know (sth) about, know sb/sth to be/do, know better, get/come to know, let sb know, in the know, know-how",
  },
  {
    term: "lead",
    content:
      "lead sb into, lead the way, lead the world, lead sb to do, lead to/down/through, take/hold the lead, follow sb's lead, in the lead",
  },
  {
    term: "link",
    content:
      "link to, link sth/sb to/with, click on / follow a link, (find/prove/establish) a link between",
  },
  {
    term: "place",
    content:
      "change/swap places with, take the place of, take sb's place, put sth in(to) place, in place of, out of place, place of work, no place for",
  },
  {
    term: "process",
    content: "the process of, in the process of doing, peace process, a process of elimination",
  },
  {
    term: "purpose",
    content:
      "serve a purpose, the purpose of doing, sb's purpose in doing, a sense of purpose, on purpose",
  },
  {
    term: "reality",
    content:
      "escape from reality, face (up to) reality, become a reality, in reality, virtual reality, reality TV",
  },
  {
    term: "tool",
    content: "a tool for (doing), a tool of, toolbar, tool kit, tool box",
  },
  {
    term: "use",
    content:
      "use sth for (doing), use sth to do, use sth as, use sth properly, have many uses, in use, of (no) use, it's/there's no use doing, what's the use of doing?",
  },
  {
    term: "web",
    content:
      "surf the Web, on the Web, website, web page, webcam, World Wide Web, webmaster, weblog (blog)",
  },
  {
    term: "wheel",
    content: "take the wheel, at/behind the wheel, on wheels, wheel of fortune",
  },
];

const idioms: TermRow[] = [
  {
    term: "a leopard can't change its spots",
    content: "used for saying that someone will never change their behaviour or character",
  },
  {
    term: "all mod cons",
    content:
      "all modern conveniences, the machines and pieces of equipment in your house that make life easy and comfortable",
  },
  {
    term: "break the mould",
    content:
      "change a situation by doing something that is very different from what most people usually do or have done in the past",
  },
  { term: "change your tune", content: "change your opinion or attitude" },
  {
    term: "have a change of heart",
    content:
      "change your opinion about something or decide not to do something you were planning to do",
  },
  { term: "know sth inside out", content: "be very familiar with" },
  {
    term: "reinvent the wheel",
    content: "waste time and effort trying to do something that someone else has already done well",
  },
  {
    term: "stick to your guns",
    content:
      "refuse to change what you are saying or doing despite the opposition or criticism of other people",
  },
  {
    term: "the tools of the trade",
    content: "the skills and equipment that you need in order to do your job",
  },
  {
    term: "turn over a new leaf",
    content: "change your life by starting to be a better person or stopping a bad habit",
  },
];

const wordFormation: TermRow[] = [
  { term: "adapt", content: "adaptation, adaptor, adaptable" },
  { term: "adjust", content: "readjust, adjustment, adjustable" },
  {
    term: "alter",
    content: "alteration, unalterable, unaltered, alternate, alternative",
  },
  { term: "arrange", content: "rearrange, (re)arrangement, arranged" },
  { term: "capable", content: "capability, incapable, capably" },
  {
    term: "change",
    content: "exchange, changeover, (un)changing, (un)changeable, interchangeable",
  },
  {
    term: "continue",
    content: "discontinue, continuity, continuation, continual(ly), continuous(ly)",
  },
  { term: "convert", content: "conversion, convertible" },
  {
    term: "electric",
    content: "electrify, electrician, electricity, electrified, electrifying, electrical(ly)",
  },
  { term: "endure", content: "endurance, (un)endurable, enduring" },
  { term: "evolve", content: "evolution, evolutionary, evolving" },
  { term: "flexible", content: "(in)flexibility, inflexible" },
  { term: "influence", content: "influential" },
  { term: "mature", content: "(im)maturity, maturation, immature" },
  {
    term: "modern",
    content: "modernise, modernisation, modernism, modernity, modernist",
  },
  { term: "new", content: "renew, renewal, newness, renewable, newly, anew" },
  { term: "persist", content: "persistence, persistent(ly)" },
  {
    term: "place",
    content: "replace, placement, placing, replacement, (ir)replaceable",
  },
  { term: "process", content: "processor, processing, processed" },
  {
    term: "revolt",
    content: "revolutionise, revolution, revolutionary, revolting",
  },
];

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="c1-rule">
      <h3>{title}</h3>
      <div className="c1-vocab-body">{children}</div>
    </section>
  );
}

function VocabularyTable({ terms }: { terms: string }) {
  const words = terms.split(" • ").map((entry) => {
    const match = entry.match(/^(.*) \((.*)\)$/);
    return { word: match?.[1] ?? entry, partOfSpeech: match?.[2] ?? "" };
  });
  const columnSize = Math.ceil(words.length / 2);
  const rows = Array.from({ length: columnSize }, (_, index) => [
    words[index],
    words[index + columnSize],
  ]);

  return (
    <div className="c1-table-scroll">
      <table className="c1-vocabulary-table">
        <thead className="sr-only">
          <tr>
            <th scope="col">Word</th>
            <th scope="col">Part of speech</th>
            <th scope="col">Word</th>
            <th scope="col">Part of speech</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([left, right]) => (
            <tr key={left.word}>
              <td>{left.word}</td>
              <td className="c1-part-of-speech">({left.partOfSpeech})</td>
              {right ? (
                <>
                  <td>{right.word}</td>
                  <td className="c1-part-of-speech">({right.partOfSpeech})</td>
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
    <article id="c1-u4-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Change">
        <VocabularyTable terms={change} />
      </Card>
      <Card title="Topic vocabulary: Technology">
        <VocabularyTable terms={technology} />
      </Card>
      <Card title="Phrasal verbs">
        <TermTable rows={phrasal} caption="Phrasal verbs and definitions" />
      </Card>
      <Card title="Phrases, patterns and collocations">
        <TermTable rows={collocations} caption="Phrases, patterns and collocations" />
      </Card>
      <Card title="Idioms">
        <TermTable rows={idioms} caption="Idioms and definitions" />
      </Card>
      <Card title="Word formation">
        <TermTable rows={wordFormation} caption="Word formation families" />
      </Card>
    </article>
  );
}
