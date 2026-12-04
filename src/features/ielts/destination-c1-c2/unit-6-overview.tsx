import { ReferenceLinks } from "./reference-links";
import "./course.css";

const time = `abrupt (adj) • anachronism (n) • annual (adj) • antique (adj, n) • century (n) • chronological (adj) • contemporary (n, adj) • decade (n) • duration (n) • elapse (v) • era (n) • eternal (adj) • expire (v) • frequency (n) • instantaneous (adj) • interim (n, adj) • interval (n) • lapse (v, n) • lifetime (n) • long-standing (adj) • millennium (n) • obsolete (adj) • overdue (adj) • period (n) • permanent (adj) • phase (n) • postpone (v) • prior (adj) • prompt (adj) • provisional (adj) • punctual (adj) • seasonal (adj) • simultaneous (adj) • span (v, n) • spell (n) • stint (n) • subsequent (adj) • temporary (adj) • timely (adj) • vintage (n, adj)`;

const work = `civil service (n phr) • client (n) • colleague (n) • consultant (n) • effective (adj) • efficient (adj) • executive (n) • fire (v) • headhunt (v) • leave (n) • marketing (n) • multinational (n, adj) • promotion (n) • prospects (n pl) • public/private sector (n phr) • recruit (v, n) • redundant (adj) • sack (v) • strike (v, n) • union (n)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "crop up",
    content: "appear or happen suddenly or unexpectedly",
  },
  {
    term: "dive in",
    content: "start doing something in a very enthusiastic way",
  },
  {
    term: "end up",
    content: "be in a particular place or state after doing something or because of doing it",
  },
  { term: "kick off (with)", content: "begin (with)" },
  { term: "knock off", content: "stop working" },
  {
    term: "knuckle down",
    content: "start working hard, especially when you should have done this earlier",
  },
  {
    term: "lay off",
    content:
      "end someone's employment, especially temporarily, because there is not enough work for them; stop doing or using something, especially for a short period of time",
  },
  {
    term: "lie ahead",
    content: "if something lies ahead, it is going to happen to you in the future",
  },
  {
    term: "make up",
    content:
      "work at different times from usual because you have not worked enough at the normal times",
  },
  {
    term: "press ahead/on (with)",
    content:
      "continue doing something in a determined way, despite difficulties, opposition or interruptions",
  },
  {
    term: "set out",
    content: "start doing or working on something in order to achieve an aim · outset (n)",
  },
  {
    term: "snow under",
    content: "if you are snowed under, you have too much of sth to deal with",
  },
  {
    term: "take on",
    content: "start to employ someone; accept some work or responsibility",
  },
  {
    term: "tide over",
    content:
      "help someone to get to the end of a difficult period of time, especially by giving them money until they can get some more",
  },
  {
    term: "while away",
    content: "spend time in a relaxed way when you have nothing else to do",
  },
  {
    term: "wind down",
    content:
      "end or finish something gradually; gradually reduce work before stopping completely; relax after a period of excitement or worry",
  },
];

const collocations: TermRow[] = [
  {
    term: "about",
    content: "partly/mainly/all about, do sth about, about time, about to do",
  },
  {
    term: "age",
    content:
      "act your age, (at/by/from) the age of, under age, school/working/etc age, with age, age limit, age bracket/group, (in the) Stone/Bronze/Iron Age",
  },
  {
    term: "ages",
    content: "take/spend ages (doing), ages ago, seems/feels like ages (since)",
  },
  {
    term: "course",
    content:
      "run its course, in/during the course of, in due course, on a course, course of action/events",
  },
  {
    term: "day",
    content:
      "make sb's day, day by day, from day to day, any day now, in this day and age, day off, day out, day trip",
  },
  {
    term: "end",
    content:
      "come to an end, bring sth to an end, put an end to, at/by the (very) end (of), no end in sight (to), at an end, (for) hours/weeks/etc on end, in the end",
  },
  {
    term: "ever",
    content:
      "hardly ever, if ever, first/only/etc sth ever (to), bigger/better/etc than ever, as ever, ever since, forever/for ever",
  },
  {
    term: "hours",
    content:
      "keep regular/late hours, work long hours, for hours (on end), (during) school/working/etc hours, at/until all hours, after hours, out of hours",
  },
  {
    term: "job",
    content:
      "get/find/take/do a job, it's a good job, leave/lose your job, make/do a good/bad job of, make the best of a bad job, have a job to do / doing, sb's job to do, out of a job, on the job, job losses",
  },
  {
    term: "moment",
    content:
      "take/be a moment, just/wait a moment, any moment (now), at the moment, at this/that moment in time, in a moment, the right moment (to/for), the moment of truth",
  },
  {
    term: "never",
    content:
      "you never know, never again, never mind, never mind if/whether/etc, never ever, never-ending",
  },
  {
    term: "now",
    content:
      "now is the time to, from now on, for now, up to now, right now, now that, any day/moment/etc now, just now, every now and then/again, nowadays",
  },
  {
    term: "office",
    content:
      "take office, run for office, public office, head office, office holder, office block, office hours, office party",
  },
  {
    term: "on",
    content: "on time, on and on, on end, from now/that moment/then on, You're on!",
  },
  {
    term: "second",
    content:
      "give/take sb a second to do, in a second, within seconds, seconds later, a split second",
  },
  {
    term: "start",
    content:
      "have/make a good/fine/bad/etc start, get off to a good/flying/head/bad/etc start, make a start (on/at), (right) from the start, for a start, (at/from the) start of, get (sth) started",
  },
  {
    term: "term",
    content:
      "in the long/short term, end of term, term of/in office, term time, prison/jail term, fixed term, long/short-term",
  },
  {
    term: "time",
    content:
      "pass the time, spend time, make time, find the time, take time, in/on time, by the time, time after time, part-time, full-time, time frame, time limit",
  },
  {
    term: "work",
    content:
      "work on/in/with/as/at/for, work like magic, work both ways, work a treat, work wonders, work your way (through/around), at work, out of/in work, piece of work",
  },
  {
    term: "year",
    content:
      "years of age, years old, year on year, for years, not/never in a million years, leap year",
  },
];

const idioms: TermRow[] = [
  {
    term: "a stitch in time (saves nine)",
    content:
      "used for saying that it is better to solve a problem now, rather than leave it until later when it may be more difficult to deal with",
  },
  {
    term: "all in good time",
    content: "used for telling someone to wait for something and not try to make you hurry",
  },
  {
    term: "at the drop of a hat",
    content: "immediately or in a way that shows that you have no doubts about doing something",
  },
  {
    term: "before your time",
    content:
      "used for saying that something happened or existed before you were born or before you lived or worked somewhere",
  },
  {
    term: "for good",
    content: "permanently, without the possibility of change in the future",
  },
  { term: "for the time being", content: "for now" },
  { term: "from time to time", content: "sometimes, but not often" },
  { term: "in/for donkey's years", content: "an extremely long time" },
  {
    term: "in the nick of time",
    content: "just in time to prevent something bad happening",
  },
  { term: "once in a blue moon", content: "very rarely" },
  {
    term: "on the spur of the moment",
    content:
      "if you do something on the spur of the moment, you do it suddenly and do not take time to plan it or think carefully about it",
  },
  { term: "the other day", content: "recently" },
];

const wordFormation: TermRow[] = [
  { term: "antique", content: "antiquity, antiquated" },
  {
    term: "apply",
    content:
      "reapply, misapply, applicant, application, (in)applicability, (in)applicable, (mis)applied",
  },
  {
    term: "compete",
    content: "competition, competitor, competitiveness, (un)competitive(ly)",
  },
  {
    term: "employ",
    content:
      "(un)employment, underemployment, employer, employee, (un)employed, underemployed, (un)employable",
  },
  { term: "end", content: "ending, unending, endless(ly)" },
  { term: "event", content: "eventuality, (un)eventful, eventual(ly)" },
  {
    term: "expect",
    content: "expectation, expectancy, expectant(ly), (un)expected(ly)",
  },
  { term: "future", content: "futurist, futuristic(ally)" },
  { term: "history", content: "historian, historic, historical(ly)" },
  {
    term: "incident",
    content: "incidence, coincidence, incidental(ly), coincidental(ly)",
  },
  { term: "job", content: "jobbing, jobless" },
  { term: "last", content: "outlast, lasting, everlasting, lastly" },
  {
    term: "manage",
    content:
      "mismanage, manager, manageress, (mis)management, (un)manageable, mismanaged, managerial, managing",
  },
  { term: "moment", content: "momentous, momentary, momentarily" },
  { term: "period", content: "periodical, periodic(ally)" },
  {
    term: "produce",
    content: "producer, product, productivity, production, counterproductive, (un)productive(ly)",
  },
  {
    term: "time",
    content: "mistime, timer, timing, overtime, timetable, timelessness, (un)timely, timeless(ly)",
  },
  {
    term: "work",
    content:
      "rework, overwork, worker, works, reworking, workplace, overworked, working, (un)workable",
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

export function Unit6Overview() {
  return (
    <article id="c1-u6-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Time">
        <VocabularyTable terms={time} />
      </Card>
      <Card title="Topic vocabulary: Work">
        <VocabularyTable terms={work} />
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
