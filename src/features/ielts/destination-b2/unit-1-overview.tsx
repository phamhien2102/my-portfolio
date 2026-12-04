import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

function FormTable({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <table className="d1-grammar-table">
      <tbody>
        {rows.map(([label, form]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{form}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function UseTable({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <table className="d1-grammar-table">
      <thead>
        <tr>
          <th scope="col">Use</th>
          <th scope="col">Example</th>
        </tr>
      </thead>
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

export function Unit1Overview() {
  return (
    <article id="b2-u1-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 1 · Grammar · Present time</h2>
      <p>
        Present simple, present continuous, present perfect simple, present perfect continuous,
        stative verbs
      </p>

      <Rule title="Present simple">
        <FormTable
          rows={[
            [
              "statement",
              <>
                I/you/we/they <strong>travel</strong> … · He/she/it <strong>travels</strong> …
              </>,
            ],
            [
              "negative",
              <>
                I/you/we/they <strong>don&apos;t travel</strong> … · He/she/it{" "}
                <strong>doesn&apos;t travel</strong> …
              </>,
            ],
            [
              "question",
              <>
                <strong>Do</strong> I/you/we/they <strong>travel</strong> …? · <strong>Does</strong>{" "}
                he/she/it <strong>travel</strong> …?
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Current habits",
              <>
                Toby <strong>walks</strong> to work.
              </>,
            ],
            [
              "To talk about how often things happen",
              <>
                Angela <strong>doesn&apos;t visit</strong> us very often.
              </>,
            ],
            [
              "Permanent situations",
              <>
                Carlo <strong>works</strong> in a travel agent&apos;s.
              </>,
            ],
            [
              "States",
              <>
                <strong>Do</strong> you <strong>have</strong> an up-to-date passport?
              </>,
            ],
            [
              "General truths and facts",
              <>
                Poland <strong>is</strong> in the European Union.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>We can also use do/does in present simple statements for emphasis.</p>
          <p>
            <em>
              &apos;You don&apos;t like going by bus, do you?&apos; &apos;Actually, I{" "}
              <strong>do like</strong> going by bus for short distances.&apos;
            </em>
          </p>
          <p>
            <em>
              The bus isn&apos;t quicker than the train but it <strong>does stop</strong> right
              outside the factory.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Present continuous">
        <FormTable
          rows={[
            [
              "statement",
              <>
                I <strong>am driving</strong> … · You/we/they <strong>are driving</strong> … ·
                He/she/it <strong>is driving</strong> …
              </>,
            ],
            [
              "negative",
              <>
                I&apos;m <strong>not driving</strong> … · You/we/they{" "}
                <strong>aren&apos;t driving</strong> … (or You&apos;re/we&apos;re/they&apos;re{" "}
                <strong>not driving</strong> …) · He/she/it <strong>isn&apos;t driving</strong> …
                (or He&apos;s/she&apos;s/it&apos;s <strong>not driving</strong> …)
              </>,
            ],
            [
              "question",
              <>
                <strong>Am</strong> I <strong>driving</strong> …? · <strong>Are</strong> you/we/they{" "}
                <strong>driving</strong> …? · <strong>Is</strong> he/she/it <strong>driving</strong>{" "}
                …?
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Actions happening now",
              <>
                Mike <strong>is driving</strong> to work at the moment.
              </>,
            ],
            [
              "Temporary series of actions",
              <>
                Taxi drivers <strong>aren&apos;t stopping</strong> at the train station because of
                the roadworks.
              </>,
            ],
            [
              "Temporary situations",
              <>
                <strong>Are</strong> they <strong>staying</strong> in a hotel near the Olympic
                stadium?
              </>,
            ],
            [
              "Changing and developing situations",
              <>
                Holidays abroad <strong>are becoming</strong> increasingly popular.
              </>,
            ],
            [
              "Annoying habits (usually with always)",
              <>
                Dad <strong>is always cleaning</strong> the car when I want to use it!
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Present perfect simple">
        <p>
          <strong>have/has + past participle</strong>
        </p>
        <FormTable
          rows={[
            [
              "statement",
              <>
                I/you/we/they <strong>have flown</strong> … · He/she/it <strong>has flown</strong> …
              </>,
            ],
            [
              "negative",
              <>
                I/you/we/they <strong>haven&apos;t flown</strong> … · He/she/it{" "}
                <strong>hasn&apos;t flown</strong> …
              </>,
            ],
            [
              "question",
              <>
                <strong>Have</strong> I/you/we/they <strong>flown</strong> …? · <strong>Has</strong>{" "}
                he/she/it <strong>flown</strong> …?
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Situations and states that started in the past and are still true",
              <>
                She&apos;s <strong>had</strong> her motorbike for over six years.
              </>,
            ],
            [
              "A series of actions continuing up to now",
              <>
                We&apos;ve <strong>travelled</strong> by taxi, bus, plane and train – all in the
                last twenty-four hours!
              </>,
            ],
            [
              "Completed actions at a time in the past which is not mentioned",
              <>
                <strong>Have</strong> you ever <strong>flown</strong> in a helicopter?
              </>,
            ],
            [
              "Completed actions where the important thing is the present result",
              <>
                I&apos;ve <strong>booked</strong> the coach tickets.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            Phrases such as <em>It&apos;s the first/second/etc time…</em> are followed by the
            present perfect simple.
          </p>
          <p>
            <em>
              ✓ It&apos;s the second time I&apos;ve <strong>been</strong> on a plane.
            </em>
          </p>
        </WatchOut>
        <div className="c1-us-uk">
          <strong>US vs UK Grammar</strong>
          <ul>
            <li>
              Americans often use past simple where British use present perfect.{" "}
              <em>
                US: We already <strong>saw</strong> the Sphinx. · UK: We&apos;ve already{" "}
                <strong>seen</strong> the Sphinx.
              </em>
            </li>
            <li>
              Gotten (US) vs got (UK) as a past participle.{" "}
              <em>
                US: We&apos;ve already <strong>gotten</strong> Dan a new backpack… · UK: We&apos;ve
                already <strong>got</strong> Dan a new rucksack…
              </em>
            </li>
          </ul>
        </div>
      </Rule>

      <Rule title="Present perfect continuous">
        <FormTable
          rows={[
            [
              "statement",
              <>
                I/you/we/they <strong>have been travelling</strong> … · He/she/it{" "}
                <strong>has been travelling</strong> …
              </>,
            ],
            [
              "negative",
              <>
                I/you/we/they <strong>haven&apos;t been travelling</strong> … · He/she/it{" "}
                <strong>hasn&apos;t been travelling</strong> …
              </>,
            ],
            [
              "question",
              <>
                <strong>Have</strong> I/you/we/they <strong>been travelling</strong> …? ·{" "}
                <strong>Has</strong> he/she/it <strong>been travelling</strong> …?
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Actions continuing up to the present moment",
              <>
                We <strong>have been driving</strong> for hours. Can&apos;t we have a break soon?
              </>,
            ],
            [
              "Actions stopping just before the present moment",
              <>
                I&apos;m out of breath because I&apos;ve <strong>been running</strong> to get here
                in time.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <ul>
            <li>
              Common words and phrases: <em>all day/week/year/etc, for, since, just</em>, etc.
            </li>
            <li>
              Not normally used with <em>ever</em> and <em>never</em>.{" "}
              <em>
                ✗ Have you ever been travelling by plane before? → ✓ Have you ever{" "}
                <strong>travelled</strong> by plane before?
              </em>
            </li>
            <li>
              Present perfect simple often focuses on completion/result; continuous emphasises
              duration: <em>I have worked here for five years</em> vs{" "}
              <em>I have been working here for five years</em>.
            </li>
          </ul>
        </WatchOut>
      </Rule>

      <Rule title="Stative verbs">
        <p>
          Stative verbs are not normally used in continuous tenses because they don&apos;t describe
          actions.
        </p>
        <p>
          <em>
            ✓ I <strong>see</strong> what you mean. · ✗ I am seeing what you mean.
          </em>
        </p>
        <table className="d1-grammar-table">
          <tbody>
            {(
              [
                ["Thinking", "believe, imagine, know, mean, think, understand"],
                ["Existence", "be, exist"],
                ["Emotions", "hate, like, love, need, prefer, satisfy, want"],
                ["The human senses", "hear, see, smell, sound, taste"],
                ["Appearance", "appear, look, resemble, seem"],
                [
                  "Possession and relationships",
                  "belong to, consist of, have, include, involve, own",
                ],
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
        <WatchOut>
          <p>
            Some verbs (including <em>be, have, look</em>) can be stative with one meaning and
            non-stative with another.
          </p>
          <p>
            <em>
              Do you <strong>have</strong> your plane ticket? (possession) · Are you{" "}
              <strong>having</strong> lunch? (eating)
            </em>
          </p>
        </WatchOut>
      </Rule>
    </article>
  );
}
