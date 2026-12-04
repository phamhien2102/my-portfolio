import { ReferenceLinks } from "./reference-links";
import "./course.css";

const materials = `block (v, n) • brittle (adj) • chip (v, n) • compact (v, adj) • concentrate (v) • crack (v, n) • crumb (n) • crush (v, n) • dense (adj) • dilute (v, adj) • dissolve (v) • fabric (n) • firm (adj) • flake (v, n) • fragile (adj) • friction (n) • grain (n) • gravity (n) • grind (v) • hollow (adj) • liquid (n, adj) • lump (v, n) • mineral (n) • mould (v, n) • opaque (adj) • pat (v, n) • pile (v, n) • polish (v, n) • scratch (v, n) • scrub (v, n) • smash (v) • solid (n, adj) • speck (n) • squash (v, n) • squeeze (v, n) • stack (v, n) • stiff (adj) • stroke (v, n) • stuff (v, n) • substance (n) • synthetic (adj) • tear (v, n) • texture (n) • transparent (adj)`;

const builtEnvironment = `built-up (adj) • bypass (v, n) • construct (v) • demolish (v) • district (n) • dwell (v) • estate (n) • evict (v) • high-rise (adj) • housing (n) • infrastructure (n) • inner city (n phr) • occupy (v) • populated (adj) • skyline (n) • skyscraper (n) • structure (n) • suburban (adj) • surroundings (n pl) • urban (adj)`;

type TermRow = { term: string; content: string };

const phrasal: TermRow[] = [
  {
    term: "board up",
    content: "cover a window or door with wooden boards",
  },
  {
    term: "close up",
    content: "lock the doors of a building or business",
  },
  {
    term: "come out",
    content:
      "be removed from something such as clothing or cloth by washing or rubbing; have a particular result or end in a particular way",
  },
  {
    term: "cut out",
    content:
      "remove something from a larger piece by cutting; stop eating something or doing something, especially because it is bad for your health",
  },
  {
    term: "fix up",
    content: "clean, repair or decorate something",
  },
  {
    term: "knock/pull/tear down",
    content: "destroy a building or wall",
  },
  {
    term: "pile up",
    content: "if something piles up or someone piles it up, the amount of it increases a lot",
  },
  {
    term: "prop up",
    content:
      "stop something from falling by putting something under it or against it; help a government, system, organisation, etc continue to exist, especially by providing financial or military support",
  },
  {
    term: "put in",
    content:
      "fix something such as equipment in the place where it will be used and make it ready to use; make an official request, claim, offer, etc",
  },
  {
    term: "put together",
    content:
      "make something by joining all its parts; produce or organize something using many different things; choose people or things to form a team or group",
  },
  {
    term: "put up",
    content: "build something such as a wall, fence or house; let someone stay in your house",
  },
  {
    term: "set up",
    content:
      "build a structure or put it in a particular place; make a piece of equipment ready for use",
  },
  {
    term: "spread out",
    content:
      "if people in a group spread out, they move away from one another so that they cover a large area",
  },
  {
    term: "take down",
    content: "separate a large structure into pieces; write down information or a statement",
  },
  {
    term: "water down",
    content:
      "add water to a drink or liquid in order to make it less strong, dilute; make something such as a statement or newspaper article less offensive, powerful or detailed",
  },
  {
    term: "wear down",
    content:
      "make something gradually disappear or become thinner by using or rubbing it; make someone gradually lose their energy or confidence",
  },
];

const collocations: TermRow[] = [
  {
    term: "bend",
    content: "bend sth into (shape/a circle/etc), (go) round the bend, sharp/tight bend",
  },
  {
    term: "block",
    content:
      "block sb's way, block of flats, apartment block, high-rise block, mental/writer's block",
  },
  {
    term: "brick",
    content: "bricks and mortar, brick wall, bricklayer",
  },
  {
    term: "erect",
    content: "erect (a statue/monument/etc) to sb, stand erect, erect posture",
  },
  {
    term: "floor",
    content: "take/have the floor, ground/first/etc floor, floor show, floor plan, floorboard",
  },
  {
    term: "fold",
    content: "fold sth in half/two, fold sth neatly/carefully, fold flat, fold your arms",
  },
  {
    term: "foundation",
    content:
      "lay the foundations of, have no foundation, without foundation, foundation course, foundation stone",
  },
  {
    term: "house",
    content:
      "move house, on the house, housework, housekeeping, housekeeper, housewife, houseproud",
  },
  {
    term: "mark",
    content:
      "mark sth with/on, leave a mark on, burn/scratch/etc mark, the halfway mark, be quick/slow off the mark, hit/miss the mark",
  },
  {
    term: "material",
    content: "material goods/possessions, material rewards, material resources, raw material(s)",
  },
  {
    term: "matter",
    content:
      "a matter of, in a matter of (days, etc), no matter how, no matter what, to make matters worse, as a matter of fact/course/urgency, a matter of opinion, subject matter",
  },
  {
    term: "metal",
    content: "precious metal, metal detector",
  },
  {
    term: "shape",
    content:
      "shape sth into, take the shape of, take shape, in / out of shape, all shapes and sizes",
  },
  {
    term: "sharp",
    content:
      "keep a sharp eye on, sharp rise/increase/drop/fall, sharp criticism, have a sharp tongue",
  },
  {
    term: "smooth",
    content: "smooth the way for, smooth-talking, smooth sailing, smooth operator",
  },
  {
    term: "surface",
    content: "on the surface, beneath/under the surface, surface area, kitchen surface",
  },
  {
    term: "table",
    content:
      "set/clear/lay the table, table a proposal/etc, on the table, table manners, timetable",
  },
  {
    term: "tough",
    content: "get tough with, tough on, tough luck, tough love, tough guy",
  },
  {
    term: "town",
    content: "town planning, the town of, the outskirts/edge of town, town centre",
  },
  {
    term: "window",
    content: "window-shopping, window dressing, out (of) the window, a window on/onto/into",
  },
];

const idioms: TermRow[] = [
  {
    term: "a home from home",
    content: "a place where you feel as relaxed as you do in your own home",
  },
  {
    term: "blot on the landscape",
    content: "something that makes a place look less attractive, for example an ugly building",
  },
  {
    term: "commuter belt",
    content: "area surrounding a large city where many people who work in that city live",
  },
  {
    term: "concrete jungle",
    content: "unpleasant part of a city where there are a lot of ugly buildings close together",
  },
  {
    term: "home sweet home",
    content: "used for saying that you are happy to be back in your own home",
  },
  {
    term: "in the sticks",
    content: "in an area far from the town or city",
  },
  {
    term: "make yourself at home",
    content: "feel relaxed and behave in the same way as you do in your own home",
  },
  {
    term: "on the street",
    content: "with no place to live",
  },
  {
    term: "on the town",
    content: "spending the evening enjoying yourself in bars, clubs, theatres, etc",
  },
  {
    term: "satellite town",
    content: "town or city that is close to and depends on a larger city",
  },
];

const wordFormation: TermRow[] = [
  {
    term: "analyse",
    content: "analysis, analyst, analytic(al), analytically",
  },
  {
    term: "architect",
    content: "architecture, architectural(ly)",
  },
  {
    term: "dense",
    content: "density, densely",
  },
  {
    term: "house",
    content: "housing, household(er), houseful",
  },
  {
    term: "inhabit",
    content: "inhabitant, habitat, habitation, habitable, (un)inhabitable, (un)inhabited",
  },
  {
    term: "manufacture",
    content: "manufacturer, manufacturing",
  },
  {
    term: "material",
    content: "materialise, materialism, materialistic, immaterial, materially",
  },
  {
    term: "metal",
    content: "metallic, metallurgy",
  },
  {
    term: "object",
    content: "objective, objection, objectivity, objector, (un)objectionable, objectively",
  },
  {
    term: "repair",
    content: "repairman/men, repairer, reparation, repairable, irreparable, irreparably",
  },
  {
    term: "reside",
    content: "residence, residency, resident, residing, residential(ly)",
  },
  {
    term: "rigid",
    content: "rigidity, rigidly",
  },
  {
    term: "round",
    content: "surround, surroundings, roundness, roundabout, surrounding, roundly",
  },
  {
    term: "shelf",
    content: "shelve, shelves, shelving",
  },
  {
    term: "slip",
    content: "slippage, slippery",
  },
  {
    term: "soft",
    content: "soften, softener, softly",
  },
  {
    term: "solid",
    content: "solidify, solidity",
  },
  {
    term: "space",
    content: "spacing, spaciousness, spacious(ly)",
  },
  {
    term: "structure",
    content: "infrastructure, structural(ly), (un)structured",
  },
  {
    term: "substance",
    content: "substantiate, substantiation, unsubstantiated, (in)substantial(ly)",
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

export function Unit16Overview() {
  return (
    <article id="c1-u16-overview" className="c1-overview">
      <ReferenceLinks />
      <Card title="Topic vocabulary: Materials">
        <VocabularyTable terms={materials} />
      </Card>
      <Card title="Topic vocabulary: The built environment">
        <VocabularyTable terms={builtEnvironment} />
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
