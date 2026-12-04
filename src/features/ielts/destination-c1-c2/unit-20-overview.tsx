import { ReferenceLinks } from "./reference-links";
import "./course.css";

const power = `aggression (n) • authority (n) • benign (adj) • bully (v, n) • command (v, n) • conquer (v) • consent (v, n) • controversy (n) • dictator (n) • dominate (v) • eliminate (v) • enforce (v) • entitled (adj) • exempt (adj) • former (adj) • impose (v) • inferior (adj) • intimidate (v) • label (v, n) • liberate (v) • mainstream (n, adj) • master (v, n) • minister (n) • monarch (n) • prohibit (v) • reign (v, n) • reinforce (v) • reluctant (adj) • resist (v) • restrict (v) • society (n) • subject (v, n) • subjective (adj) • submit (v) • summon (v) • superior (adj) • undermine (v) • unrest (n) • victimise (v) • vulnerable (adj)`;

const socialIssues = `abolish (v) • advocate (v) • alleviate (v) • bureaucracy (n) • charity (n) • class (n) • community (n) • convict (v, n) • corruption (n) • deterrent (n) • heritage (n) • immigration (n) • industrial action (n phr) • institution (n) • legislation (n) • prejudice (n) • prison reform (n phr) • privileged (adj) • prosecute (v) • state (n)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "back down",
    content:
      "stop asking for something or stop saying that you will do something, because a lot of people oppose you",
  },
  {
    term: "blend in",
    content:
      "if someone or something blends in, they are similar to the other people, objects, buildings, etc around them, and so they seem appropriate or you do not notice them",
  },
  {
    term: "bring about",
    content: "make something happen, especially to cause changes in a situation",
  },
  {
    term: "crack down (on)",
    content: "start dealing with someone or something much more strictly · crackdown (n)",
  },
  {
    term: "get in",
    content: "be elected for a political job",
  },
  {
    term: "get off",
    content:
      "not be punished severely or at all for something you have been accused of in court; have a particular period of time as a holiday; send something, for example in the post",
  },
  {
    term: "give in",
    content:
      "stop competing or arguing and accept that you cannot win; if you give in to something, you can no longer control the feeling of wanting it",
  },
  {
    term: "hit back",
    content: "criticise someone who has criticised you; deliberately hurt someone who has hurt you",
  },
  {
    term: "lock up",
    content:
      "put someone in a prison; lock all the doors and windows of a building so that no one can get in",
  },
  {
    term: "opt out (of)",
    content: "decide not to take part in something or stop taking part in it",
  },
  {
    term: "phase out",
    content: "gradually stop using something",
  },
  {
    term: "push around",
    content: "keep telling someone what to do in an unfair or unpleasant way",
  },
  {
    term: "single out",
    content: "choose one person from a group for special attention",
  },
  {
    term: "stand up to",
    content: "not allow yourself to be treated badly, especially by someone in authority",
  },
  {
    term: "take over",
    content: "take control of something; begin to do something that someone else was doing",
  },
  {
    term: "talk down to",
    content: "talk to someone as if you think they are not as clever or important as you are",
  },
];

const collocations: TermRow[] = [
  {
    term: "arm",
    content:
      "arm sb with, arm yourself against, take up arms (against), lay down (your) arms, up in arms (about), arms control, arms race",
  },
  {
    term: "authority",
    content:
      "have the authority to do, grant sb the authority to do, have authority over, have sth on good authority, in authority, with authority, the authorities, local authority",
  },
  {
    term: "charge",
    content: "charge sb with, charge sb for, take charge, (put) in charge (of), overall charge",
  },
  {
    term: "class",
    content:
      "class sb/sth as, social class, working/middle/upper class, ruling class, class system, class differences, class war",
  },
  {
    term: "crime",
    content:
      "commit/report/witness/solve a crime, fight/combat crime, the scene of a crime, organised crime, crime prevention, crime rate, crime wave",
  },
  {
    term: "deny",
    content:
      "deny sb sth, deny a request, deny that, deny doing, deny having done, deny (all) responsibility for",
  },
  {
    term: "example",
    content:
      "make an example of, set an example, follow an example, give an example, an example of, classic/prime example",
  },
  {
    term: "force",
    content:
      "force sb to do, force sth on sb, force your way into/through, force a smile, with force, police force, armed forces",
  },
  {
    term: "grant",
    content: "grant sth to, grant sb permission/authority, grant a request, grant sb's wish",
  },
  {
    term: "law",
    content:
      "become law, break/follow/uphold the law, pass/amend/repeal a law, lay down the law, practise law, against the law, above the law, by/under law, law and order",
  },
  {
    term: "lock",
    content: "lock sth in, lock horns with, under lock and key, locksmith",
  },
  {
    term: "peer",
    content: "peer group, peer pressure",
  },
  {
    term: "power",
    content:
      "take/seize/hold/exercise/exert/wield/abuse power, in power, beyond sb's power, power to do, power struggle, power structure, power base",
  },
  {
    term: "prison",
    content:
      "go to prison, send sb to prison, in prison, prison term, prison sentence, prison reform, prison officer, open prison",
  },
  {
    term: "provoke",
    content: "provoke sb into doing, provoke a reaction/protest/response, provoke outrage",
  },
  {
    term: "right",
    content:
      "have a/the/no/every right to do, give sb the right to do, right and wrong, right in saying/thinking/believing, right (of sb) to do, equal rights, human rights, animal rights",
  },
  {
    term: "rule",
    content:
      "break/bend/follow the rules, against the rules, as a rule, rule of law, rule of thumb, rules and regulations",
  },
  {
    term: "sentence",
    content:
      "sentence sb to, pass sentence, serve a sentence (of five years, etc), prison sentence, death sentence",
  },
  {
    term: "social",
    content:
      "social conditions, social contact, social security, social services, social call, social worker, social club, social life",
  },
  {
    term: "subject",
    content:
      "subject sb to, bring up / get onto a subject, drop/change the subject, subject to, the subject of, British subject",
  },
];

const idioms: TermRow[] = [
  {
    term: "bury your head in the sand",
    content: "ignore a problem or an unpleasant situation and hope that it will disappear",
  },
  {
    term: "gain/get/have/take the upper hand",
    content: "gain/get/have/take control or advantage over a person or situation",
  },
  {
    term: "get/have your way",
    content: "be allowed to have or do what you want",
  },
  {
    term: "live and let live",
    content:
      "used for saying that you should accept other people's beliefs and way of life, even if they are very different from your own",
  },
  {
    term: "pull (a few) strings",
    content:
      "use your influence in order to get something you want or to help someone, especially when this is unfair",
  },
  {
    term: "red tape",
    content: "documents, rules or processes that cause delays",
  },
  {
    term: "take the law into your own hands",
    content:
      "punish someone in your own way without involving the police or the courts, often by doing something illegal yourself",
  },
  {
    term: "the powers that be",
    content: "the people who control a situation",
  },
  {
    term: "throw the book at sb",
    content: "punish someone very severely",
  },
  {
    term: "under sb's thumb",
    content: "completely controlled by someone else",
  },
];

const wordFormation: TermRow[] = [
  {
    term: "aggression",
    content: "aggressiveness, aggressor, aggressive(ly)",
  },
  {
    term: "argue",
    content: "argument, argumentative(ly), (un)arguable, arguably",
  },
  {
    term: "charity",
    content: "charitableness, (un)charitable, (un)charitably",
  },
  {
    term: "crime",
    content: "(de)criminalise, criminal, criminality, criminally",
  },
  {
    term: "dominate",
    content:
      "domineer, domination, (pre)dominance, dominant, domineering, dominating, predominant(ly)",
  },
  {
    term: "duty",
    content: "dutiful(ly)",
  },
  {
    term: "example",
    content: "exemplify, exemplification, exemplary",
  },
  {
    term: "govern",
    content: "misgovern, government, governor, governess, governing, governmental, ungovernable",
  },
  {
    term: "hard",
    content: "harden, hardship, hardness, hardy, hardly",
  },
  {
    term: "indicate",
    content: "indication, indicator, indicative",
  },
  {
    term: "institute",
    content: "institutionalise, institution, institutional, institutionalised",
  },
  {
    term: "might",
    content: "mighty, mightily",
  },
  {
    term: "moral",
    content: "moralise, demoralise, (im/a)morality, moralist, morale, (im/a)moral, (im/a)morally",
  },
  {
    term: "office",
    content: "officiate, official(dom), officer, officious, (un)official(ly)",
  },
  {
    term: "permit",
    content: "permission, permissiveness, permissible, permissive",
  },
  {
    term: "persuade",
    content: "dissuade, persuasion, persuasiveness, persuasive(ly)",
  },
  {
    term: "power",
    content: "empower, overpower, empowerment, powerlessness, powerful(ly), powerless(ly)",
  },
  {
    term: "prejudice",
    content: "(un)prejudiced, prejudicial",
  },
  {
    term: "provoke",
    content: "provocation, provocative(ly)",
  },
  {
    term: "signify",
    content: "(in)significance, (in)significant(ly)",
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

export function Unit20Overview() {
  return (
    <article id="c1-u20-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Power">
        <VocabularyTable terms={power} />
      </Card>
      <Card title="Topic vocabulary: Social issues">
        <VocabularyTable terms={socialIssues} />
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
