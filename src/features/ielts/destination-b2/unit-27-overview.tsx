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

export function Unit27Overview() {
  return (
    <article id="b2-u27-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 27 · Grammar · Inversions / possessives</h2>
      <p>Inversions / possessives</p>

      <Rule title="Inversions with negative adverbial words and phrases">
        <p>
          When we put some negative adverbial words and phrases at the beginning of a sentence for
          emphasis, the subject and the verb &apos;invert&apos;. This means we use the question form
          of the verb, even though the sentence is not a question. Inversions are quite formal and
          are not usually used in conversation.
        </p>
        <p>
          <strong>Form</strong>
        </p>
        <p>
          negative adverbial word/phrase + question form
          <br />
          <Ex>
            <strong>No sooner had I accepted</strong> the job <strong>than</strong> they told me I
            had to work weekends.
          </Ex>
        </p>
        <FormTable
          headers={["Negative adverbial", "Example"]}
          rows={[
            [
              "Never",
              <Ex key="ex">
                <strong>Never have I worked</strong> so hard in all my life.
              </Ex>,
            ],
            [
              "Rarely",
              <Ex key="ex">
                <strong>Rarely have I worked</strong> so hard in all my life.
              </Ex>,
            ],
            [
              "Seldom",
              <Ex key="ex">
                <strong>Seldom have I worked</strong> so hard in all my life.
              </Ex>,
            ],
            [
              <>
                No sooner (<em>… than</em>)
              </>,
              <Ex key="ex">
                <strong>No sooner had Matt started</strong> work <strong>than</strong> he resigned.
              </Ex>,
            ],
            [
              <>
                Hardly (<em>… when</em>)
              </>,
              <Ex key="ex">
                <strong>Hardly had Matt started</strong> work <strong>when</strong> he resigned.
              </Ex>,
            ],
            [
              <>
                Not only (<em>… but also/too</em>)
              </>,
              <Ex key="ex">
                <strong>Not only were you</strong> late for work, <strong>but</strong> you had{" "}
                <strong>also</strong> forgotten the report.
              </Ex>,
            ],
            [
              "Under no circumstances",
              <Ex key="ex">
                <strong>Under no circumstances are employees allowed</strong> to leave the building
                without permission.
              </Ex>,
            ],
            [
              "At no time/point",
              <Ex key="ex">
                <strong>At no time/point was I told</strong> what the job involved.
              </Ex>,
            ],
            [
              "Little",
              <Ex key="ex">
                <strong>Little did I realise</strong> that I would become managing director just two
                years later.
              </Ex>,
            ],
            [
              "Not until",
              <Ex key="ex">
                <strong>Not until the next day did I hear</strong> that I had got the job.
              </Ex>,
            ],
            [
              "Only",
              <Ex key="ex">
                <strong>Only at the end of the interview did I think</strong> I had a chance of
                getting the job.
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            <em>Little</em> is used with verbs of thought (<em>realise, know, suspect,</em> etc) and
            means &apos;I did not realise/etc at all …&apos;
          </p>
          <p>
            <Ex>
              ✓ <strong>Little did I know</strong> how things were going to turn out. (= I did not
              know at all how things were going to turn out.)
            </Ex>
          </p>
          <p>
            With <em>not until</em> and <em>only</em>, you have to be careful about which verb to
            invert.
          </p>
          <p>
            <Ex>
              ✓ Not until I had finished my homework <strong>was I allowed</strong> to go out.
            </Ex>
          </p>
          <p>
            <Ex>
              ✗ <s>Not until had I finished my homework I was allowed to go out.</s>
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ Only when I had finished my homework <strong>was I allowed</strong> to go out.
            </Ex>
          </p>
          <p>
            <Ex>
              ✗ <s>Only when had I finished my homework I was allowed to go out.</s>
            </Ex>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Other inversions">
        <FormTable
          headers={["Use", "Example"]}
          rows={[
            [
              <>
                In short answers and other similar structures using <em>so</em>, <em>neither</em>{" "}
                and <em>nor</em>
              </>,
              <Ex key="ex">
                &apos;I&apos;m a plumber.&apos;
                <br />
                &apos;Really? <strong>So am I!</strong>&apos;
                <br />
                My sister doesn&apos;t like getting ready for work, and{" "}
                <strong>neither do I / nor do I.</strong>
              </Ex>,
            ],
            [
              <>
                After <em>as</em>, <em>so</em> and <em>such</em>
              </>,
              <Ex key="ex">
                The manager was nervous about the director&apos;s visit,{" "}
                <strong>as were the rest of the staff.</strong>
                <br />
                <strong>So late was it</strong> that there was no one in the office.
                <br />
                <strong>Such a hot day was it</strong> that no one wanted to work.
              </Ex>,
            ],
            [
              "In conditional sentences",
              <Ex key="ex">
                <strong>Were our staff better trained</strong>, we might make a larger profit. (= If
                our staff were better trained …)
                <br />
                <strong>Had I known</strong> about the vacancy, I would have applied. (= If I had
                known …)
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            Remember that &apos;So am/do/have I&apos; is used to agree with a positive statement and
            &apos;Neither/Nor am/do/have I&apos; is used to agree with a negative statement.
          </p>
          <p>
            <Ex>
              ✓ &apos;I really like my job.&apos; &apos;<strong>So do I.</strong>&apos;
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ &apos;I really don&apos;t like my job.&apos; &apos;
              <strong>Neither do I / Nor do I.</strong>&apos;
            </Ex>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Possessive 's and s'">
        <p>We can show possession by using &apos;s and s&apos;.</p>
        <FormTable
          headers={["Use", "Example"]}
          rows={[
            [
              <>
                We use <em>&apos;s</em> with singular nouns, including names, and with irregular
                plurals which do not end in <em>-s</em>.
              </>,
              <Ex key="ex">
                That&apos;s the <strong>manager&apos;s</strong> car, over there.
                <br />
                We are still waiting for <strong>Sarah&apos;s</strong> decision about who to take
                on.
                <br />I think that <strong>women&apos;s</strong> rights should be protected by law.
              </Ex>,
            ],
            [
              <>
                We just add an apostrophe to regular plural nouns ending in <em>-s</em>.
              </>,
              <Ex key="ex">
                The <strong>workers&apos;</strong> pay was increased by ten percent.
              </Ex>,
            ],
            [
              <>
                We use <em>&apos;s</em> or <em>s&apos;</em> in some time expressions.
              </>,
              <Ex key="ex">
                After an <strong>hour&apos;s</strong> wait, I finally got to see the manager.
                <br />
                I&apos;ll be at the factory in about ten <strong>minutes&apos;</strong> time.
              </Ex>,
            ],
            [
              <>
                We usually use <em>&apos;s</em> or <em>s&apos;</em> with people (or groups composed
                of people) and animals. For other things, we normally use <em>of the/my/etc</em>.
              </>,
              <Ex key="ex">
                Is this <strong>John&apos;s</strong> briefcase?
                <br />
                We held a meeting to discuss the <strong>company&apos;s</strong> finances.
                <br />
                The vet had a close look at the <strong>cat&apos;s</strong> paw.
                <br />
                The technician had a close look at the back <strong>of my computer</strong>. (not
                …at my computer&apos;s back)
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            With singular names ending in <em>-s</em>, some people use <em>&apos;s</em> and some
            people just add an apostrophe. They are both correct, although using <em>&apos;s</em> is
            more common.
          </p>
          <p>
            <Ex>
              ✓ The report is on <strong>Charles&apos;s</strong> computer in the office.
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ The report is on <strong>Charles&apos;</strong> computer in the office.
            </Ex>
          </p>
          <p>
            With plural names ending in <em>-s</em>, we just add an apostrophe, as with other
            plurals.
          </p>
          <p>
            <Ex>
              ✓ The <strong>Smiths&apos;</strong> business eventually closed down.
            </Ex>
          </p>
          <p>
            With phrases, the possessive <em>&apos;s</em> and <em>s&apos;</em> must go at the end of
            the whole phrase.
          </p>
          <p>
            <Ex>
              ✓ Tom, Dick and <strong>Harry&apos;s</strong> office is around here somewhere.
            </Ex>
          </p>
          <p>
            <Ex>
              ✗ <s>Tom&apos;s, Dick&apos;s and Harry&apos;s office is around here somewhere.</s>
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ The President of <strong>France&apos;s</strong> visit to England will be good for
              business.
            </Ex>
          </p>
          <p>
            <Ex>
              ✗ <s>The President&apos;s of France visit to England will be good for business.</s>
            </Ex>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Possessive determiners and pronouns">
        <FormTable
          headers={["Structure", "Example"]}
          rows={[
            [
              <>
                Possessive determiners (<em>my, your, his, her, its, our, their</em>) come before a
                noun and show possession.
              </>,
              <Ex key="ex">
                I&apos;m really excited about <strong>my</strong> new job.
                <br />
                Are you looking forward to meeting <strong>your</strong> new boss?
              </Ex>,
            ],
            [
              <>
                Possessive pronouns (<em>mine, yours, his, hers, ours, yours, theirs</em>) are used
                instead of a noun.
              </>,
              <Ex key="ex">
                My new job is great. How about <strong>yours</strong>? (= …your job)
                <br />
                Our business is doing quite well, but I hear Simon and Julie are having problems
                with <strong>theirs</strong>. (= …their business)
              </Ex>,
            ],
            [
              <>
                Possessive pronouns can also be used after <em>of</em> to show possession.
              </>,
              <Ex key="ex">
                She&apos;s a colleague of <strong>mine</strong>. (= …one of my colleagues)
                <br />
                Are they customers of <strong>yours</strong>?
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            A common mistake to be avoided is using a possessive pronoun instead of a possessive
            determiner or using a determiner instead of a pronoun.
          </p>
          <p>
            <Ex>
              ✓ I don&apos;t really get on so well with <strong>my</strong> boss.
            </Ex>
          </p>
          <p>
            <Ex>
              ✗ I don&apos;t really get on so well with <s>mine boss</s>.
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ I know your job is dangerous, but did Frank and Jenny tell you about{" "}
              <strong>theirs</strong>?
            </Ex>
          </p>
          <p>
            <Ex>
              ✗ I know your job is dangerous, but did Frank and Jenny tell you about <s>their</s>?
            </Ex>
          </p>
          <p>Remember that there are no apostrophes in possessive pronouns.</p>
          <p>
            <Ex>
              ✗ I know your job is dangerous, but did Frank and Jenny tell you about{" "}
              <s>their&apos;s</s>?
            </Ex>
          </p>
          <p>
            Don&apos;t get confused between <em>its</em> (possessive determiner, without an
            apostrophe) and <em>it&apos;s</em> (contraction for <em>it is</em> or <em>it has</em>,
            with an apostrophe).
          </p>
          <p>
            <Ex>
              ✓ Our company is hoping to increase <strong>its</strong> share of the market.
            </Ex>
          </p>
          <p>
            <Ex>
              ✗ Our company is hoping to increase <s>it&apos;s</s> share of the market.
            </Ex>
          </p>
        </WatchOut>
      </Rule>
    </article>
  );
}
