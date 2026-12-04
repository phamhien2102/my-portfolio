import { ReferenceLinks } from "./reference-links";
import "./course.css";

const thinking = `assess (v) • assume (v) • baffle (v) • biased (adj) • concentrate (v) • consider (v) • contemplate (v) • cynical (adj) • deduce (v) • deliberate (v) • dilemma (n) • discriminate (v) • dubious (adj) • estimate (v, n) • faith (n) • gather (v) • genius (n) • grasp (v) • guesswork (n) • hunch (n) • ideology (n) • ingenious (adj) • inspiration (n) • intuition (n) • justify (v) • naïve (adj) • notion (n) • optimistic (adj) • paradox (n) • pessimistic (adj) • plausible (adj) • ponder (v) • prejudiced (adj) • presume (v) • query (v, n) • reckon (v) • reflect (v) • sceptical/skeptical (adj) • speculate (v) • suppose (v)`;
const learning = `academic (n, adj) • conscientious (adj) • cram (v) • curriculum (n) • distance learning (n phr) • graduate (v, n) • ignorant (adj) • inattentive (adj) • intellectual (n, adj) • intelligent (adj) • intensive (adj) • knowledgeable (adj) • lecture (v, n) • mock exam (n phr) • plagiarise (v) • self-study (n) • seminar (n) • special needs (n phr) • tuition (n) • tutorial (n)`;
type TermRow = { term: string; content: string };
const phrasal: TermRow[] = [
  { term: "brush up (on)", content: "practise and improve your skills or knowledge of something" },
  {
    term: "come (a)round (to)",
    content: "change your opinion or decision because someone has persuaded you to agree with them",
  },
  { term: "come up with", content: "think of something such as an idea or a plan" },
  { term: "face up to", content: "accept something and try to deal with it" },
  {
    term: "figure out",
    content:
      "be able to understand something or solve a problem; understand what someone is like and why they behave in the way they do",
  },
  { term: "hit upon", content: "suddenly have an idea; discover something by chance" },
  {
    term: "make out",
    content: "see, hear or understand someone or something with difficulty; suggest, imply",
  },
  { term: "mull over", content: "think carefully about something over a period of time" },
  {
    term: "piece together",
    content:
      "learn the truth about something by considering all the separate bits of information you have",
  },
  {
    term: "puzzle out",
    content: "solve a confusing or complicated problem by thinking carefully about it",
  },
  {
    term: "read up (on/about)",
    content: "get information on a particular subject by reading a lot about it",
  },
  { term: "swot up (on)", content: "study something very hard, especially for an examination" },
  {
    term: "take in",
    content:
      "understand and remember something that you hear or read; accept something as real or true; trick someone into believing something that is not true",
  },
  { term: "think over", content: "consider a problem or decision carefully" },
  {
    term: "think through",
    content: "consider the facts about something in an organised and thorough way",
  },
  { term: "think up", content: "invent or imagine something, especially an excuse" },
];
const collocations: TermRow[] = [
  {
    term: "account",
    content:
      "account for; (give) an account of; take into account; take account of; on account of; by all accounts; on sb's account",
  },
  { term: "associate", content: "associate sth with" },
  {
    term: "balance",
    content:
      "(hang) in the balance; strike a balance; upset/alter/redress the balance; balance between/of; on balance; off balance",
  },
  { term: "basis", content: "basis for; on a daily/temporary/etc basis; on the basis of/that" },
  {
    term: "belief",
    content:
      "express belief(s); belief in/that; contrary to popular belief; beyond belief; in the belief that; popular/widely held/widespread/firm/strong/growing belief",
  },
  {
    term: "brain",
    content:
      "pick sb's brain(s); rack your brain(s); the brains behind; brainless; brainchild (of); brainstorm; brainwash; brainwave",
  },
  {
    term: "conclusion",
    content:
      "bring sth to a conclusion; come to / arrive at / reach a conclusion; jump/leap to conclusions; in conclusion; conclusion of; logical conclusion; foregone conclusion",
  },
  {
    term: "consideration",
    content:
      "take into consideration; give consideration to; show consideration for; under consideration; for sb's consideration; out of consideration for",
  },
  {
    term: "doubt",
    content:
      "doubt that; have your doubts about; cast doubt on; raise doubts; in doubt; doubt as to/about; beyond (any) doubt; (a) reasonable doubt; without a doubt; open to doubt",
  },
  {
    term: "dream",
    content:
      "dream of/about/that; have a dream; a dream to; beyond your wildest dreams; a dream come true; in your dreams; like a dream",
  },
  {
    term: "focus",
    content:
      "focus on; the focus of/for; in focus; out of focus; focus group; main/primary/major focus",
  },
  {
    term: "impression",
    content:
      "have/give the (false) impression that; do an impression (of); create/make an impression (on sb); under the impression that; first impressions",
  },
  {
    term: "mental",
    content:
      "make a mental note (of/about); mental arithmetic; mental illness; mental age; mental health",
  },
  {
    term: "mind",
    content:
      "make up your mind; cross/slip your mind; have/bear in mind; have a one-track mind; take your mind off; bring to mind; in two minds about; on your mind; state of mind; narrow/broad/open/absent-minded",
  },
  { term: "misapprehension", content: "under the misapprehension that" },
  {
    term: "perspective",
    content:
      "put into perspective; from another / a different / sb's / etc perspective; from the perspective of; in perspective; out of perspective; a sense of perspective",
  },
  {
    term: "principle",
    content:
      "have principles; stand by / stick to your principles; principle of sth; principle that; in principle; a matter / an issue of principle; against sb's principles; set of principles",
  },
  {
    term: "question",
    content:
      "beg the question; raise the question (of); a/no question of; in question; out of the question; without question; beyond question; some question over/as to/about; awkward question",
  },
  {
    term: "sense",
    content:
      "sense that; see sense; make sense (of); have the sense to; come to your senses; a sense of; in a/one sense; common sense",
  },
  {
    term: "side",
    content:
      "side with sb; take sides; see both sides (of an argument); look on the bright side; on the plus/minus side; by sb's side; on sb's side; on either side (of)",
  },
  {
    term: "straight",
    content:
      "set/put sb straight about; set/put the record straight; get/come straight to the point; get sth straight; think/see straight; straight talking; straight answer",
  },
  {
    term: "view",
    content:
      "view sth as; take the view that; take a dim/poor view of; come into view; in view of; with a view to; view on/about/that; in sb's view; viewpoint; point of view",
  },
];
const idioms: TermRow[] = [
  {
    term: "go to your head",
    content:
      "if success goes to your head, it makes you think that you are better or more important than you really are",
  },
  {
    term: "have your wits about you",
    content: "be able to think quickly and make sensible decisions",
  },
  {
    term: "in the dark (about)",
    content:
      "not knowing very much about something, because other people are keeping it secret from you",
  },
  { term: "know what's what", content: "know the important facts about a situation" },
  {
    term: "not have a leg to stand on",
    content: "not have any way of proving that you are right about something",
  },
  {
    term: "not see the wood for the trees",
    content:
      "used for saying that someone cannot understand what is important in a situation because they are thinking too much about small details",
  },
  {
    term: "put two and two together",
    content: "guess what is happening or what something means based on what you have seen or heard",
  },
  {
    term: "quick/slow on the uptake",
    content: "taking a very short/long time to understand or realise something",
  },
  {
    term: "ring a bell",
    content:
      "something that rings a bell sounds familiar to you, although you cannot remember the exact details",
  },
  { term: "round the bend", content: "crazy" },
  {
    term: "split hairs",
    content: "argue or worry about very small details or differences that are not important",
  },
  {
    term: "take stock of",
    content:
      "spend some time thinking about the situation you are in before you decide what to do next",
  },
];
const wordFormation: TermRow[] = [
  { term: "assume", content: "assumption, assuming, unassuming, assumed" },
  {
    term: "believe",
    content:
      "disbelieve, belief, disbelief, (un)believer, (un)believable, disbelieving, unbelievably",
  },
  { term: "brilliant", content: "brilliance, brilliantly" },
  {
    term: "conceive",
    content: "conceptualise, concept, conception, conceptual, (in)conceivable, (in)conceivably",
  },
  { term: "confuse", content: "confusion, confused, confusing(ly)" },
  { term: "convince", content: "conviction, (un)convinced, (un)convincing(ly)" },
  { term: "decide", content: "decision, decider, decisiveness, deciding, (in)decisive(ly)" },
  { term: "define", content: "definition, defined, definitive(ly), (in)definite(ly)" },
  { term: "doubt", content: "doubter, doubtful(ly), undoubted(ly), doubtless" },
  {
    term: "explain",
    content: "explanation, explanatory, unexplained, (in)explicable, inexplicably",
  },
  { term: "imagine", content: "imagination, imaginings, imaginary, (un)imaginative(ly)" },
  {
    term: "judge",
    content:
      "judg(e)ment, judiciary, judiciousness, judicious, judicial, judg(e)mental, judiciously",
  },
  { term: "logic", content: "(il)logical(ly)" },
  { term: "opinion", content: "opinionated" },
  {
    term: "rational",
    content:
      "rationalise, rationalisation, rationalist, rationalism, (ir)rationality, (ir)rational(ly)",
  },
  {
    term: "reason",
    content: "reasoning, reasonableness, (un)reasonable, reasoned, (un)reasonably",
  },
  { term: "sane", content: "(in)sanity, insane(ly)" },
  {
    term: "sense",
    content:
      "(de)sensitise, nonsense, sensitivity, sensibility, senseless(ness), sensible, nonsensical, sensibly, sensitive(ly)",
  },
  {
    term: "think",
    content:
      "thought, thinker, thinking, thoughtfulness, thoughtlessness, (un)thinkable, thoughtful(ly), thoughtless(ly)",
  },
  { term: "wise", content: "wisdom, (un)wise(ly)" },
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

export function Unit2Overview() {
  return (
    <article id="c1-u2-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Thinking">
        <VocabularyTable terms={thinking} />
      </Card>
      <Card title="Topic vocabulary: Learning">
        <VocabularyTable terms={learning} />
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
