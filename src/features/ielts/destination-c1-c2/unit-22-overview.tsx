import { ReferenceLinks } from "./reference-links";
import "./course.css";

const quality = `aggravate (v) • better (v) • blemish (n) • chaos (n) • cheapen (v) • contaminate (v) • decay (v) • decline (v) • defective (adj) • detrimental (adj) • devastate (v) • enhance (v) • evaluate (v) • exacerbate (v) • exquisite (adj) • first-rate (adj) • flaw (n) • ideal (adj) • inadequate (adj) • invaluable (adj) • optimum (n, adj) • outclass (v) • prime (adj) • redeeming feature (n phr) • refurbish (v) • reinforce (v) • renovate (v) • rotten (adj) • rusty (adj) • satisfactory (adj) • shambles (n) • shoddy (adj) • sound (adj) • stale (adj) • streamline (v) • strengthen (v) • surpass (v) • ultimate (adj) • worsen (v) • wreck (v, n)`;

const arts = `abstract (n, adj) • auction (n) • audition (n) • bestseller (n) • collector's item (n phr) • curator (n) • fine art (n phr) • installation (n) • lines (n pl) • lyrics (n pl) • masterpiece (n) • paperback (n) • period (n, adj) • priceless (adj) • recital (n) • retrospective (n, adj) • score (n) • sketch (v, n) • work of art (n phr) • worthless (adj)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "brighten up",
    content:
      "start to have more colour or light; give something more colour or light; start looking or feeling happier; if the weather brightens up, it becomes sunnier",
  },
  {
    term: "brush up (on)",
    content: "practise and improve your skills or knowledge of something",
  },
  {
    term: "check out",
    content:
      "examine someone or something in order to be certain that everything is correct, true or satisfactory; if information checks out, you feel that it is true after examining it",
  },
  {
    term: "liven up",
    content:
      "make something more interesting or exciting, or become more interesting or exciting; give something a more interesting appearance, taste or other quality",
  },
  {
    term: "make over",
    content: "change or improve the appearance of someone or something · makeover (n)",
  },
  {
    term: "mess up",
    content:
      "make a mistake or do something badly; make something dirty or untidy; be the cause of someone's physical, emotional or mental problems",
  },
  {
    term: "paper over",
    content: "hide a problem or disagreement rather than finding a satisfactory solution to it",
  },
  {
    term: "patch up",
    content:
      "repair something, often quickly and not very well; become friends with someone again after a disagreement; give basic medical treatment to someone who is injured",
  },
  {
    term: "pick up",
    content: "improve",
  },
  {
    term: "run down",
    content:
      "if an organisation or area is run down, its size, importance and activity is reduced · run-down (adj)",
  },
  {
    term: "scrape through",
    content: "succeed in doing something, but not in a very impressive way",
  },
  {
    term: "smarten up",
    content:
      "improve the appearance of something, for example by cleaning or painting it; if you smarten up or smarten yourself up, you make yourself look tidy and clean",
  },
  {
    term: "stand out",
    content:
      "be much more impressive or important than others; be easy to see or notice because of being different · outstanding (adj)",
  },
  {
    term: "touch up",
    content: "make a surface look better with small improvements",
  },
  {
    term: "waste away",
    content:
      "gradually become thinner and weaker over a period of time, usually because of an illness",
  },
  {
    term: "write off",
    content:
      "damage a vehicle so badly that it is not worth repairing; decide that someone or something will not succeed and stop giving them your attention and energy · write-off (n)",
  },
];

const collocations: TermRow[] = [
  {
    term: "art",
    content:
      "have/get sth down to a fine art, art of doing, art to doing, art deco, art form, art gallery, art house",
  },
  {
    term: "bad",
    content:
      "go bad, go from bad to worse, feel bad (about), bad for, bad at (doing), in a bad way, (in) bad faith, bad apple, bad blood",
  },
  {
    term: "best",
    content:
      "make the best of, do your best, (all) for the best, at best, at your best, to the best of my knowledge, to the best of sb's ability, the best of both worlds, best friend",
  },
  {
    term: "better",
    content:
      "get better, get the better of, had better, (all) the better for, better than nothing, better luck next time, better off, better yet, for better or (for) worse, better half",
  },
  {
    term: "bottom",
    content:
      "come bottom, get to the bottom of, the bottom drops/falls out of, at the bottom (of), from the bottom of my heart, bottom line",
  },
  {
    term: "clean",
    content:
      "give sth a (good) clean, make a clean break, make a clean breast of, clean and tidy, a clean bill of health, a clean slate/sheet, clean sweep",
  },
  {
    term: "clear",
    content:
      "make/get sth clear, make yourself clear, (have) a clear conscience, clear in your mind (about), clear as a bell, clear as mud, clear case (of), clear evidence/indication",
  },
  {
    term: "dirty",
    content:
      "do the dirty on, do sb's dirty work, get your hands dirty, give sb a dirty look, dirty word, dirty tricks",
  },
  {
    term: "fine",
    content:
      "cut it fine, fine by sb, fine details/points, fine line between, with a fine-tooth(ed) comb, fine print",
  },
  {
    term: "fresh",
    content: "fresh from, fresh out of, fresh-faced, freshwater, fresh start, fresh air",
  },
  {
    term: "new",
    content: "new to, brand new, whole new, good as new, new-look, new age",
  },
  {
    term: "nice",
    content:
      "nice of sb (to do), nice for sb (to do), nice to sb, nice to meet/see sb, nice and warm/comfortable/clean, nice as pie, nice one",
  },
  {
    term: "old",
    content:
      "get/grow old, poor old, old age, old flame, old folk(s), old hand, old hat, old people's home, the Old Testament",
  },
  {
    term: "quality",
    content:
      "high/good/top quality, poor/bad/low quality, personal qualities, leadership qualities, quality control, quality of life, quality time",
  },
  {
    term: "style",
    content: "style sth/yourself as, style of, in style, out of style, with style",
  },
  {
    term: "top",
    content:
      "come out on top, sth gets on top of you, at the top of, on top (of), off the top of your head, on top of the world, top prize, top priority, top secret",
  },
  {
    term: "worse",
    content: "get worse, make matters/things worse, (take a turn) for the worse, worse for wear",
  },
  {
    term: "worst",
    content:
      "do your worst, fear the worst, be your own worst enemy, if (the) worst comes to (the) worst, at worst, the worst of all/both worlds",
  },
];

const idioms: TermRow[] = [
  {
    term: "a sight for sore eyes",
    content: "someone or something that you are very pleased to see",
  },
  {
    term: "Achilles' heel",
    content: "a weak feature of someone or something that could cause failure or be attacked",
  },
  {
    term: "add fuel to the fire",
    content: "make a bad situation worse",
  },
  {
    term: "below/under par",
    content: "below the usual or expected standard",
  },
  {
    term: "clean as a whistle",
    content: "completely honest or legal; extremely clean",
  },
  {
    term: "draw the line (at)",
    content: "say that you will definitely not allow or accept something",
  },
  {
    term: "last word in",
    content: "the newest and best type of something",
  },
  {
    term: "out of this world",
    content: "extremely good or impressive",
  },
  {
    term: "over the top",
    content: "more than what is considered normal or suitable",
  },
  {
    term: "pride of place",
    content: "in the place that is most central or important",
  },
  {
    term: "steal the show",
    content:
      "receive a lot of attention because you give the best performance in a show or other event",
  },
  {
    term: "the edge over",
    content:
      "an advantage that makes someone or something more successful than other people or things",
  },
];

const wordFormation: TermRow[] = [
  {
    term: "adequate",
    content: "(in)adequacy, inadequate, (in)adequately",
  },
  {
    term: "admire",
    content: "admiration, admirer, admirable, admirably, admiring(ly)",
  },
  {
    term: "art",
    content:
      "arts, artfulness, artificiality, artist, artiste, artistry, artlessness, artwork, artifact/artefact, artifice, arty, artistic(ally), artificial(ly), artful(ly), artless(ly)",
  },
  {
    term: "awe",
    content: "awfulness, awesomeness, awestruck, awful(ly), awesome(ly)",
  },
  {
    term: "class",
    content:
      "outclass, (de)classify, classics, classifieds, classification, classlessness, classmate, classroom, classwork, classic, classy, classless, (de)classified, classical(ly)",
  },
  {
    term: "collect",
    content: "collector, collection, collectable, collected, collective(ly)",
  },
  {
    term: "destroy",
    content: "destroyer, destruction, indestructible, destructive(ly)",
  },
  {
    term: "good",
    content: "goods, goodness, goodwill, goody/goodie",
  },
  {
    term: "ideal",
    content: "idealise, idealism, idealisation, idealist, idealistic, idealised, ideally",
  },
  {
    term: "imitate",
    content: "imitation, imitator, imitative, inimitable",
  },
  {
    term: "impress",
    content:
      "impression, (un)impressiveness, impressionism, impressionist, (un)impressed, impressionable, impressionistic, (un)impressive(ly)",
  },
  {
    term: "improve",
    content: "improvement, improvable, improved",
  },
  {
    term: "match",
    content:
      "matchmaker, matchmaking, matchstick, matchwood, matchbook, matchbox, matching, unmatched, matchless",
  },
  {
    term: "perfect",
    content: "(im)perfection, perfectionist, perfectionism, perfectible, perfectly, imperfect(ly)",
  },
  {
    term: "quality",
    content: "qualitative(ly)",
  },
  {
    term: "strong",
    content: "strengthen, strength, stronghold, strongly",
  },
  {
    term: "terror",
    content:
      "terrorise, terrify, terrorist, terrorism, terrible, terrific, terrifying, terrified, terribly",
  },
  {
    term: "use",
    content:
      "abuse, misuse, reuse, overuse, (ab)user, usefulness, usage, uselessness, (un)used, (un)usable, reusable, abused, abusive(ly), useful(ly), useless(ly)",
  },
  {
    term: "value",
    content:
      "revalue, overvalue, evaluate, (re)valuation, evaluation, overvaluation, valuer, valuables, (in)valuable, valueless",
  },
  {
    term: "worth",
    content: "worthlessness, worthy, worthless, worthwhile",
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

export function Unit22Overview() {
  return (
    <article id="c1-u22-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Quality">
        <VocabularyTable terms={quality} />
      </Card>
      <Card title="Topic vocabulary: The arts">
        <VocabularyTable terms={arts} />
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
