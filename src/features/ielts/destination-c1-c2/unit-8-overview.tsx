import { ReferenceLinks } from "./reference-links";
import "./course.css";

const movement = `accelerate (v) • approach (v, n) • ascend (v) • bounce (v, n) • clamber (v) • clench (v) • clutch (v) • crawl (v) • creep (v) • dash (v) • descend (v) • drift (v, n) • emigrate (v) • float (v) • flow (v, n) • fumble (v) • gesture (v, n) • glide (v) • grab (v) • grasp (v) • hop (v, n) • immigrant (n) • jog (v, n) • leap (v, n) • march (v, n) • migrate (v) • point (v) • punch (v) • refugee (n) • roam (v) • roll (v) • rotate (v) • route (n) • sink (v) • skid (v, n) • skip (v) • slide (v, n) • slip (v) • step (v, n) • stride (v, n) • trip (v) • velocity (n) • wander (v) • wave (v, n)`;

const transport = `airline (n) • cargo (n) • carriage (n) • charter (v) • commute (v) • destination (n) • hiker (n) • hitchhiker (n) • jet lag (n) • legroom (n) • load (v, n) • passerby (n) • pedestrian (n) • pier (n) • pilot (v, n) • quay (n) • return fare (n phr) • round trip (n phr) • steer (v) • steward (n)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "cordon off",
    content: "stop people from entering an area by putting something such as a rope around it",
  },
  {
    term: "creep up on",
    content:
      "move towards someone quietly and slowly, especially because you want to surprise them",
  },
  {
    term: "fall behind",
    content:
      "move more slowly than other people so that you are behind them; make less progress or be less successful than other people who are doing a similar job or activity",
  },
  { term: "go astray", content: "become lost or go to the wrong place" },
  {
    term: "head off",
    content:
      "prevent someone from going somewhere by getting in front of them; prevent something from taking place",
  },
  {
    term: "hold back",
    content: "stop someone or something from moving forwards",
  },
  {
    term: "move in (with)",
    content: "start living in a different house or flat (with)",
  },
  {
    term: "move on",
    content:
      "leave one place and travel to another; stop discussing or doing something and begin discussing or doing something different",
  },
  {
    term: "move out",
    content:
      "permanently leave the house or flat where you live or the place where you have your business",
  },
  {
    term: "move over",
    content: "change your position in order to make space for someone or something",
  },
  {
    term: "pull over",
    content: "stop by the side of the road in a car or other vehicle",
  },
  { term: "slip away", content: "leave secretly" },
  {
    term: "step aside",
    content: "move so that sb can pass you; leave a job so that sb else can take over",
  },
  {
    term: "stop off",
    content: "visit somewhere before continuing to another place",
  },
  {
    term: "tip up",
    content:
      "(of an object) have one end move upwards, especially because something heavy has been put at the other end; turn a container upside down so that the things inside it come out",
  },
  {
    term: "walk out",
    content:
      "leave a meeting, performance, etc before the end, usually because you are angry or bored; suddenly leave a relationship, your family, your job, etc",
  },
];

const collocations: TermRow[] = [
  {
    term: "back",
    content: "back into sth, back onto sth, back sb (to do)",
  },
  {
    term: "come",
    content:
      "come to a conclusion/decision/etc, come to power, come into view, come as a shock/etc, come to do sth, come true",
  },
  {
    term: "drive",
    content: "drive (your point) home, drive sb crazy/mad, drive sb to do sth, drive at sth",
  },
  {
    term: "drop",
    content:
      "drop sth off sth, drop sth into/onto sth, drop sb at, drop a hint, drop sb (from a team)",
  },
  {
    term: "fall",
    content:
      "fall ill, fall into (a category), fall in love, fall into place, fall short, fall to pieces",
  },
  {
    term: "fly",
    content: "fly a flag/kite, fly by, fly open, fly at",
  },
  {
    term: "follow",
    content:
      "follow sb's argument/etc, follow suit, follow sb's lead, follow sb's advice, as follows",
  },
  {
    term: "get",
    content:
      "get going, get somewhere, get ill/angry/upset/etc, get sth wet/dirty/etc, get to do sth, get sb sth, get sth done, get sth doing",
  },
  {
    term: "go",
    content:
      "go and do sth, go deaf/grey/crazy/bad/etc, go for days/weeks/etc (without sth), go hungry, go without, go to do sth",
  },
  {
    term: "head",
    content: "head towards/for (a place), head a ball, head a committee/etc, head a list",
  },
  {
    term: "jump",
    content: "jump at the chance (to do), jump the queue, jump to conclusions, jump the gun",
  },
  {
    term: "move",
    content: "move it, get a move on, follow sb's every move, make a move, on the move",
  },
  {
    term: "point",
    content:
      "point at/to/towards sth, get to the point, make a point of doing sth, make your point, miss the point, at some point, beside the point, up to a point, a sore point",
  },
  {
    term: "raise",
    content:
      "raise your hand, raise sth with sb, raise a child/family, raise sb's hopes/expectations, raise a smile, raise your voice, raise an army",
  },
  {
    term: "run",
    content:
      "run a business/campaign/etc, run riot, run on petrol/electricity/etc, run sb a bath, run through sth, run the risk of doing, run into problems",
  },
  {
    term: "rush",
    content:
      "rush to conclusions, do sth in a rush, in a rush (to do sth), mad rush, rush hour, the Christmas/etc rush",
  },
  {
    term: "steady",
    content:
      "steady yourself, steady your nerves, hold sth steady, steady relationship, steady growth, steady look, steady pace",
  },
  {
    term: "track",
    content: "keep track of, lose track of time/etc, on the wrong track, on track (to do)",
  },
  {
    term: "turn",
    content: "turn to do sth, turn a gun/etc on sb, turn to sb, turn cold/nasty/etc, turn 40/etc",
  },
  {
    term: "way",
    content:
      "get in sb's way, know the way, lose your way, get sth out of the way, make way for, in the way, on the way, in this way, a way of doing, by the way",
  },
];

const idioms: TermRow[] = [
  {
    term: "a stone's throw (away/from)",
    content: "very close (to)",
  },
  {
    term: "as the crow flies",
    content: "in a straight line (used for measuring distance)",
  },
  {
    term: "follow your nose",
    content:
      "go straight forward, without turning; do what you feel is right in a particular situation, although you are not certain",
  },
  {
    term: "in the middle of nowhere",
    content: "a long way from any town or city",
  },
  {
    term: "lose your bearings",
    content: "become confused about where you are and where other things are",
  },
  {
    term: "make a beeline for",
    content: "go towards someone or something in the quickest and most direct way",
  },
  {
    term: "off the beaten track",
    content: "away from populated areas or areas popular with tourists",
  },
  {
    term: "stop dead in your tracks",
    content: "suddenly stop, for example because you are surprised",
  },
  {
    term: "take a short cut to",
    content: "follow a path that is quicker and shorter than the usual way",
  },
  {
    term: "take the scenic route",
    content: "follow a longer path than the usual one because it is more attractive",
  },
];

const wordFormation: TermRow[] = [
  { term: "access", content: "accessibility, (in)accessible" },
  {
    term: "come",
    content: "overcome, comeback, newcomer, outcome, income, coming, oncoming, incoming",
  },
  {
    term: "go",
    content: "undergo, underwent, undergone, for(e)go, for(e)went, for(e)gone, ongoing, outgoing",
  },
  { term: "land", content: "landing, landed, landless" },
  {
    term: "mobile",
    content: "(im)mobilise, (im)mobility, mobilisation, immobile",
  },
  { term: "motion", content: "motionless" },
  { term: "move", content: "mover, movement, (im)movable, moving" },
  { term: "pass", content: "passage, (im)passable, passing" },
  { term: "progress", content: "progression, progressive(ly)" },
  { term: "rapid", content: "rapidity, rapidly" },
  { term: "speed", content: "sped, speeding, speedy, speedily" },
  {
    term: "stable",
    content: "(de)stabilise, (in)stability, destabilisation, stabiliser, (de)stabilising, unstable",
  },
  {
    term: "stand",
    content: "withstand, withstood, standing, upstanding, outstanding, notwithstanding",
  },
  { term: "steady", content: "unsteady, (un)steadily" },
  {
    term: "transit",
    content: "transition, transitory, transitional, transitionally",
  },
  { term: "up", content: "upper, uppermost, upright, upward(s), upwardly" },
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

export function Unit8Overview() {
  return (
    <article id="c1-u8-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Movement">
        <VocabularyTable terms={movement} />
      </Card>
      <Card title="Topic vocabulary: Transport">
        <VocabularyTable terms={transport} />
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
