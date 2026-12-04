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

export function Unit3Overview() {
  return (
    <article id="b2-u3-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 3 · Grammar · Past time</h2>
      <p>
        Past simple, past continuous, past perfect simple, past perfect continuous, would, used to /
        be/get used to
      </p>

      <Rule title="Past simple">
        <FormTable
          rows={[
            [
              "statement",
              <>
                I/you/he/she/it/we/they <strong>played</strong> …
              </>,
            ],
            [
              "negative",
              <>
                I/you/he/she/it/we/they <strong>didn&apos;t play</strong> …
              </>,
            ],
            [
              "question",
              <>
                <strong>Did</strong> I/you/he/she/it/we/they <strong>play</strong> …?
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Single completed actions",
              <>
                Tom and I <strong>played</strong> a game of chess and he <strong>won</strong>.
              </>,
            ],
            [
              "Habits in the past",
              <>
                <strong>Did</strong> you <strong>collect</strong> stamps when you were younger?
              </>,
            ],
            [
              "Permanent situations in the past",
              <>
                A famous footballer <strong>lived</strong> in our house before we bought it.
              </>,
            ],
            [
              "General truths and facts about the past",
              <>
                Crosswords <strong>didn&apos;t become</strong> popular until the 1930s.
              </>,
            ],
            [
              "The main events in a story",
              <>
                The referee <strong>blew</strong> the whistle and Simon <strong>passed</strong> the
                ball to James, who <strong>ran</strong> towards the goal.
              </>,
            ],
          ]}
        />
        <p>
          <strong>Note:</strong> Irregular verbs do not take &apos;ed&apos; in the past simple.
          Learn the past simple form of irregular verbs.
        </p>
        <WatchOut>
          <p>
            We can also use <em>did</em> in past simple statements for emphasis.
          </p>
          <p>
            <em>
              &apos;Why didn&apos;t you win your match yesterday?&apos; &apos;I{" "}
              <strong>did win</strong>. Who told you I didn&apos;t?&apos;
            </em>
          </p>
          <p>
            <em>
              We lost 5–0 but at least we <strong>did get</strong> into the final.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Past continuous">
        <FormTable
          rows={[
            [
              "statement",
              <>
                I/he/she/it <strong>was playing</strong> … · You/we/they{" "}
                <strong>were playing</strong> …
              </>,
            ],
            [
              "negative",
              <>
                I/he/she/it <strong>wasn&apos;t playing</strong> … · You/we/they{" "}
                <strong>weren&apos;t playing</strong> …
              </>,
            ],
            [
              "question",
              <>
                <strong>Was</strong> I/he/she/it <strong>playing</strong> …? · <strong>Were</strong>{" "}
                you/we/they <strong>playing</strong> …?
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Actions happening at a particular moment in the past",
              <>
                At five o&apos;clock, I <strong>was reading</strong> my new book.
              </>,
            ],
            [
              "Temporary situations in the past",
              <>
                Greg <strong>was living</strong> in London at the time.
              </>,
            ],
            [
              "Annoying past habits (usually with always)",
              <>
                When we were young, my brother <strong>was always borrowing</strong> my toys.
              </>,
            ],
            [
              "Actions in progress over a period of time",
              <>
                Daniel <strong>was playing</strong> video games all morning yesterday.
              </>,
            ],
            [
              "Two actions in progress at the same time",
              <>
                <strong>Were</strong> Ulla and her friends <strong>playing</strong> Monopoly while
                we <strong>were playing</strong> Draughts?
              </>,
            ],
            [
              "Background information in a story",
              <>
                The sun <strong>was shining</strong> and the birds <strong>were singing</strong>.
                Lisa opened the window and looked out.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            When one action in the past interrupts another action in progress, we use the past
            simple and the past continuous together.
          </p>
          <p>
            <em>
              I <strong>was playing</strong> on my computer when it suddenly{" "}
              <strong>crashed</strong>.
            </em>
          </p>
          <ul>
            <li>
              We do not use the past continuous for regular or repeated actions in the past.{" "}
              <em>
                ✓ When we were on holiday, we <strong>played</strong> volleyball every day. · ✗ When
                we were on holiday, we <strong>were playing</strong> volleyball every day.
              </em>
            </li>
            <li>We do not usually use stative verbs in continuous tenses. See Unit 1.</li>
          </ul>
        </WatchOut>
      </Rule>

      <Rule title="Past perfect simple">
        <p>
          <strong>had + past participle</strong>
        </p>
        <UseTable
          rows={[
            [
              "Situations and states before the past",
              <>
                We&apos;d <strong>lived</strong> next to the gym for a couple of months before I
                decided to join.
              </>,
            ],
            [
              "Completed actions before a moment in the past",
              <>
                I&apos;d already <strong>bought</strong> the computer game when I saw it was cheaper
                in another shop.
              </>,
            ],
            [
              "Completed actions where the important thing is the result at a moment in the past",
              <>
                We didn&apos;t feel like playing Scrabble because we had just{" "}
                <strong>finished</strong> a long game of Monopoly.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <ul>
            <li>
              There is often little or no difference in meaning between the past perfect simple and
              the past simple.{" "}
              <em>
                We&apos;d <strong>lived</strong> next to the gym for a couple of months before I
                decided to join. · We <strong>lived</strong> next to the gym for a couple of months
                before I decided to join.
              </em>
            </li>
            <li>
              After we have used the past perfect simple once, we often then use the past simple
              instead of continuing to use the past perfect.{" "}
              <em>
                I <strong>had</strong> already <strong>had</strong> one flying lesson, which was
                great fun, and I <strong>knew</strong> immediately that I wanted to get my
                pilot&apos;s licence.
              </em>
            </li>
            <li>
              Phrases such as <em>It was the first/second/etc time …</em> are followed by the past
              perfect simple.{" "}
              <em>
                ✓ It was the second time I&apos;d <strong>been</strong> on a plane.
              </em>
            </li>
          </ul>
        </WatchOut>
      </Rule>

      <Rule title="Past perfect continuous">
        <FormTable
          rows={[
            [
              "statement",
              <>
                I/you/he/she/it/we/they <strong>had been playing</strong> …
              </>,
            ],
            [
              "negative",
              <>
                I/you/he/she/it/we/they <strong>hadn&apos;t been playing</strong> …
              </>,
            ],
            [
              "question",
              <>
                <strong>Had</strong> I/you/he/she/it/we/they <strong>been playing</strong> …?
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Actions continuing up to a moment in the past",
              <>
                When you saw us, we <strong>had been running</strong> for six miles – and we still
                had a mile to go!
              </>,
            ],
            [
              "Actions stopping just before a moment in the past",
              <>
                Sarah looked tired because she <strong>had been exercising</strong> all morning.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="would">
        <p>
          <strong>would + bare infinitive</strong>
        </p>
        <UseTable
          rows={[
            [
              "Past habits, particularly for the distant past",
              <>
                When I was very young, my grandfather <strong>would take</strong> me to the park to
                play.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We don&apos;t often use <em>would</em> in questions or negative statements with this
            meaning. In negative statements, we can use <em>would never</em>.
          </p>
          <p>
            <em>
              We <strong>would never</strong> play games together as a family when I was growing up.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="used to">
        <p>
          <strong>used to + bare infinitive</strong>
        </p>
        <FormTable
          rows={[
            [
              "statement",
              <>
                I/you/he/she/it/we/they <strong>used to</strong> train three times a week.
              </>,
            ],
            [
              "negative",
              <>
                I/you/he/she/it/we/they <strong>didn&apos;t use to</strong> be good at football. ·
                I/you/he/she/it/we/they <strong>never used to</strong> be so good at football. ·
                I/you/he/she/it/we/they <strong>used not to</strong> be good at football.
              </>,
            ],
            [
              "question",
              <>
                <strong>Did</strong> I/you/he/she/it/we/they <strong>use to</strong> play hockey
                here?
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Past habits and states, particularly for the distant past",
              <>
                My mother <strong>used to</strong> play a lot of squash before I was born.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            To talk about a past state, we can use <em>used to</em>, but not <em>would</em>.
          </p>
          <p>
            <em>
              ✓ We <strong>used to</strong> have a house that was right next to the park. · ✗ We
              would have a house that was right next to the park.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="be/get used to">
        <p>
          <strong>be/get used to + -ing form / noun</strong>
        </p>
        <UseTable
          rows={[
            [
              "A situation that is familiar or no longer strange",
              <>
                I didn&apos;t like being the goalkeeper at first but now{" "}
                <strong>I&apos;m used to</strong> it.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            When we want to talk about the process of becoming familiar with something, we use{" "}
            <em>get used to</em>.
          </p>
          <p>
            <em>
              I&apos;m gradually <strong>getting used to</strong> being in a new team.
            </em>
          </p>
        </WatchOut>
      </Rule>
    </article>
  );
}
