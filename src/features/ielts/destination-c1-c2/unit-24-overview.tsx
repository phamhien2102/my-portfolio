import { ReferenceLinks } from "./reference-links";
import "./course.css";

const relationships = `adjacent (adj) • attach (v) • bond (v, n) • coexist (v) • coherent (adj) • compatible (adj) • comprise (v) • compromise (v, n) • conflict (v, n) • confront (v) • consistent (adj) • contradict (v) • contrasting (adj) • cooperate (v) • correspond (v) • dispute (v, n) • distinguish (v) • diverse (adj) • divorce (v, n) • equivalent (n, adj) • exclude (v) • external (adj) • identify (v) • integral (adj) • integrate (v) • interfere (v) • intermediate (adj) • internal (adj) • intervene (v) • intimate (adj) • involve (v) • joint (adj) • liken (v) • link (v, n) • merge (v) • mutual (adj) • negotiate (v) • related (adj) • relative (adj) • resemblance (n)`;

const people = `acquaintance (n) • adopt (v) • ancestor (n) • citizen (n) • companion (n) • dependant (n) • descendant (n) • empathise (v) • extrovert (n) • foster (v) • guardian (n) • introvert (n) • partner (n) • peer (n) • predecessor (n) • sibling (n) • spouse (n) • stepmother/son/etc (n) • successor (n) • sympathise (v)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "answer back",
    content: "reply rudely to someone who has more authority than you",
  },
  {
    term: "ask out",
    content:
      "invite someone to go with you to a cinema, restaurant, etc because you want to start a romantic or sexual relationship with them",
  },
  {
    term: "break up",
    content:
      "if two people break up, they end their relationship; break something to make smaller pieces; if a meeting or other event breaks up, or if you break it up, it ends and people leave",
  },
  {
    term: "bring out",
    content:
      "make someone or something show a quality that they have; produce a new product and start to sell it",
  },
  {
    term: "bring together",
    content:
      "create a situation in which people meet and do something together, especially when they would not usually do so",
  },
  {
    term: "bump into",
    content: "meet someone unexpectedly; accidentally hit against something",
  },
  {
    term: "cancel out",
    content: "stop something from having any effect",
  },
  {
    term: "come between",
    content: "cause a disagreement or argument between people",
  },
  {
    term: "crowd around",
    content: "move to a particular place at the same time as a lot of other people",
  },
  {
    term: "go together",
    content:
      "if two or more things go together, they frequently exist together; if two things go together, they seem good, natural or attractive in combination with each other",
  },
  {
    term: "meet up",
    content: "come together with someone, either unexpectedly or as planned",
  },
  {
    term: "open up",
    content:
      "talk more about your personal feelings and experiences; open a locked door, container or building; make it easier to travel or do business in a country",
  },
  {
    term: "pick on",
    content: "keep treating someone badly or unfairly, especially by criticising them",
  },
  {
    term: "sound out",
    content: "try to find out someone's opinions, ideas, feelings, etc by talking to them",
  },
  {
    term: "take after",
    content: "look or behave like an older relative",
  },
  {
    term: "take to",
    content: "begin to like someone or something; start doing something as a habit",
  },
];

const collocations: TermRow[] = [
  {
    term: "born",
    content: "born to do, born on/in, born of, born into, born and bred, born-again, newborn",
  },
  {
    term: "child",
    content:
      "as a child, only child, a child of, child abuse, childcare, child's play, child support",
  },
  {
    term: "common",
    content:
      "have sth in common (with sb), common for sb/sth to do, common to, common language, the common people, common practice",
  },
  {
    term: "equal",
    content:
      "of equal size/quality/value, equal in size/quality/value, equal to, roughly equal (to), equal rights",
  },
  {
    term: "family",
    content:
      "have/start a family, nuclear family, extended family, single-parent family, a family of, in the family, one of the family, family tree, family name, family values",
  },
  {
    term: "feature",
    content:
      "feature sb/sth in, a feature of, distinguishing feature, safety features, feature film, feature writer",
  },
  {
    term: "friend",
    content:
      "make friends (with), close/good/great friend, old friend, friend of the family, family friend, circle of friends, friends with",
  },
  {
    term: "generation",
    content: "the older/younger generation, generation gap, Generation X, future generations",
  },
  {
    term: "human",
    content: "human behaviour, human being, human error, human nature, human race, human rights",
  },
  {
    term: "love",
    content:
      "love to do, love doing, give/send your love to, (fall) in love (with sb), love for, true love, love at first sight, love affair, loved ones",
  },
  {
    term: "marriage",
    content: "(related) by marriage, marriage guidance, marriage vows, marriage of convenience",
  },
  {
    term: "mother",
    content:
      "the mother of, mother country, mother-in-law, motherland, Mother Nature, Mother's Day, mother-to-be, mother tongue",
  },
  {
    term: "national",
    content:
      "in the national interest, national anthem, national costume/dress, national debt, national holiday",
  },
  {
    term: "native",
    content:
      "go native, native to, a native of, native speaker, non-native speaker, native land, native species",
  },
  {
    term: "near",
    content:
      "near to (doing sth), the near future, from near and far, a near thing, the nearest thing to, your nearest and dearest",
  },
  {
    term: "person",
    content: "do sth in person, meet sb in person",
  },
  {
    term: "relative",
    content:
      "it's (all) relative, relative to, close/near relative, distant relative, a relative of yours, relative clause/pronoun",
  },
  {
    term: "respect",
    content:
      "respect sb for, respect sb as, gain/lose sb's respect, command/deserve/earn/win respect, treat sb with respect, with respect to, in this/that respect",
  },
  {
    term: "support",
    content:
      "support doing sth, support sb (financially), support an idea, support a team, offer support, in support of",
  },
  {
    term: "wedding",
    content:
      "wedding anniversary, wedding cake, wedding ceremony, wedding dress, wedding invitation, wedding ring, wedding present",
  },
];

const idioms: TermRow[] = [
  {
    term: "be born with a silver spoon in your mouth",
    content: "have advantages because you come from a rich family",
  },
  {
    term: "be on the same wavelength",
    content:
      "understand the way another person thinks because you often have the same ideas and opinions they do",
  },
  {
    term: "get on like a house on fire",
    content: "become good friends very quickly and have a lot to talk to each other about",
  },
  {
    term: "in sb's bad/good books",
    content: "used for saying that someone is annoyed/pleased with you",
  },
  {
    term: "like two peas in a pod",
    content: "used for saying that two people look, behave or think exactly the same",
  },
  {
    term: "on good terms (with)",
    content: "have a good relationship with someone",
  },
  {
    term: "put sth in perspective",
    content:
      "provide a sensible way of judging how good, bad, important, etc something is in comparison with other things",
  },
  {
    term: "sb is only human",
    content:
      "used for saying someone has been weak in the ways most people are weak and should not be blamed for their behaviour",
  },
  {
    term: "see eye to eye (with sb)",
    content: "agree with someone or have the same opinion as them",
  },
  {
    term: "your flesh and blood",
    content: "your relative",
  },
];

const wordFormation: TermRow[] = [
  {
    term: "appear",
    content: "disappear, reappear, (dis/re)appearance, apparition, apparent(ly)",
  },
  {
    term: "appreciate",
    content: "appreciation, appreciable, appreciably, (un)appreciative(ly)",
  },
  {
    term: "associate",
    content: "dissociate, association, associate, associated",
  },
  {
    term: "attach",
    content: "reattach, attachment, (un)attached",
  },
  {
    term: "character",
    content: "characterise, characterisation, (un)characteristic, characterless",
  },
  {
    term: "connect",
    content:
      "disconnect, reconnect, interconnect, (dis/re)connection, (inter)connecting, (un/dis/inter)connected, connector",
  },
  {
    term: "familiar",
    content: "familiarise, (un)familiarity, unfamiliar, familiarly",
  },
  {
    term: "human",
    content: "humanise, humanity, humanism, humanist, humanities, humanitarian, humane, humanly",
  },
  {
    term: "individual",
    content: "individualise, individualisation, individuality, individualist, individually",
  },
  {
    term: "inherit",
    content: "inheritance, heritage, heredity, hereditary",
  },
  {
    term: "intimate",
    content: "intimacy, intimately",
  },
  {
    term: "loyal",
    content: "(dis)loyalty, disloyal, (dis)loyally",
  },
  {
    term: "observe",
    content: "observation, observance, observer, observatory, observable, observant, observably",
  },
  {
    term: "parent",
    content: "parenting, parentage, parenthood, parental(ly)",
  },
  {
    term: "perceive",
    content: "perception, perceptiveness, (im)perceptible, (im)perceptibly, perceptive(ly)",
  },
  {
    term: "person",
    content:
      "personalise, impersonate, personality, personnel, interpersonal, personalised, (im)personal(ly)",
  },
  {
    term: "race",
    content: "racism, racist, interracial, racial(ly)",
  },
  {
    term: "relate",
    content: "relation, relationship, (un)related, relative(ly)",
  },
  {
    term: "self",
    content: "(un)selfishness, selflessness, (un)selfish(ly), selfless(ly)",
  },
  {
    term: "separate",
    content: "separation, (in)separable, separated, separately",
  },
  {
    term: "sympathy",
    content: "sympathise, sympathiser, (un)sympathetic, (un)sympathetically",
  },
  {
    term: "young",
    content: "youngster, youth, youthful",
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

export function Unit24Overview() {
  return (
    <article id="c1-u24-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Relationships">
        <VocabularyTable terms={relationships} />
      </Card>
      <Card title="Topic vocabulary: People">
        <VocabularyTable terms={people} />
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
