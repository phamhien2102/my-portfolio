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

function Ex({ children }: { children: ReactNode }) {
  return <em>{children}</em>;
}

export function Unit25Overview() {
  return (
    <article id="b2-u25-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 25 · Grammar · Unreal past, wishes / contrast</h2>
      <p>Unreal past, wishes / contrast</p>

      <Rule title="Unreal past">
        <p>
          Past tenses do not always refer to past time. In some sentences and with some verbs or
          phrases we use a past tense to refer to the present or the future or to a general
          situation. These include sentences that contain:
        </p>
        <FormTable
          headers={["Structure", "Example"]}
          rows={[
            [
              "a second conditional",
              <Ex key="ex">
                I&apos;d buy that top if I <strong>had</strong> more cash on me.
              </Ex>,
            ],
            [
              "suppose / what if / imagine",
              <Ex key="ex">
                I know it&apos;s probably not going to happen but{" "}
                <strong>suppose / imagine I became</strong> a famous super model!
                <br />I know it&apos;s probably not going to happen but{" "}
                <strong>what if I became</strong> a famous super model?
              </Ex>,
            ],
            [
              <>
                <em>would rather</em> + <em>you/he/she/we/they</em>
              </>,
              <Ex key="ex">
                I&apos;d rather <strong>you didn&apos;t come</strong> with me to the fashion show
                tomorrow.
              </Ex>,
            ],
            [
              <>
                <em>it&apos;s (high/about) time</em>
              </>,
              <Ex key="ex">
                <strong>It&apos;s (high/about) time</strong> that hats <strong>came</strong> back in
                fashion.
              </Ex>,
            ],
            [
              "polite questions",
              <Ex key="ex">
                <strong>Did</strong> you <strong>want</strong> me to send you our new catalogue when
                it comes out?
              </Ex>,
            ],
            [
              "wish / if only",
              <Ex key="ex">
                <strong>If only / I wish I had</strong> something to wear tonight.
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            <em>Suppose</em>, <em>what if</em> and <em>imagine</em> can also be followed by a
            present tense. A present tense indicates that the situation is more likely to actually
            happen. A past tense indicates that the situation is less likely to actually happen.
          </p>
          <p>
            <Ex>
              ✓ What if you <strong>are</strong> accepted into art college? (more likely to happen)
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ What if you <strong>were</strong> accepted into art college? (less likely to happen)
            </Ex>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Wishes">
        <FormTable
          headers={["Use", "Structure", "Example"]}
          rows={[
            [
              "Expressing wishes about the present, future or generally",
              <>
                <em>wish / if only</em> + past simple/continuous
              </>,
              <Ex key="ex">
                I <strong>wish I was studying</strong> history of fashion instead of biology!
              </Ex>,
            ],
            [
              "Expressing wishes about the past",
              <>
                <em>wish / if only</em> + past perfect simple/continuous
              </>,
              <Ex key="ex">
                <strong>If only I&apos;d known</strong> Burton&apos;s was having a sale last week.
              </Ex>,
            ],
            [
              "Criticising other people or complaining about a situation now, in the future or generally",
              <>
                <em>wish / if only</em> + <em>would</em>
              </>,
              <Ex key="ex">
                <strong>If only Henry would</strong> get a haircut!
              </Ex>,
            ],
            [
              "Expressing hypothetical ability or permission now, in the future or generally",
              <>
                <em>wish / if only</em> + <em>could</em>
              </>,
              <Ex key="ex">
                I <strong>wish I could</strong> fit into these jeans.
              </Ex>,
            ],
            [
              "Expressing desires in a formal way",
              <>
                <em>wish</em> + full infinitive
              </>,
              <Ex key="ex">
                I <strong>wish to try on</strong> this ball gown.
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We do not usually say <em>If only / I wish I would …</em> to refer to ourselves.
          </p>
          <p>
            <Ex>
              ✓ If only / I wish I <strong>had</strong> enough money to buy these shoes.
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ If only / I wish I <strong>could afford</strong> these shoes.
            </Ex>
          </p>
          <p>
            <Ex>
              ✗ If only / I wish I <s>would have</s> enough money to buy these shoes.
            </Ex>
          </p>
          <p>
            To express desires about the future, we often use <em>hope</em>.
          </p>
          <p>
            <Ex>
              ✓ I <strong>hope I will</strong> have enough money to buy these shoes next week.
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ I <strong>hope to have</strong> enough money to buy these shoes next week.
            </Ex>
          </p>
          <p>
            <Ex>
              ✗ I <s>wish I will</s> have enough money to buy these shoes next week.
            </Ex>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="although / though / even though">
        <p>
          <em>Although</em>, <em>though</em> and <em>even though</em> are used to express contrast.{" "}
          <em>Even though</em> is more emphatic than <em>although</em> and <em>though</em>.{" "}
          <em>Though</em> is more informal than <em>although</em> and <em>even though</em>.
        </p>
        <FormTable
          headers={["Structure", "Example"]}
          rows={[
            [
              <>
                <em>Although / Though / Even though</em> + subject + verb, subject + verb
              </>,
              <Ex key="ex">
                <strong>Although / Though / Even though</strong> I wore a hat, I got sunburn.
              </Ex>,
            ],
            [
              <>
                subject + verb, <em>although / though / even though</em> + subject + verb
              </>,
              <Ex key="ex">
                I got sunburn, <strong>although / though / even though</strong> I wore a hat.
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            <em>Though</em> can also come at the end of a sentence.
          </p>
          <p>
            <Ex>
              I wore a hat. I got sunburn, <strong>though</strong>.
            </Ex>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="in spite of / despite">
        <p>
          <em>In spite of</em> and <em>despite</em> are used to express contrast. They mean the same
          thing and take the same grammatical structures.
        </p>
        <FormTable
          headers={["Structure", "Example"]}
          rows={[
            [
              <>
                <em>in spite of / despite</em> + <em>-ing</em> form, subject + verb
              </>,
              <Ex key="ex">
                <strong>In spite of / Despite wearing</strong> a hat, I got sunburn.
              </Ex>,
            ],
            [
              <>
                <em>in spite of / despite</em> + <em>the fact (that)</em> + subject + verb, subject
                + verb
              </>,
              <Ex key="ex">
                <strong>In spite of / Despite the fact (that)</strong> I wore a hat, I got sunburn.
              </Ex>,
            ],
            [
              <>
                <em>in spite of / despite</em> + noun, subject + verb
              </>,
              <Ex key="ex">
                <strong>In spite of / Despite my hat</strong>, I got sunburn.
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We can also put <em>in spite of / despite</em> in the middle of the sentence.
          </p>
          <p>
            <Ex>
              ✓ I got sunburn <strong>in spite of / despite</strong> wearing a hat.
            </Ex>
          </p>
          <p>
            We can also use the perfect <em>-ing</em> form to show that the action happened before
            the result.
          </p>
          <p>
            <Ex>
              ✓ I got sunburn <strong>in spite of / despite having worn</strong> a hat.
            </Ex>
          </p>
          <p>
            With <em>in spite of / despite</em> + <em>-ing</em> form, the subject of the main verb
            must also carry out the action of the <em>-ing</em> verb.
          </p>
          <p>
            <Ex>
              ✗ My sunburn was terrible <strong>in spite of / despite</strong> wearing a hat.
            </Ex>{" "}
            (This implies &apos;My sunburn wore a hat!&apos;)
          </p>
        </WatchOut>
      </Rule>

      <Rule title="however / nevertheless">
        <p>
          <em>However</em> and <em>nevertheless</em> are used to express contrast. <em>However</em>{" "}
          is formal; <em>nevertheless</em> is even more formal. They often come at the start of a
          new sentence, but can also come at the end or in the middle.
        </p>
        <ul>
          <li>
            <Ex>
              The fashion show was expensive to put on. <strong>However / Nevertheless</strong>, it
              did make a profit.
            </Ex>
          </li>
          <li>
            <Ex>
              The fashion show was expensive to put on. It did make a profit,{" "}
              <strong>however / nevertheless</strong>.
            </Ex>
          </li>
          <li>
            <Ex>
              The fashion show was expensive to put on. It did,{" "}
              <strong>however / nevertheless</strong>, make a profit.
            </Ex>
          </li>
        </ul>
      </Rule>

      <Rule title="while / whereas">
        <p>
          <em>While</em> and <em>whereas</em> are used to contrast two different facts or ideas.
        </p>
        <FormTable
          headers={["Structure", "Example"]}
          rows={[
            [
              <>
                <em>while / whereas</em> + subject + verb, subject + verb
              </>,
              <Ex key="ex">
                <strong>While / Whereas</strong> jeans are worn by both men and women, blouses are
                worn only by women.
              </Ex>,
            ],
            [
              <>
                subject + verb, <em>while / whereas</em> + subject + verb
              </>,
              <Ex key="ex">
                Blouses are worn only by women, <strong>while / whereas</strong> jeans are worn by
                both men and women.
              </Ex>,
            ],
          ]}
        />
      </Rule>
    </article>
  );
}
