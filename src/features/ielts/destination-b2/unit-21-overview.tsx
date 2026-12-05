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

export function Unit21Overview() {
  return (
    <article id="b2-u21-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 21 · Grammar · Reported speech / reported questions / reporting verbs</h2>
      <p>Reported speech / reported questions / reporting verbs</p>

      <Rule title="Reported speech: tense and modal changes">
        <ul>
          <li>
            We use reported speech when we want to say what someone else said.{" "}
            <Ex>eg Jason said he was going to buy a new pair of trainers.</Ex>
          </li>
          <li>
            If the reporting verb is in the past (eg <em>said</em>), we usually have to change the
            tense of what the person actually said.
          </li>
        </ul>
        <FormTable
          headers={["Direct speech", "Reported speech", "Example"]}
          rows={[
            [
              "present simple",
              "past simple",
              <Ex key="ex">
                &apos;I <strong>need</strong> a credit card,&apos; said Tim. → Tim said he{" "}
                <strong>needed</strong> a credit card.
              </Ex>,
            ],
            [
              "present continuous",
              "past continuous",
              <Ex key="ex">
                &apos;I&apos;<strong>m taking</strong> Lizzie shopping,&apos; said Tim. → Tim said
                he <strong>was taking</strong> Lizzie shopping.
              </Ex>,
            ],
            [
              "present perfect simple",
              "past perfect simple",
              <Ex key="ex">
                &apos;I&apos;<strong>ve bought</strong> Tom a present,&apos; said Tim. → Tim said
                he&apos;<strong>d bought</strong> Tom a present.
              </Ex>,
            ],
            [
              "present perfect continuous",
              "past perfect continuous",
              <Ex key="ex">
                &apos;I&apos;<strong>ve been thinking</strong> about buying a car,&apos; said Tim. →
                Tim said he&apos;<strong>d been thinking</strong> about buying a car.
              </Ex>,
            ],
            [
              "past simple",
              "past perfect simple",
              <Ex key="ex">
                &apos;I <strong>spent</strong> six euros,&apos; said Tim. → Tim said he&apos;
                <strong>d spent</strong> six euros.
              </Ex>,
            ],
            [
              "past continuous",
              "past perfect continuous",
              <Ex key="ex">
                &apos;I <strong>was hoping</strong> to find a new top,&apos; said Tim. → Tim said
                he&apos;<strong>d been hoping</strong> to find a new top.
              </Ex>,
            ],
            [
              "past perfect simple",
              "past perfect simple (no tense change)",
              <Ex key="ex">
                &apos;I&apos;<strong>d looked</strong> everywhere for my credit card before I found
                it,&apos; said Tim. → Tim said he&apos;<strong>d looked</strong> everywhere for his
                credit card before he found it.
              </Ex>,
            ],
            [
              "past perfect continuous",
              "past perfect continuous (no tense change)",
              <Ex key="ex">
                &apos;I&apos;<strong>d been looking</strong> for that book for weeks before I found
                it,&apos; said Tim. → Tim said he&apos;<strong>d been looking</strong> for that book
                for weeks before he found it.
              </Ex>,
            ],
            [
              "am/is/are going to",
              "was/were going to",
              <Ex key="ex">
                &apos;I&apos;<strong>m going to</strong> go shopping,&apos; said Tim. → Tim said he{" "}
                <strong>was going to</strong> go shopping.
              </Ex>,
            ],
            [
              "will",
              "would",
              <Ex key="ex">
                &apos;I&apos;<strong>ll need</strong> a credit card,&apos; said Tim. → Tim said he{" "}
                <strong>would need</strong> a credit card.
              </Ex>,
            ],
            [
              "can",
              "could",
              <Ex key="ex">
                &apos;I <strong>can</strong> take Lizzie shopping,&apos; said Tim. → Tim said he{" "}
                <strong>could</strong> take Lizzie shopping.
              </Ex>,
            ],
            [
              "must / have to",
              "had to",
              <Ex key="ex">
                &apos;I <strong>must</strong> go to the supermarket,&apos; said Tim. → Tim said he{" "}
                <strong>had to</strong> go to the supermarket.
              </Ex>,
            ],
            [
              "may",
              "might",
              <Ex key="ex">
                &apos;I <strong>may</strong> go shopping later,&apos; said Tim. → Tim said he{" "}
                <strong>might</strong> go shopping later.
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We do not need to make any changes to the verb tense or modal when we are reporting a
            scientific fact or when something is still true.
          </p>
          <p>
            <Ex>
              ✓ &apos;Most banks <strong>charge</strong> interest,&apos; said Tim. → Tim said most
              banks <strong>charge</strong> interest.
            </Ex>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Reported speech: pronoun and determiner changes">
        <p>
          With reported speech, we also usually have to change some pronouns and determiners. These
          changes include:
        </p>
        <FormTable
          headers={["Direct speech", "Reported speech", "Example"]}
          rows={[
            [
              "my",
              "his / her",
              <Ex key="ex">
                &apos;I&apos;ve lost <strong>my</strong> credit card,&apos; said Tim. → Tim said he
                had lost <strong>his</strong> credit card.
              </Ex>,
            ],
            [
              "this / that + noun",
              "the / that",
              <Ex key="ex">
                &apos;I love <strong>this</strong> sweater,&apos; said Tim. → Tim said he loved{" "}
                <strong>the / that</strong> sweater.
              </Ex>,
            ],
            [
              "this / that + verb",
              "it",
              <Ex key="ex">
                &apos;<strong>This</strong> is a lovely sweater,&apos; said Tim. → Tim said{" "}
                <strong>it</strong> was a lovely sweater.
              </Ex>,
            ],
            [
              "these / those + noun",
              "the / those",
              <Ex key="ex">
                &apos;I love <strong>those</strong> sweaters,&apos; said Tim. → Tim said he loved{" "}
                <strong>the / those</strong> sweaters.
              </Ex>,
            ],
            [
              "these / those + verb",
              "they",
              <Ex key="ex">
                &apos;<strong>These</strong> are lovely sweaters,&apos; said Tim. → Tim said{" "}
                <strong>they</strong> were lovely sweaters.
              </Ex>,
            ],
            [
              "verb + these / those",
              "them",
              <Ex key="ex">
                &apos;I&apos;m going to buy <strong>these</strong>,&apos; said Tim. → Tim said he
                was going to buy <strong>them</strong>.
              </Ex>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Reported speech: time and place changes">
        <p>
          With reported speech, we also usually have to change words and phrases connected to time
          and place. These changes include:
        </p>
        <FormTable
          headers={["Direct speech", "Reported speech", "Example"]}
          rows={[
            [
              "here",
              "there",
              <Ex key="ex">
                &apos;I usually shop <strong>here</strong>,&apos; said Tim. → Tim said he usually
                shopped <strong>there</strong>.
              </Ex>,
            ],
            [
              "now / at the moment",
              "then / at that moment",
              <Ex key="ex">
                &apos;I&apos;m shopping <strong>at the moment</strong>,&apos; said Tim. → Tim said
                he was shopping <strong>then / at that moment</strong>.
              </Ex>,
            ],
            [
              "tomorrow",
              "the next/following day",
              <Ex key="ex">
                &apos;I&apos;m going shopping <strong>tomorrow</strong>,&apos; said Tim. → Tim said
                he was going shopping <strong>the next/following day</strong>.
              </Ex>,
            ],
            [
              "tonight",
              "that night",
              <Ex key="ex">
                &apos;I&apos;m going shopping <strong>tonight</strong>,&apos; said Tim. → Tim said
                he was going shopping <strong>that night</strong>.
              </Ex>,
            ],
            [
              "next week/month/year",
              "the following week/month/year",
              <Ex key="ex">
                &apos;I&apos;m going shopping <strong>next week</strong>,&apos; said Tim. → Tim said
                he was going shopping <strong>the following week</strong>.
              </Ex>,
            ],
            [
              "yesterday",
              "the day before / the previous day",
              <Ex key="ex">
                &apos;I went shopping <strong>yesterday</strong>,&apos; said Tim. → Tim said
                he&apos;d been shopping <strong>the day before / the previous day</strong>.
              </Ex>,
            ],
            [
              "last week/month/year",
              "the week/month/year before / the previous week/month/year",
              <Ex key="ex">
                &apos;I went shopping <strong>last week</strong>,&apos; said Tim. → Tim said
                he&apos;d been shopping <strong>the week before / the previous week</strong>.
              </Ex>,
            ],
            [
              "ago",
              "before / previously",
              <Ex key="ex">
                &apos;I went shopping two days <strong>ago</strong>,&apos; said Tim. → Tim said
                he&apos;d been shopping two days <strong>before / previously</strong>.
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We do not need to make any changes to time words/phrases when the information is still
            true at the moment of speaking/writing.
          </p>
          <p>
            <Ex>
              ✓ &apos;I&apos;m going shopping <strong>tomorrow</strong>,&apos; said Tim to Ben. →
              Ben immediately called Lizzie and said, &apos;Tim said he&apos;s going shopping{" "}
              <strong>tomorrow</strong>.&apos;
            </Ex>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Reported questions">
        <ul>
          <li>
            We use reported questions when we want to say what someone else asked.{" "}
            <Ex>eg Tim asked Tom if he wanted to go shopping with him.</Ex>
          </li>
          <li>
            We use the same rules regarding tense, pronoun and time and place word/phrase changes
            with reported questions as we do with reported speech.
          </li>
        </ul>
        <FormTable
          headers={["Direct speech", "Reported speech", "Example"]}
          rows={[
            [
              <>
                <em>have</em>, <em>do</em>, <em>be</em> or modal (ie yes/no questions)
              </>,
              <>
                use <em>if</em> or <em>whether</em>
              </>,
              <Ex key="ex">
                &apos;Can you get me an ice cream, Tom?&apos; asked Tim. → Tim asked Tom{" "}
                <strong>if / whether he could get him</strong> an ice cream.
              </Ex>,
            ],
            [
              <>
                <em>what</em>, <em>who</em>, <em>which</em>, <em>when</em>, <em>where</em>,{" "}
                <em>why</em> and <em>how</em>
              </>,
              <>
                <em>what</em>, <em>who</em>, <em>which</em>, <em>when</em>, <em>where</em>,{" "}
                <em>why</em> and <em>how</em>
              </>,
              <Ex key="ex">
                &apos;Why did you buy these shoes?&apos; asked Tim. → Tim asked me{" "}
                <strong>why I had bought those</strong> shoes.
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            In direct questions we use the question form and question marks (<Ex>Can you …?</Ex>).
          </p>
          <p>
            In reported questions we don&apos;t use the question form or question marks (
            <Ex>asked if he could …</Ex>).
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Reporting verbs">
        <p>
          Different reporting verbs take different grammatical patterns. Some verbs can take more
          than one pattern.
        </p>
        <ul>
          <li>
            <Ex>
              ✓ <strong>deny</strong> (verb + noun) Katie <strong>denied the accusation</strong>.
            </Ex>
          </li>
          <li>
            <Ex>
              ✓ <strong>deny</strong> (verb + <em>that</em> clause) Katie{" "}
              <strong>denied (that) she was</strong> a shoplifter.
            </Ex>
          </li>
          <li>
            <Ex>
              ✓ <strong>deny</strong> (verb + <em>-ing</em>) Katie <strong>denied stealing</strong>{" "}
              the chocolate biscuits.
            </Ex>
          </li>
        </ul>
      </Rule>
    </article>
  );
}
