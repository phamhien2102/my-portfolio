import { ReferenceLinks } from "./reference-links";
import "./course.css";

const quantity = `abundant (adj) • ample (adj) • area (n) • average (n, adj) • batch (v, n) • bulk (n) • considerable (adj) • countless (adj) • dimension (n) • diminish (v) • equation (n) • equidistant (adj) • expand (v) • extent (n) • finite (adj) • force (v, n) • fraction (n) • heap (v, n) • imbalance (n) • immense (adj) • intensity (n) • magnitude (n) • major (adj) • mass (n) • meagre (adj) • minor (adj) • minute (adj) • multiple (n, adj) • proportion (n) • quantify (v) • rate (v, n) • ratio (n) • ration (v, n) • shrink (v) • sufficient (adj) • sum (n) • uneven (adj) • vast (adj) • volume (n) • widespread (adj)`;

const money = `benefit (v, n) • compensation (n) • damages (n) • debt (n) • deduct (v) • deposit (v, n) • direct debit (n phr) • dividend (n) • down payment (n phr) • finance (v, n) • insurance (n) • interest (n) • investment (n) • lump sum (n phr) • mortgage (n) • overdraft (n) • pension (n) • share (n) • speculate (v) • withdraw (v)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "add up to",
    content:
      "if separate amounts add up to a total amount, together they form that total; combine to produce a particular result or effect",
  },
  {
    term: "break down",
    content: "divide something such as a total amount into separate parts · breakdown (n)",
  },
  {
    term: "build up",
    content:
      "increase or make something increase; gradually develop; talk about someone or something in a very positive way so that people are impressed with them; make someone bigger, healthier and stronger, especially by making them eat more · build-up (n)",
  },
  {
    term: "buy off",
    content: "give someone money so that they do not act against you",
  },
  {
    term: "buy out",
    content:
      "pay money to your business partner so that you can control all of a business you previously owned together · buyout (n)",
  },
  {
    term: "buy up",
    content: "buy large amounts of something or all of it that is available",
  },
  {
    term: "carry over",
    content:
      "take something that you earn or are given in one year or period of time into the next one · carry-over (n)",
  },
  {
    term: "clock up",
    content: "reach a particular number or amount",
  },
  {
    term: "club together",
    content:
      "if people club together, each of them gives some money so all the money collected can be used to buy something",
  },
  {
    term: "drum up",
    content: "try to make people support you or buy something from you",
  },
  {
    term: "mount up",
    content: "get much larger",
  },
  {
    term: "pay back",
    content: "give someone the same amount of money that you borrowed from them",
  },
  {
    term: "pay out",
    content:
      "spend or pay money, especially a lot of money; provide money from an amount invested over a period of time",
  },
  {
    term: "size up",
    content: "think carefully and form an opinion about a person or a situation",
  },
  {
    term: "take away",
    content: "remove one number or quantity from another number or quantity",
  },
  {
    term: "weigh down",
    content:
      "make someone heavy and unable to move easily; cause problems for someone or something or make someone worried",
  },
];

const collocations: TermRow[] = [
  {
    term: "big",
    content:
      "make a big thing out of, make it big, big on, big of sb (to do), great big, big business, big-headed, big-hearted, Big Bang, big name, big money, big game",
  },
  {
    term: "deal",
    content:
      "deal in, deal with, deal a blow to, make a big deal (out) of, cut/make/reach/strike a deal (with), get/have a good deal (on), big deal, a good/great deal of",
  },
  {
    term: "depth",
    content: "in depth, to/at a depth of, hidden depths, the depths of, out of your depth",
  },
  {
    term: "fat",
    content: "get/grow fat (on), fat chance, a fat lot of good/help/use",
  },
  {
    term: "high",
    content:
      "look/search high and low, high risk of, high priority, in high spirits, high finance, high time, on a high, a new/all-time/record high, high tech, high street",
  },
  {
    term: "large",
    content: "(as) large as life, at large, in large measure/part, larger than life, large-scale",
  },
  {
    term: "length",
    content:
      "go to great/any/etc lengths, run the length (and breadth) of, of (un)equal length, in length, (for any) length of time, at (some/great) length",
  },
  {
    term: "load",
    content:
      "load sth with/into, take a load off (your feet), a (whole) load of, loads of, a heavy load to bear/carry",
  },
  {
    term: "long",
    content:
      "take a long hard look at, at long last, long way, in the long run/term, long time no see, as/so long as, long-distance, all day/week/etc long",
  },
  {
    term: "lot",
    content:
      "that's your lot, have a lot on, lots of, a lot of, an awful lot, a lot on your mind, the lot, sb's lot (in life)",
  },
  {
    term: "money",
    content:
      "make/earn/spend/cost/etc money, get your money's worth, put your money where your mouth is, pay good money for, made of money, for my money",
  },
  {
    term: "pay",
    content:
      "pay dearly for, pay sb a compliment, pay your way, pay your (last) respects to, pay the penalty/price for, it pays to, pay rise, pay and display, pay freeze, take-home pay",
  },
  {
    term: "poor",
    content: "(come a) poor second, poor loser, poor girl/boy/etc, poor relation, a poor man's sth",
  },
  {
    term: "rich",
    content: "rich in, filthy/stinking rich, rich and famous, (the) rich and (the) poor",
  },
  {
    term: "share",
    content:
      "share with/between/among, share and share alike, share in/of, shareholder, share index, share option, share-out",
  },
  {
    term: "short",
    content:
      "(run) short of, (have a) short temper/fuse, draw/get the short straw, make short work of, a short while/period/spell, at short notice, short and sweet, shortlist",
  },
  {
    term: "size",
    content: "that's about the size of it, cut sth to size, in size, full size, size of, downsize",
  },
  {
    term: "small",
    content:
      "feel/look small, (it's a) small world, in a/some/no small way, with a small 'c'/etc, small change, small hours, small screen, small talk",
  },
  {
    term: "thin",
    content:
      "have a thin skin, skating on thin ice, out of/from/into thin air, thin on the ground, thin on top",
  },
  {
    term: "weak",
    content:
      "weak at the knees, weak on, on weak ground, weak argument, weak point/spot, weak-willed",
  },
];

const idioms: TermRow[] = [
  {
    term: "a drop in the ocean",
    content: "a very small amount that will not have much effect",
  },
  {
    term: "break even",
    content: "if a person or business breaks even, they neither make a profit nor lose money",
  },
  {
    term: "fall short",
    content: "not reach a particular level or to fail to achieve something you were trying to do",
  },
  {
    term: "fifty-fifty",
    content: "equal, or into two equal parts",
  },
  {
    term: "go halves",
    content: "share the cost of something with someone so that you each pay 50%",
  },
  {
    term: "it's as broad as it's long",
    content:
      "used for saying that you cannot choose between two things or actions because they are equal",
  },
  {
    term: "keep up with the Joneses",
    content: "try to be as rich, successful, etc as your neighbours",
  },
  {
    term: "knee-high to a grasshopper",
    content: "very small, because you were very young",
  },
  {
    term: "line your pocket(s)",
    content: "obtain money, especially by acting dishonestly",
  },
  {
    term: "lock, stock and barrel",
    content: "including every part of a particular thing, situation, place, etc",
  },
  {
    term: "six of one (and) half a dozen of the other",
    content: "used for saying that two things are equally good or bad",
  },
  {
    term: "tidy sum/amount",
    content: "large sum/amount",
  },
];

const wordFormation: TermRow[] = [
  {
    term: "add",
    content: "addition, addendum, addenda, additive, additional(ly)",
  },
  {
    term: "benefit",
    content: "beneficiary, beneficial(ly)",
  },
  {
    term: "brief",
    content: "debrief, (de)briefing, brevity, briefs, briefly",
  },
  {
    term: "broad",
    content: "broaden, breadth, broadly",
  },
  {
    term: "consider",
    content: "consideration, considered, considering, (in)considerable, considerably",
  },
  {
    term: "deep",
    content: "deepen, depth, deeply",
  },
  {
    term: "distant",
    content: "(equi)distance, equidistant, (equi)distantly",
  },
  {
    term: "draw",
    content:
      "withdraw, withdrew, drew, drawn, withdrawal, drawing, overdraft, overdrawn, withdrawn",
  },
  {
    term: "extend",
    content: "extent, extension, (un)extended, extensive(ly)",
  },
  {
    term: "finite",
    content: "infinity, infinitive, infinite(ly), infinitesimal(ly)",
  },
  {
    term: "high",
    content: "heighten, highlight, height, Highness, heightened, highbrow, highly",
  },
  {
    term: "large",
    content: "enlarge, enlargement, largely",
  },
  {
    term: "long",
    content:
      "prolong, lengthen, length, longevity, longhand, longing(ly), long-winded, lengthy, prolonged, lengthways, lengthwise",
  },
  {
    term: "lot",
    content: "allot, allotment",
  },
  {
    term: "magnify",
    content: "magnificence, magnification, magnificent(ly), magnifying",
  },
  {
    term: "major",
    content: "majority, majorette",
  },
  {
    term: "minor",
    content: "minority",
  },
  {
    term: "pay",
    content:
      "overpay, underpay, repay, overpayment, underpayment, (re)payment, payback, payee, payer, payload, payoff, payout, payroll, payslip, overpaid, underpaid, payable",
  },
  {
    term: "portion",
    content: "apportion",
  },
  {
    term: "weigh",
    content:
      "weight, weightlifter, weightlifting, weighting, overweight, underweight, weighted, weightless, weighty",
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

export function Unit14Overview() {
  return (
    <article id="c1-u14-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Quantity">
        <VocabularyTable terms={quantity} />
      </Card>
      <Card title="Topic vocabulary: Money">
        <VocabularyTable terms={money} />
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
