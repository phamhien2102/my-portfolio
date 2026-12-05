import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

function FormTable({ headers, rows }: { headers: string[]; rows: ReactNode[][] }) {
  return (
    <div className="c1-table-scroll">
      <table className="d1-grammar-table">
        <thead>
          <tr>
            {headers.map((header) => (
              <th scope="col" key={header}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th scope="row" key={cellIndex}>
                    {cell}
                  </th>
                ) : (
                  <td key={cellIndex}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function UseTable({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return (
    <table className="d1-grammar-table">
      <thead>
        <tr>
          <th scope="col">Use</th>
          <th scope="col">Example</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([use, example], index) => (
          <tr key={index}>
            <th scope="row">{use}</th>
            <td>
              <em>{example}</em>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Rule({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="c1-rule">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function WatchOut({ children }: { children: ReactNode }) {
  return (
    <aside className="c1-watch">
      <h3>Watch out!</h3>
      {children}
    </aside>
  );
}

export function Unit11Overview() {
  return (
    <article id="b2-u11-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 11 · Grammar · Comparatives and superlatives / so, such, enough, too</h2>
      <p>Comparatives and superlatives / so, such, enough, too</p>

      <Rule title="Comparative and superlative adjectives">
        <FormTable
          headers={["Type", "adjective", "comparative", "superlative"]}
          rows={[
            [
              "regular adjectives with one syllable",
              "black",
              <>
                + <em>-er</em> (blacker)
              </>,
              <>
                + <em>-est</em> (blackest)
              </>,
            ],
            [
              "regular adjectives with one syllable ending in vowel + consonant",
              "thin",
              <>
                double final letter + <em>-er</em> (thinner)
              </>,
              <>
                double final letter + <em>-est</em> (thinnest)
              </>,
            ],
            [
              <>
                regular adjectives with two syllables ending in <em>-y</em>
              </>,
              "funny",
              <>
                replace <em>-y</em> with <em>-ier</em> (funnier)
              </>,
              <>
                replace <em>-y</em> with <em>-iest</em> (funniest)
              </>,
            ],
            [
              "regular adjectives with two or more syllables",
              "intelligent",
              <>more / less + adj (more intelligent)</>,
              <>most / least + adj (most intelligent)</>,
            ],
            [
              "irregular adjectives / quantifiers",
              <>good, bad, far, little, much, many</>,
              <>better, worse, farther/further, less, more, more</>,
              <>best, worst, farthest/furthest, least, most, most</>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Comparative: to compare things or people that are different",
              <>
                The crime rate in this area is <strong>higher than</strong> in other parts of the
                country.
              </>,
            ],
            [
              "Superlative: to compare one member of a group of people or things with the whole group",
              <>
                The robbery was <strong>the biggest</strong> in the bank&apos;s history.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            Regular adjectives with two syllables can often also form the comparative and
            superlative like adjectives with one syllable.
          </p>
          <p>
            <em>clever → cleverer → cleverest</em>
          </p>
          <p>
            Adjectives with one syllable that end in <em>-e</em> add <em>-r</em> and <em>-st</em>.
          </p>
          <p>
            <em>white → whiter → whitest</em>
          </p>
          <p>
            Remember that comparative forms are often followed by <strong>than</strong>.
          </p>
          <p>
            <em>
              Crime is a much <strong>bigger</strong> problem in this country <strong>than</strong>{" "}
              in many other countries.
            </em>
          </p>
          <p>
            Remember that superlative forms are often preceded by <strong>the</strong>.
          </p>
          <p>
            <em>
              Our local police force is <strong>the best</strong> in the country.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Comparative and superlative adverbs">
        <FormTable
          headers={["Type", "adverb", "comparative", "superlative"]}
          rows={[
            [
              "regular adverbs",
              "easily",
              <>more / less + adv (more easily)</>,
              <>most / least + adv (most easily)</>,
            ],
            [
              "irregular adverbs",
              <>badly, early, far, fast, hard, late, often, near, soon, well</>,
              <>
                worse, earlier, farther/further, faster, harder, later, more often, nearer, sooner,
                better
              </>,
              <>
                worst, earliest, farthest/furthest, fastest, hardest, latest, most often, nearest,
                soonest, best
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Comparative: to compare actions that are different",
              <>
                Lock your door <strong>more carefully</strong> next time and maybe you won&apos;t
                get burgled!
              </>,
            ],
            [
              "Superlative: to compare actions of one member of a group of people or things with the whole group",
              <>
                Only the criminal who ran <strong>fastest</strong> managed to escape from the
                police.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="So">
        <div className="c1-table-scroll">
          <table className="d1-grammar-table">
            <thead>
              <tr>
                <th scope="col">Form</th>
                <th scope="col">Use</th>
                <th scope="col">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  so + adjective + <em>that</em>
                </th>
                <td rowSpan={3}>To show the results of a situation or action</td>
                <td>
                  <em>
                    The burglar was <strong>so</strong> clever <strong>that</strong> no one could
                    catch him.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  so + adverb + <em>that</em>
                </th>
                <td>
                  <em>
                    Jane took the money <strong>so</strong> quickly <strong>that</strong> no one saw
                    her.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  so + many/much + noun + <em>that</em>
                </th>
                <td>
                  <em>
                    There was <strong>so much</strong> money <strong>that</strong> the robber
                    couldn&apos;t carry it all.
                  </em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <WatchOut>
          <p>
            The word <em>that</em> is not usually necessary to introduce the second clause.
          </p>
          <p>
            <em>
              The crime rate is <strong>so</strong> high people are very frightened.
            </em>
          </p>
          <p>
            The word <em>so</em> has a number of other uses. Don&apos;t confuse them.
          </p>
          <p>
            <em>
              I saw that burglar leaving the house, <strong>so</strong> I called the police.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Such">
        <div className="c1-table-scroll">
          <table className="d1-grammar-table">
            <thead>
              <tr>
                <th scope="col">Form</th>
                <th scope="col">Use</th>
                <th scope="col">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  such + a/an + adjective + singular noun + <em>that</em>
                </th>
                <td rowSpan={3}>To show the results of a situation or action</td>
                <td>
                  <em>
                    It was <strong>such</strong> a terrible crime <strong>that</strong> the man was
                    sent to prison for life.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  such + adjective + plural noun + <em>that</em>
                </th>
                <td>
                  <em>
                    The security guard had <strong>such</strong> good hearing <strong>that</strong>{" "}
                    he heard the door open immediately.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  such + a lot of + noun + <em>that</em>
                </th>
                <td>
                  <em>
                    There is <strong>such a lot of</strong> crime here <strong>that</strong> the
                    police can&apos;t cope.
                  </em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Rule>

      <Rule title="Enough">
        <div className="c1-table-scroll">
          <table className="d1-grammar-table">
            <thead>
              <tr>
                <th scope="col">Form</th>
                <th scope="col">Use</th>
                <th scope="col">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">enough + noun (+ for and/or + full infinitive)</th>
                <td rowSpan={3}>
                  To show the results of a situation or action where there is/isn&apos;t the right
                  amount/number of something
                </td>
                <td>
                  <em>
                    There aren&apos;t <strong>enough</strong> police officers on the streets to keep
                    us safe.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">adjective + enough (+ for and/or + full infinitive)</th>
                <td>
                  <em>
                    It wasn&apos;t dark <strong>enough</strong> for the burglar to start working.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">adverb + enough (+ for and/or + full infinitive)</th>
                <td>
                  <em>
                    Did the police respond quickly <strong>enough</strong> to help?
                  </em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <WatchOut>
          <p>
            We cannot put <em>enough</em> before an adjective when we mean <em>quite</em> or{" "}
            <em>fairly</em>.
          </p>
          <p>
            <em>
              ✓ It&apos;s <strong>quite / fairly</strong> dangerous around here so don&apos;t go out
              alone. · ✗ It&apos;s <s>enough dangerous</s> around here so don&apos;t go out alone.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Too">
        <div className="c1-table-scroll">
          <table className="d1-grammar-table">
            <thead>
              <tr>
                <th scope="col">Form</th>
                <th scope="col">Use</th>
                <th scope="col">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">too + adjective (+ for and/or + full infinitive)</th>
                <td rowSpan={3}>
                  To describe something that is more than necessary and which has a negative effect
                </td>
                <td>
                  <em>
                    The young man was <strong>too</strong> young to go to prison.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">too + adverb (+ for and/or + full infinitive)</th>
                <td>
                  <em>
                    We arrived <strong>too</strong> late for the start of the trial.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">too + many/much + noun (+ for and/or + full infinitive)</th>
                <td>
                  <em>
                    We send <strong>too many</strong> innocent people to prison.
                  </em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <WatchOut>
          <p>
            We do not use <em>too</em> to describe something we consider to be positive. Use{" "}
            <em>very, really</em> or <em>extremely</em>.
          </p>
          <p>
            <em>
              ✓ You were <strong>very / really / extremely</strong> lucky to escape from prison. · ✗
              You were <s>too lucky</s> to escape from prison.
            </em>
          </p>
        </WatchOut>
      </Rule>
    </article>
  );
}
