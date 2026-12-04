import { ReferenceLinks } from "./reference-links";
import "./course.css";

const reactions = `acknowledge (v) • agonise (v) • apathy (n) • avoid (v) • behaviour (n) • chuckle (v, n) • comfort (v, n) • conduct (v, n) • consequence (n) • contentment (n) • cross (adj) • dignity (n) • disgust (v, n) • disillusioned (adj) • fed up (adj) • giggle (v, n) • glance (v, n) • glimpse (v, n) • gloat (v) • glum (adj) • grimace (v, n) • grin (v, n) • handle (v) • impatient (adj) • inertia (n) • manners (n) • manoeuvre (v, n) • moan (v, n) • mock (v) • neglect (v, n) • peep (v, n) • peer (v) • prevent (v) • rejoice (v) • resent (v) • resolute (adj) • smirk (v, n) • snap (v) • tactic (n) • terror (n)`;

const health = `administer (v) • admit (v) • agony (n) • antidote (n) • consultant (n) • diagnosis (n) • inoculate (v) • irritation (n) • numb (adj) • nursing home (n phr) • paralysis (n) • plaster (n) • prescribe (v) • prevent(at)ive medicine (n phr) • prognosis (n) • sick leave (n phr) • side effect (n phr) • syringe (n) • vaccine (n) • ward (n)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "black out",
    content:
      "suddenly become unconscious; make a place dark by turning off all the lights · blackout (n)",
  },
  {
    term: "come out in",
    content: "become covered in spots",
  },
  {
    term: "come round",
    content:
      "become conscious again after being unconscious; happen again; go to a place where someone is, to visit them; be persuaded to change your opinion or decision",
  },
  {
    term: "cotton on",
    content: "begin to realise or understand something",
  },
  {
    term: "crease up",
    content: "laugh a lot, or make someone laugh a lot",
  },
  {
    term: "follow up",
    content:
      "check the health of someone who has received medical treatment; try to find out more about something · follow-up (n)",
  },
  {
    term: "get down",
    content: "make someone feel sad or lose hope",
  },
  {
    term: "get over",
    content:
      "start to feel happy or well again after something bad has happened; solve or deal with a problem",
  },
  {
    term: "go down (well/badly) (with sb)",
    content: "produce a particular reaction",
  },
  {
    term: "lash out",
    content:
      "try to hit or attack someone suddenly and violently; speak angrily to or against someone",
  },
  {
    term: "pass away/on",
    content: "die (used to avoid saying 'die' when you think this might upset someone)",
  },
  {
    term: "play up",
    content: "cause difficulties or pain for someone; behave badly",
  },
  {
    term: "pull through",
    content:
      "manage to stay alive after you have been very ill or very badly injured; succeed in a very difficult situation, or help someone do this",
  },
  {
    term: "shrivel up",
    content: "become smaller and thinner and not look fresh and healthy; become weaker or smaller",
  },
  {
    term: "summon up",
    content:
      "manage to produce a quality or a reaction that helps you deal with a difficult situation",
  },
  {
    term: "ward off",
    content: "do something to prevent someone or something from harming you",
  },
];

const collocations: TermRow[] = [
  {
    term: "act",
    content:
      "act in good/bad faith, act out of desperation/necessity, act the part/role of, act on sb's advice/orders/behalf, put on an act, get your act together, in the act (of doing)",
  },
  {
    term: "behaviour",
    content:
      "behaviour towards, pattern of behaviour, on your best behaviour, aggressive/antisocial/violent/bad/good/exemplary behaviour",
  },
  {
    term: "consequence",
    content:
      "accept/face the consequences, consequence of, serious/disastrous/dire consequences, as a consequence, in consequence, of no/little consequence",
  },
  {
    term: "cry",
    content:
      "cry with pain/happiness/relief, cry over/about, cry for help, cry yourself to sleep, cry your eyes/heart out, cry on sb's shoulder, have a (good) cry, cry of, a far cry from",
  },
  {
    term: "dead",
    content:
      "go dead, drop dead, dead (set) against (doing), in dead trouble, dead and buried, dead silence, dead centre, dead and gone, dead tired, dead ahead",
  },
  {
    term: "effect",
    content:
      "have an/no/little/some effect (on), come into effect, put/bring sth into effect, adverse/beneficial effect, for effect, in effect, with effect from",
  },
  {
    term: "feel",
    content:
      "get/have a feel for, feel free, feel like (doing), feel as if / as though, feel strongly about, feel the effects/benefits of, feel guilty, feel your way, feel at home",
  },
  {
    term: "health",
    content:
      "good/bad for your health, in good/poor health, ill health, health and safety, health hazard/risk, health centre, health club, health food, health service",
  },
  {
    term: "ill",
    content: "fall / be taken ill (with), critically/seriously/terminally ill",
  },
  {
    term: "kind",
    content:
      "kind of sb to do, respond in kind, kind(s) of, of some/any kind, of a/the kind, kind regards",
  },
  {
    term: "laugh",
    content:
      "laugh at/about, laugh in sb's face, make sb laugh, have a good laugh, have the last laugh, don't make me laugh, for a laugh, a laugh a minute",
  },
  {
    term: "life",
    content:
      "put sb's life at risk, lose a life, bring sth to life, come to life, not on your life, save sb's life, take your own life, that's life, this is the life, quality of life",
  },
  {
    term: "live",
    content:
      "live a life of crime/luxury, live to the age of, can live with, live and let live, live and learn, live beyond/within your means, live in hope, live a lie, live to tell the tale",
  },
  {
    term: "medicine",
    content: "take medicine, alternative/complementary/herbal medicine, medicine cabinet",
  },
  {
    term: "polite",
    content:
      "polite to, polite of, just/only being polite, polite conversation, polite company, polite society",
  },
  {
    term: "react",
    content: "react to, react by doing, react accordingly/appropriately, react with, react against",
  },
  {
    term: "reaction",
    content:
      "cause/produce/provoke/trigger a reaction (to), reaction against, adverse/gut/immediate reaction, chain reaction",
  },
  {
    term: "response",
    content: "response to, in response to, response from, no response, response time",
  },
  {
    term: "sick",
    content:
      "call in sick, feel sick, make sb sick, sick as a parrot, worried sick, sick and tired (of), sick with fear/worry/etc, sick at heart, sick bag",
  },
  {
    term: "treat",
    content:
      "treat cruelly/badly/fairly/unjustly, treat sb with, treat sb for, treat sb like, treat sb to, treat a/an illness/disease/patient/etc, in for a treat",
  },
];

const idioms: TermRow[] = [
  {
    term: "cry over spilt milk",
    content: "waste time feeling upset about something bad that has happened and cannot be changed",
  },
  {
    term: "fly off the handle",
    content: "suddenly become extremely angry without a good reason",
  },
  {
    term: "give sb a taste/dose of their own medicine",
    content: "treat someone in the same bad way they treat other people",
  },
  {
    term: "give sth a miss",
    content: "decide not to do something that you usually do",
  },
  {
    term: "grin and bear it",
    content: "accept a difficult situation without complaining or showing how you feel",
  },
  {
    term: "keep a straight face",
    content: "remain serious and not laugh",
  },
  {
    term: "keep your hair on",
    content: "used for telling someone not to get angry or upset",
  },
  {
    term: "kick yourself",
    content: "be very annoyed because you have made a mistake, missed an opportunity, etc",
  },
  {
    term: "let off steam",
    content: "shout or do something that allows you to get rid of anger",
  },
  {
    term: "let sleeping dogs lie",
    content: "leave a person or situation alone if they might cause you trouble",
  },
  {
    term: "never/don't look a gift horse in the mouth",
    content:
      "if you are given something good, you should not complain about it or try to find things that are wrong with it",
  },
  {
    term: "up in arms about",
    content: "angry and complaining about something",
  },
];

const wordFormation: TermRow[] = [
  {
    term: "act",
    content:
      "enact, react, counteract, interact, transact, overact, overreact, (de/re)activate, acting, actor, actress, action, (in)activity, radioactivity, transaction, activist, activism, interaction, (over)reaction, overacting, reactionary, reactor, transactional, active, hyperactive, radioactive, overactive, (in)active(ly)",
  },
  {
    term: "approve",
    content: "disapprove, (dis)approval, (dis)approved, (dis)approving(ly)",
  },
  {
    term: "avoid",
    content: "avoidance, (un)avoidable, unavoidably",
  },
  {
    term: "content",
    content: "(dis)contentment, discontent, (dis)contented",
  },
  {
    term: "depend",
    content: "(in)dependence, dependant, dependency, depending, dependable, (in)dependent(ly)",
  },
  {
    term: "derive",
    content: "derivation, derivative",
  },
  {
    term: "effect",
    content: "(in)effectiveness, (in)effectual, (in)effective(ly)",
  },
  {
    term: "fold",
    content: "enfold, unfold, folder, (un)folding, foldaway",
  },
  {
    term: "fruit",
    content: "fruitfulness, fruitlessness, fruition, fruitful(ly), fruitless(ly)",
  },
  {
    term: "hand",
    content: "handle, handler, handling, handout, handover, handful, handmade, underhand, handy",
  },
  {
    term: "illusion",
    content: "disillusion, disillusionment, disillusioned, illusory",
  },
  {
    term: "know",
    content:
      "acknowledge, knowledge, acknowledgement, knowledgeable, acknowledged, (un)known, knowing",
  },
  {
    term: "neglect",
    content: "negligence, negligible, negligibly, negligent(ly), neglectful(ly)",
  },
  {
    term: "patient",
    content: "patience, impatient, (im)patiently",
  },
  {
    term: "prevent",
    content: "prevention, preventative, preventive, (un)preventable",
  },
  {
    term: "regret",
    content: "regrettable, regrettably, regretful(ly)",
  },
  {
    term: "resolve",
    content: "(ir)resolution, resoluteness, (un)resolved, (ir)resolute(ly)",
  },
  {
    term: "respond",
    content: "response, respondent, (un)responsive(ly)",
  },
  {
    term: "result",
    content: "resultant, resulting",
  },
  {
    term: "sense",
    content:
      "(de)sensitise, sensation, (in)sensitivity, hypersensitivity, hypersensitive, oversensitive, sensuality, sensuousness, sensor, sensory, (in)sensitive(ly), (un)sensational(ly), sensual(ly), sensuous(ly)",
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

export function Unit18Overview() {
  return (
    <article id="c1-u18-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Reactions">
        <VocabularyTable terms={reactions} />
      </Card>
      <Card title="Topic vocabulary: Health">
        <VocabularyTable terms={health} />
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
