import { ReferenceLinks } from "./reference-links";
import "./course.css";

const chance = `approximate (v, adj) • ascribe (v) • assign (v) • attribute (v) • blow (n) • cause (v, n) • coincidence (n) • curse (v, n) • deliberate (adj) • determine (v) • fate (n) • fluctuate (v) • foresee (v) • freak (n, adj) • gamble (v) • haphazard (adj) • hazard (n) • inadvertent (adj) • instrumental (adj) • jinxed (adj) • likelihood (n) • lucky charm (n phr) • meander (v) • mishap (n) • mutate (v) • odds (n) • pick (v, n) • pot luck (n phr) • random (adj) • sign (n) • speculate (v) • spontaneous (adj) • startle (v) • statistics (n) • stray (v, adj, n) • superstition (n) • superstitious (adj) • transpire (v) • uncertainty (n) • wobble (v)`;

const nature = `agriculture (n) • appreciate (v) • catastrophe (n) • crop (n) • drought (n) • evacuate (v) • exploit (v) • famine (n) • flood (v, n) • fossil fuels (n phr) • global warming (n phr) • greenery (n) • habitat (n) • harvest (v, n) • hurricane (n) • instinct (n) • natural disaster (n phr) • resource (n) • scarce (adj) • species (n)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "chance upon",
    content: "find or see someone or something when you did not expect to",
  },
  {
    term: "come across",
    content: "meet someone or find something by chance",
  },
  {
    term: "cool down",
    content: "become cooler, or make something cooler",
  },
  {
    term: "cut back (on)",
    content: "reduce the amount of something, especially money that you spend",
  },
  {
    term: "die out",
    content: "become weaker or less common and then disappear completely",
  },
  {
    term: "dig up",
    content:
      "remove something from under the ground by digging; dig holes in an area of land; find information by searching carefully",
  },
  {
    term: "dry up",
    content:
      "if something dries up or is dried up, all the water comes out of it; stop being available",
  },
  {
    term: "get through",
    content:
      "use or finish something; manage to deal with a difficult situation or stay alive until it is over; finish dealing with some work, a subject, etc",
  },
  {
    term: "heat up",
    content: "make something hot; become hot",
  },
  {
    term: "kill off",
    content: "destroy living things so that most or all of them are dead",
  },
  {
    term: "put down to",
    content:
      "if you put something down to a particular reason, you think it has happened for that reason",
  },
  {
    term: "slip up",
    content: "make a careless mistake · slip-up (n)",
  },
  {
    term: "spring up",
    content: "appear or be produced suddenly and quickly",
  },
  {
    term: "store up",
    content:
      "keep a lot of something so that you can use it later; do something that will cause problems in the future",
  },
  {
    term: "throw out",
    content:
      "get rid of something that you no longer want, for example by putting it in a dustbin; force someone to leave a place or group; if someone in authority throws out a plan, proposal, etc they refuse to accept it",
  },
  {
    term: "throw up",
    content:
      "produce something new or unexpected; cause something such as dust or water to rise into the air",
  },
];

const collocations: TermRow[] = [
  {
    term: "bet",
    content: "bet (sth) on, make a bet (with sb), safe bet",
  },
  {
    term: "certain",
    content:
      "know/say for certain, certain to do, make certain, certain of/about, a certain (amount of sth)",
  },
  {
    term: "chance",
    content:
      "take a chance (on), leave to chance, by chance, by any chance, the/sb's chances of (doing), the chance to do, second chance, last chance, pure/sheer chance, there's every/no chance that",
  },
  { term: "dint", content: "by dint of" },
  {
    term: "disposal",
    content: "waste disposal, at sb's disposal, at the disposal of",
  },
  {
    term: "find",
    content:
      "find yourself (doing), find sb doing, find sth difficult/interesting/etc, find your way",
  },
  {
    term: "green",
    content:
      "green politics, green belt, (give sb) the green light, greenhouse, the greenhouse effect",
  },
  {
    term: "guess",
    content:
      "guess at, guess that, guess right, take/make/hazard a guess (at), rough guess, lucky guess, wild guess, educated guess, at a guess",
  },
  {
    term: "happen",
    content: "happen to do, it so happens that, as it happens",
  },
  {
    term: "lightning",
    content:
      "thunder and lightning, a bolt/flash of lightning, struck by lightning, at lightning speed",
  },
  {
    term: "luck",
    content:
      "push your luck, wish sb luck, trust to luck, bring you luck, the luck of the draw, a stroke/piece of luck, as luck would have it, in luck, with any luck",
  },
  {
    term: "natural",
    content:
      "completely/totally natural, natural causes, natural ability, natural resources, natural selection",
  },
  {
    term: "nature",
    content: "the nature of, by nature, in nature, Mother Nature, human nature, second nature",
  },
  {
    term: "odds",
    content:
      "the odds of doing, the odds are (that), the odds are in favour of/against, against all the odds",
  },
  {
    term: "rain",
    content:
      "rain hard/heavily, pour with rain, heavy/light rain, rainbow, rainwater, caught in the rain",
  },
  {
    term: "risk",
    content:
      "risk sth on, risk doing, risk one's life, take a risk, run the risk of, put sth at risk, pose a risk to, the risk of, at the risk of doing",
  },
  {
    term: "sun",
    content: "sun yourself, in the sun, sunbathe, sunlight, sunrise, sunset, sunshine",
  },
  {
    term: "threat",
    content:
      "pose a threat (to), face a threat, under threat, threat of, idle threat, bomb threat, death threat",
  },
  {
    term: "weather",
    content:
      "good/bad/etc weather, freak weather, in all weathers, under the weather, weather forecast, weatherproof",
  },
  {
    term: "wind",
    content: "light/strong wind, gust of wind, in the wind, winds of change",
  },
];

const idioms: TermRow[] = [
  {
    term: "an act of God",
    content:
      "an event such as a flood, lightning or an earthquake that is produced by natural forces, and that people have no control over",
  },
  {
    term: "come rain or shine",
    content:
      "used for saying that something always happens or someone always does something despite bad weather or difficult conditions",
  },
  {
    term: "down on your luck",
    content: "having a long period of difficulty finding work and earning money",
  },
  {
    term: "draw the short straw",
    content: "be chosen to do something unpleasant",
  },
  {
    term: "have green fingers",
    content: "be good at growing plants",
  },
  {
    term: "let nature take its course",
    content: "allow something to develop without trying to influence it",
  },
  {
    term: "no rhyme or reason",
    content: "used for emphasising that there is no reason or explanation for something",
  },
  {
    term: "out of the blue",
    content:
      "happening in a way that is sudden and unexpected, and does not seem connected with anything that happened before",
  },
  {
    term: "the luck of the draw",
    content: "used for saying people have limited control over what life brings them",
  },
  {
    term: "touch wood",
    content:
      "used when you have said that you have had good luck in order to prevent bad luck from happening to you",
  },
];

const wordFormation: TermRow[] = [
  { term: "assess", content: "reassess, (re)assessment, assessor, assessed" },
  { term: "cause", content: "causation, causal, causative" },
  {
    term: "conserve",
    content: "conservation, conservationist, conservatism, conservative(ly)",
  },
  { term: "ecology", content: "ecologist, ecological(ly)" },
  { term: "elude", content: "elusiveness, elusive(ly)" },
  { term: "erode", content: "erosion" },
  { term: "erupt", content: "eruption" },
  { term: "extinct", content: "extinction" },
  {
    term: "favour",
    content: "favouritism, favourite, (un)favourable, (un)favourably",
  },
  {
    term: "fortune",
    content: "misfortune, (un)fortunate(ly), fortuitous(ly)",
  },
  { term: "instinct", content: "instinctive(ly)" },
  {
    term: "intend",
    content: "intention, (un)intended, (un)intentional(ly)",
  },
  {
    term: "mount",
    content: "surmount, mountain, mountaineer(ing), (in)surmountable, mountainous",
  },
  { term: "mystery", content: "mystify, mystification, mysterious(ly)" },
  {
    term: "occur",
    content: "recur, occurrence, recurrence, recurring, recurrent",
  },
  { term: "probable", content: "(im)probability, improbable, (im)probably" },
  { term: "risk", content: "risky" },
  { term: "seem", content: "seeming(ly)" },
  { term: "threat", content: "threaten, threatened, threatening(ly)" },
  { term: "wild", content: "wilderness, wildlife, wildness, wildly" },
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

export function Unit12Overview() {
  return (
    <article id="c1-u12-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Chance">
        <VocabularyTable terms={chance} />
      </Card>
      <Card title="Topic vocabulary: Nature">
        <VocabularyTable terms={nature} />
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
