import { ReferenceLinks } from "./reference-links";
import "./course.css";

const preference = `addiction (n) • adore (v) • anticipation (n) • appeal (v, n) • arbitrary (adj) • aspiration (n) • bear (v) • compulsory (adj) • content (adj) • craving (n) • decline (v) • dedicated (adj) • delight (v) • desire (v, n) • devote (v) • differentiate (v) • envy (v, n) • fancy (v) • fascination (n) • favour (v, n) • greedy (adj) • impulse (n) • inclined (adj) • liking (n) • mediocre (adj) • motive (n) • mundane (adj) • obsessed (adj) • optional (adj) • passion (n) • praise (v, n) • resolve (v) • sacrifice (v, n) • strive (v) • taste (n) • tempting (adj) • urge (v, n) • welcome (v, adj) • worthwhile (adj) • yearn (v)`;

const leisure = `absorbing (adj) • casual (adj) • exhilarating (adj) • fatigue (n) • idle (adj) • indulge (v) • lifestyle (n) • leave (n) • outing (n) • pastime (n) • pursue (v) • recreation (n) • respite (n) • sedentary (adj) • socialise (v) • solitude (n) • tedious (adj) • trivial (adj) • unwind (v) • venue (n)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "centre around",
    content:
      "if something centres around someone or something, or you centre something around them, they are its main subject of attention or interest",
  },
  {
    term: "get into",
    content:
      "start enjoying something or become enthusiastic about it; if a train, plane, etc gets into a place, it arrives there; become involved in a bad situation",
  },
  {
    term: "go in for",
    content:
      "enjoy a particular thing or activity; choose something as a subject of study or as your career",
  },
  {
    term: "go off",
    content:
      "stop liking someone or something; explode or be fired; leave a place, especially for a particular purpose; if food or drink goes off, it is no longer fresh",
  },
  {
    term: "grow on",
    content: "if something or someone grows on you, you start to like them more",
  },
  {
    term: "hang out",
    content:
      "spend time in a particular place or with particular people; lean out of a window so that the top part of your body is outside · hang-out (n)",
  },
  {
    term: "keep up",
    content: "continue to do something; move at the same speed as someone or something",
  },
  {
    term: "laze around",
    content: "relax and enjoy yourself, doing no work",
  },
  {
    term: "mess about/around",
    content: "spend time doing things in a relaxed way; behave in a silly way",
  },
  {
    term: "pick up",
    content:
      "learn a new skill or start a habit without intending to; go and meet someone or something that you have arranged to take somewhere in a vehicle",
  },
  {
    term: "put in",
    content:
      "spend a particular amount of time doing something, or make a particular amount of effort in order to do something · input (n)",
  },
  {
    term: "seek out",
    content: "find someone or something by looking for them in a determined way",
  },
  {
    term: "take in",
    content: "include something",
  },
  {
    term: "take off",
    content:
      "have a particular amount of time away from work; become successful or popular very fast · take-off (n)",
  },
  {
    term: "take out",
    content: "take someone to a place like a cinema or a restaurant and usually pay for them",
  },
  {
    term: "warm up",
    content:
      "prepare for a sport or activity by doing gentle exercises or practising just before it starts · warm-up (n)",
  },
];

const collocations: TermRow[] = [
  {
    term: "choice",
    content:
      "make a choice, exercise choice, have no choice, choice between, choice of, personal/parental/consumer choice, informed choice, wide choice, obvious choice",
  },
  {
    term: "choose",
    content:
      "choose from, choose between, choose sb/sth as, choose sb/sth out of, choose to do, pick and choose, nothing/little to choose between",
  },
  {
    term: "decide",
    content:
      "decide to do, decide against/in favour of, decide that, decide between, decide for yourself, decide on",
  },
  {
    term: "delight",
    content: "delight in doing, take (great) delight in doing, to sb's delight, with/in delight",
  },
  {
    term: "eager",
    content: "eager to do, eager for, only too eager to do",
  },
  {
    term: "free",
    content:
      "set sb free, let sb go free, free sb from, walk free, free to do, free from, free and easy, free time",
  },
  {
    term: "impulse",
    content: "act on impulse, do sth on impulse, control/resist an impulse, an impulse to do",
  },
  {
    term: "keen",
    content: "keen (for sb) to do, keen on, keen interest in",
  },
  {
    term: "leisure",
    content:
      "have the leisure to do, at your leisure, leisure centre, leisure pursuits, leisure time",
  },
  {
    term: "like",
    content:
      "like (sb) to do, like doing, like it when, just like, anything/nothing like, it's not like sb to do, like crazy/mad, like so, something like",
  },
  {
    term: "need",
    content: "need (sb) to do, need do, need doing, meet a need, have no need of, in need (of)",
  },
  {
    term: "off",
    content:
      "have / take / be given the day off, have / take / be given time off, off work/college, off sick",
  },
  {
    term: "opt",
    content: "opt for, opt to do",
  },
  {
    term: "option",
    content:
      "have no option (but to do), consider your options, the option of doing, the option to do, keep/leave your options open",
  },
  {
    term: "play",
    content:
      "play against/for, play at, play by yourself, play for time, play the fool, play sth by ear, at play",
  },
  {
    term: "praise",
    content: "praise sb for doing, win/earn/deserve praise, full of praise for, in praise of",
  },
  {
    term: "prefer",
    content:
      "prefer sth to, prefer (sb) to do, prefer doing, would prefer (that), would prefer it if",
  },
  {
    term: "rest",
    content:
      "rest sth on/against, rest assured that, take/have a rest (from), get some rest, come to rest, at rest",
  },
  {
    term: "taste",
    content: "develop/have a taste for, in good/bad taste, sense of taste, acquired taste",
  },
  {
    term: "want",
    content: "want (sb) to do, want sth done, for want of",
  },
];

const idioms: TermRow[] = [
  {
    term: "at a loose end",
    content: "with nothing in particular to do",
  },
  {
    term: "couch potato",
    content: "someone who spends a lot of time sitting at home watching television",
  },
  {
    term: "do sth on a whim",
    content: "do because of a sudden feeling that you must have or do something",
  },
  {
    term: "have time on your hands",
    content: "have more time available than you need",
  },
  {
    term: "let your hair down",
    content: "relax and enjoy yourself because you are in a comfortable environment",
  },
  {
    term: "life and soul of the party",
    content: "someone who is very lively at social events",
  },
  {
    term: "put your feet up",
    content: "sit down and relax, especially with your feet raised off the ground",
  },
  {
    term: "recharge your batteries",
    content: "rest after being very busy, so that you will be ready to start working again",
  },
  {
    term: "set your heart on",
    content: "decide that you want something very much",
  },
  {
    term: "variety is the spice of life",
    content:
      "used for saying that different experiences and situations make life enjoyable or interesting",
  },
];

const wordFormation: TermRow[] = [
  {
    term: "available",
    content: "(un)availability, unavailable",
  },
  {
    term: "choose",
    content: "chose, chosen, choice, choosy",
  },
  {
    term: "desire",
    content: "(un)desirable, desirous, desired, (un)desirably",
  },
  {
    term: "do",
    content: "overdo, outdo, redo, undo, (over/out/re/un)did, (over/out/re/un)done, doing, doings",
  },
  {
    term: "envy",
    content: "(un)enviable, (un)enviably, envious(ly)",
  },
  {
    term: "leisure",
    content: "leisured, leisurely",
  },
  {
    term: "motive",
    content: "(de)motivated, (de)motivator, (de)motivation, (de)motivating, motivational",
  },
  {
    term: "obsess",
    content: "obsession, obsessed, obsessive(ly)",
  },
  {
    term: "play",
    content: "replay, overplay, downplay, player, playful(ly)",
  },
  {
    term: "prefer",
    content: "preference, preferable, preferred, preferential, preferably",
  },
  {
    term: "pursue",
    content: "pursuit, pursuer",
  },
  {
    term: "relax",
    content: "relaxation, relaxing, relaxed",
  },
  {
    term: "rest",
    content: "restlessness, unrest, restive, restful(ly), restless(ly)",
  },
  {
    term: "rhythm",
    content: "rhythmic(al), rhythmically",
  },
  {
    term: "satisfy",
    content: "dissatisfy, (un)satisfactory, (dis)satisfied, (un)satisfying(ly), satisfactorily",
  },
  {
    term: "select",
    content: "deselect, selection, selective(ly)",
  },
  {
    term: "sport",
    content: "sportsman/woman/person, sportsmanship, sports, sporting, sporty",
  },
  {
    term: "stimulate",
    content: "stimulation, stimulant, stimulus, stimuli, stimulating, stimulated",
  },
  {
    term: "tend",
    content: "tendency",
  },
  {
    term: "zeal",
    content: "zealot, zealous(ly)",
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

export function Unit26Overview() {
  return (
    <article id="c1-u26-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Preference">
        <VocabularyTable terms={preference} />
      </Card>
      <Card title="Topic vocabulary: Leisure activities">
        <VocabularyTable terms={leisure} />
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
