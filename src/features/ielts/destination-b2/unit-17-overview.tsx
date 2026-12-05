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

function WordGrid({ words, columns }: { words: string[]; columns: number }) {
  const rows: string[][] = [];
  for (let i = 0; i < words.length; i += columns) {
    rows.push(words.slice(i, i + columns));
  }
  return (
    <div className="c1-table-scroll">
      <table className="d1-grammar-table">
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((word) => (
                <td key={word}>{word}</td>
              ))}
              {row.length < columns &&
                Array.from({ length: columns - row.length }, (_, i) => <td key={`empty-${i}`} />)}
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

const ingWords = [
  "admit",
  "appreciate",
  "avoid",
  "can't help",
  "delay",
  "deny",
  "detest",
  "discuss",
  "dislike",
  "enjoy",
  "escape",
  "face",
  "fancy",
  "feel like",
  "finish",
  "give up",
  "involve",
  "keep (on)",
  "mention",
  "mind",
  "miss",
  "postpone",
  "practise",
  "put off",
  "resist",
  "risk",
  "suggest",
  "understand",
];

const fullInfWords = [
  "able",
  "afford",
  "agree",
  "appear",
  "arrange",
  "ask",
  "attempt",
  "beg",
  "choose",
  "decide",
  "encourage",
  "expect",
  "fail",
  "happen",
  "help",
  "hope",
  "manage",
  "offer",
  "plan",
  "pleased",
  "prepare",
  "pretend",
  "promise",
  "refuse",
  "seem",
  "tend",
  "want",
  "wish",
  "would like",
];

export function Unit17Overview() {
  return (
    <article id="b2-u17-overview" className="c1-overview c1-u1-overview">
      <h2>
        Unit 17 · Grammar · -ing form or infinitive / prefer, would rather, had better / infinitives
        of purpose
      </h2>
      <p>-ing form or infinitive / prefer, would rather, had better / infinitives of purpose</p>

      <Rule title="verb/noun/adjective phrase + -ing form">
        <p>
          Some verb, noun and adjective phrases are usually followed by the <em>-ing</em> form.
        </p>
        <p>
          <em>
            ✓ I&apos;ve finished <strong>writing</strong> my essay.
          </em>
        </p>
        <WordGrid words={ingWords} columns={4} />
        <WatchOut>
          <p>
            Some of the verbs, nouns and adjectives in the list above can also be followed by an
            object before the <em>-ing</em> form.
          </p>
          <p>
            <em>
              ✓ I can&apos;t stand <strong>people cheating</strong> in exams.
            </em>
          </p>
          <p>
            When we put a verb after a preposition, we almost always use an <em>-ing</em> form.
          </p>
          <p>
            <em>
              ✓ I&apos;m interested <strong>in hearing</strong> more about that course.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="verb/noun/adjective phrase + full infinitive">
        <p>Some verb, noun and adjective phrases are usually followed by the full infinitive.</p>
        <p>
          <em>
            ✓ Your answer appears <strong>to be</strong> wrong.
          </em>
        </p>
        <WordGrid words={fullInfWords} columns={4} />
        <WatchOut>
          <p>
            Some of the verbs, nouns and adjectives in the list above can also be followed by an
            object before the full infinitive.
          </p>
          <p>
            <em>✓ I didn&apos;t want to take the exam.</em>
          </p>
          <p>
            <em>
              ✓ My mum didn&apos;t want <strong>me to take</strong> the exam.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="verb + bare infinitive">
        <p>Some verbs can be followed by an object + the bare infinitive.</p>
        <p>
          <em>
            ✓ You never let me <strong>say</strong> the answer.
          </em>
        </p>
        <WordGrid words={["feel", "hear", "let", "make", "notice", "see", "watch"]} columns={7} />
        <WatchOut>
          <p>
            The verbs <em>feel, hear, notice, see</em> and <em>watch</em> can also be followed by
            the <em>-ing</em> form. We often use the bare infinitive for a completed action (from
            start to finish). We often use the <em>-ing</em> form for an action in progress at the
            time.
          </p>
          <p>
            <em>
              ✓ I heard Miss Jenkins <strong>tell</strong> Julie not to do that. (= I heard all of
              it.)
            </em>
          </p>
          <p>
            <em>
              ✓ I heard Miss Jenkins <strong>telling</strong> Julie not to do that. (= I heard part
              of it.)
            </em>
          </p>
          <p>
            In the passive, <em>hear, make</em> and <em>see</em> are followed by the full
            infinitive.
          </p>
          <p>
            <em>
              ✓ Active: The teacher <strong>made me stand</strong> in the corner.
            </em>
          </p>
          <p>
            <em>
              ✓ Passive: I <strong>was made to stand</strong> in the corner.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="verb + full infinitive or -ing form with little or no change in meaning">
        <p>Some verbs can take either form without changing the meaning significantly.</p>
        <p>
          <em>
            ✓ We continued <strong>to do</strong> experiments in the lab all afternoon.
          </em>
        </p>
        <p>
          <em>
            ✓ We continued <strong>doing</strong> experiments in the lab all afternoon.
          </em>
        </p>
        <p>
          <em>begin, can&apos;t bear/stand, continue, hate, intend, love, prefer, start</em>
        </p>
      </Rule>

      <Rule title="verb + full infinitive or -ing form with a change in meaning">
        <p>For these verbs, the choice of form changes the meaning of the sentence.</p>
        <p>
          <em>
            ✓ I <strong>remember</strong> teachers at my school <strong>hitting</strong> children
            when they were naughty!
          </em>
        </p>
        <p>
          <em>
            ✓ Did you <strong>remember to do</strong> your homework?
          </em>
        </p>
        <p>
          <em>
            consider, forget, go on, imagine, learn, like, mean, regret, remember, stop, teach, try
          </em>
        </p>
      </Rule>

      <Rule title="prefer, would rather, had better">
        <FormTable
          headers={["Form", "Use", "Example"]}
          rows={[
            [
              <>
                <strong>prefer</strong> + noun/<em>-ing</em> + <strong>to</strong> + noun/
                <em>-ing</em>
              </>,
              "expressing general preference",
              <>
                I <strong>prefer</strong> biology <strong>to</strong> history.
                <br />I <strong>prefer reading</strong> English texts <strong>to speaking</strong>{" "}
                in English.
              </>,
            ],
            [
              <>
                <strong>would prefer</strong> + full infinitive + <strong>rather than</strong> (+
                bare/full infinitive)
              </>,
              "expressing specific preference (on this occasion)",
              <>
                I&apos;d <strong>prefer to have</strong> the lesson on Wednesday{" "}
                <strong>rather than ([to] have it)</strong> on Tuesday, if that&apos;s possible.
              </>,
            ],
            [
              <>
                <strong>would rather</strong> + bare infinitive + <strong>than</strong> (+ bare
                infinitive)
              </>,
              "expressing general or specific preference",
              <>
                I&apos;d <strong>rather have</strong> the lesson on Wednesday{" "}
                <strong>than (have it)</strong> on Tuesday, if that&apos;s possible.
              </>,
            ],
            [
              <>
                <strong>would rather</strong> + sb + past simple/past continuous
              </>,
              "expressing general or specific preference (about someone else)",
              <>
                I&apos;d <strong>rather you didn&apos;t sit</strong> next to Brian.
              </>,
            ],
            [
              <>
                <strong>had better</strong> + bare infinitive
              </>,
              "giving advice",
              <>
                You&apos;<strong>d better ask</strong> your parents if you can come on the school
                trip.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We don&apos;t usually say <em>I don&apos;t prefer…</em> We use <em>I prefer not to…</em>
          </p>
          <p>
            <em>
              ✓ I <strong>prefer not to</strong> have music on when I&apos;m studying.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="infinitives of purpose">
        <p>We use these to talk about the reason someone does something.</p>
        <ul>
          <li>
            <strong>the full infinitive:</strong>{" "}
            <em>
              I went to university <strong>to avoid</strong> getting a job!
            </em>
          </li>
          <li>
            <strong>in order + full infinitive:</strong>{" "}
            <em>
              I went to university <strong>in order to avoid</strong> getting a job!
            </em>
          </li>
          <li>
            <strong>so as + full infinitive:</strong>{" "}
            <em>
              I went to university <strong>so as to avoid</strong> getting a job!
            </em>
          </li>
        </ul>
        <WatchOut>
          <p>
            We can also express the same idea using <strong>so (that)</strong>.
          </p>
          <p>
            <em>
              ✓ I went to university <strong>so (that) I could avoid</strong> getting a job!
            </em>
          </p>
          <p>With a negative purpose we don&apos;t normally use the full infinitive on its own.</p>
          <p>
            <em>
              ✓ I went to university <strong>in order not to get</strong> a job!
            </em>
          </p>
          <p>
            <em>
              ✓ I went to university <strong>so as not to get</strong> a job!
            </em>
          </p>
          <p>
            <em>
              ✗ <s>I went to university not to get a job!</s>
            </em>
          </p>
        </WatchOut>
      </Rule>
    </article>
  );
}
