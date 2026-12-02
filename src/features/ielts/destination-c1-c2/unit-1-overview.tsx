import type { ReactNode } from "react";

function GrammarTable({ title, rows }: { title: string; rows: [string, ReactNode][] }) {
  return (
    <section className="c1-rule">
      <h3>{title}</h3>
      <table className="d1-grammar-table">
        <tbody>
          {rows.map(([use, example]) => (
            <tr key={use}>
              <th scope="row">{use}</th>
              <td>
                <em>{example}</em>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
function Phrases({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="c1-phrases">
      <strong>Words and phrases often used with the {title}</strong>
      <p>
        <em>{children}</em>
      </p>
    </div>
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
export function Unit1Overview() {
  return (
    <article id="c1-u1-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 1 · Grammar · Present time</h2>
      <GrammarTable
        title="Present simple"
        rows={[
          [
            "General truths",
            <>
              The left-hand side of the brain <strong>controls</strong> the right-hand side of the
              body.
            </>,
          ],
          [
            "Current habits",
            <>
              I <strong>don’t always go</strong> to lectures that are early in the morning!
            </>,
          ],
          [
            "Permanent situations and states",
            <>
              Angie <strong>teaches</strong> French at a local adult education centre.
            </>,
          ],
          [
            "Telling jokes and other informal stories",
            <>
              So, a man <strong>goes</strong> to see his psychiatrist ...
            </>,
          ],
          [
            "Live sports commentary",
            <>
              Adams <strong>passes</strong> to Kareshi. It’s a goal!
            </>,
          ],
          [
            "Newspaper headlines",
            <>
              HAWKING <strong>WINS</strong> NOBEL PRIZE
            </>,
          ],
          [
            "Reviews and summaries",
            <>
              The film <strong>ends</strong> with us not knowing whether they have been successful
              or not.
            </>,
          ],
          [
            "Instructions and directions",
            <>
              You <strong>turn</strong> left at the end of the road and the school is up ahead.
            </>,
          ],
          [
            "Proverbs and sayings",
            <>
              Too many cooks <strong>spoil</strong> the broth.
            </>,
          ],
          [
            "The future (for fixed events)",
            <>
              Term <strong>ends</strong> on 21st December.
            </>,
          ],
          [
            "The future (in time clauses)",
            <>
              I’ll be so relieved when I <strong>finish</strong> this crossword.
            </>,
          ],
        ]}
      />
      <GrammarTable
        title="Emphatic present simple"
        rows={[
          [
            "To emphasise contrast",
            <>
              Adam doesn’t know much about psychiatry but he <strong>does know</strong> quite a lot
              about psychology.
            </>,
          ],
          [
            "To emphasise strong feeling",
            <>
              I <strong>do like</strong> playing word games!
            </>,
          ],
        ]}
      />
      <Phrases title="present simple">
        always / usually / generally / often / sometimes / rarely / seldom / never / whenever /
        nowadays / these days / from time to time / every now and then / most/much of the time /
        It’s/That’s the last time
      </Phrases>
      <GrammarTable
        title="Present continuous"
        rows={[
          [
            "Actions happening now",
            <>
              The boys <strong>are doing</strong> their homework right now.
            </>,
          ],
          [
            "Actions happening around now",
            <>
              What book <strong>are you doing</strong> in English at the moment?
            </>,
          ],
          [
            "Temporary situations and series of actions",
            <>
              We <strong>aren’t having</strong> any exams while the lecturers are still on strike.
            </>,
          ],
          [
            "Changing and developing situations",
            <>
              More and more people <strong>are recognising</strong> the advantages of being able to
              speak a foreign language.
            </>,
          ],
          [
            "Annoying or amusing habits (usually with always)",
            <>
              Dan’s always <strong>coming up with</strong> the craziest ideas!
            </>,
          ],
          [
            "Background information in jokes and other informal stories",
            <>
              A man goes to see his psychiatrist. He’s <strong>carrying</strong> a bag full of honey
              ...
            </>,
          ],
          [
            "The future (for arrangements)",
            <>
              When <strong>are you taking</strong> your driving test?
            </>,
          ],
          [
            "The future (in time clauses)",
            <>
              I’ll probably be a bit scared when <strong>I’m waiting</strong> outside for the exam
              to start.
            </>,
          ],
        ]}
      />
      <Phrases title="present continuous">
        now / right now / for now / currently / at the moment / for the time being / at present /
        today / this week/etc / It’s/That’s the last time
      </Phrases>
      <GrammarTable
        title="Present perfect simple"
        rows={[
          [
            "Situations and states that started in the past and are still true",
            <>
              I’<strong>ve been</strong> a member of MENSA for over five years.
            </>,
          ],
          [
            "A series of actions continuing up to now",
            <>
              She’s <strong>done</strong> a BA, an MA and a PhD so far.
            </>,
          ],
          [
            "Completed actions at a time in the past which is not important or relevant",
            <>
              <strong>Have</strong> you ever <strong>read</strong> any books by Edward De Bono?
            </>,
          ],
          [
            "Completed actions where the important thing is the present result",
            <>
              She’s <strong>been awarded</strong> a scholarship to study at Harvard.
            </>,
          ],
          [
            "Actions completed recently",
            <>
              I’ve just <strong>received</strong> my exam results.
            </>,
          ],
          [
            "The future (in time clauses)",
            <>
              Tell me when you’<strong>ve finished</strong> the report.
            </>,
          ],
        ]}
      />
      <Phrases title="present perfect simple">
        since / for / It’s the first/second/etc time / before / already / yet / ever / just / still
        / recently / up to now / (up) until now / so far
      </Phrases>
      <section className="c1-us-uk">
        <h3>US vs UK Grammar</h3>
        <ul>
          <li>
            In American English, the past simple is often used instead of the present perfect
            simple.
            <p>
              US:{" "}
              <em>
                <strong>Did</strong> you <strong>find</strong> the answer yet?
              </em>{" "}
              &nbsp; UK:{" "}
              <em>
                <strong>Have</strong> you <strong>found</strong> the answer yet?
              </em>
            </p>
            <p>
              US:{" "}
              <em>
                I already <strong>found</strong> the answer.
              </em>{" "}
              &nbsp; UK:{" "}
              <em>
                I’<strong>ve</strong> already <strong>found</strong> the answer.
              </em>
            </p>
          </li>
          <li>
            In informal American English, <em>gotten</em> is sometimes used as a past participle
            instead of <em>got</em> when it means ‘obtain’, ‘become’ or ‘move’.
            <p>
              US:{" "}
              <em>
                I haven’t <strong>gotten</strong> the books yet.
              </em>{" "}
              (= I haven’t bought the books yet.) &nbsp; UK:{" "}
              <em>
                I haven’t <strong>got</strong> the books yet.
              </em>
            </p>
          </li>
        </ul>
      </section>
      <GrammarTable
        title="Present perfect continuous"
        rows={[
          [
            "Actions and situations continuing up to the present (or just before the present)",
            <>
              We’ve all <strong>been wondering</strong> what to get Tony for his birthday and we
              just can’t decide.
            </>,
          ],
          [
            "The future (in time clauses)",
            <>
              I won’t take my driving test until I’<strong>ve been having</strong> lessons for at
              least two months.
            </>,
          ],
        ]}
      />
      <WatchOut>
        <ul>
          <li>
            We usually use the present perfect simple to specify a particular number of
            times/things.
            <p>
              ✓{" "}
              <em>
                I’<strong>ve written</strong> two essays this week.
              </em>
            </p>
          </li>
          <li>
            We usually use the present perfect continuous to emphasise the duration of an
            action/situation.
            <p>
              ✓{" "}
              <em>
                I’<strong>ve worked</strong> here for five years.
              </em>{" "}
              (no emphasis) &nbsp; ✓{" "}
              <em>
                I’<strong>ve been working</strong> here for five years.
              </em>{" "}
              (emphasises the duration)
            </p>
          </li>
        </ul>
      </WatchOut>
      <Phrases title="present perfect continuous">since / for / just / all day/week/etc</Phrases>
      <section className="c1-rule">
        <h3>Stative and non-stative uses of verbs</h3>
        <p>
          When certain verbs are used to describe states, they are generally used in simple tenses
          rather than continuous tenses.
        </p>
        <table>
          <tbody>
            {(
              [
                ["Communication", "agree, deny, disagree"],
                [
                  "Thinking",
                  "believe, consider, doubt, expect, imagine, know, mean, realise, suppose, suspect, think, understand",
                ],
                ["Existence", "be, exist"],
                [
                  "Emotions",
                  "adore, appeal, appreciate, desire, despise, detest, dislike, envy, fear, feel, forgive, hate, like, love, mind, need, pity, prefer, satisfy, trust, want, wish",
                ],
                [
                  "Perception",
                  "appear, hear, look, notice, recognise, resemble, see, seem, smell, sound, taste",
                ],
                [
                  "Possession and relationships between things",
                  "belong, concern, consist, contain, cost, depend, equal, fit, have, include, involve, lack, measure, owe, own, possess, suit, weigh",
                ],
                ["Other", "deserve, matter"],
              ] as const
            ).map(([label, words]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>
                  <em>{words}</em>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <WatchOut>
        <p>
          Many of the verbs above can also be used in continuous tenses when they describe actions
          rather than states. These verbs include:{" "}
          <em>
            appeal, be, consider, depend, feel, have, include, look, mean, mind, see, smell, taste,
            think, weigh
          </em>
          .
        </p>
        <p>
          ✓{" "}
          <em>
            I <strong>think</strong> it’s important to know how to use a computer.
          </em>{" "}
          (state: think = believe)
        </p>
        <p>
          ✓{" "}
          <em>
            I’<strong>m thinking</strong> about going on a computer course.
          </em>{" "}
          (action: think = consider)
        </p>
      </WatchOut>
    </article>
  );
}
