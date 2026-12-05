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

function UseTable({
  rows,
  useHeader = "Use",
}: {
  rows: [ReactNode, ReactNode][];
  useHeader?: string;
}) {
  return (
    <table className="d1-grammar-table">
      <thead>
        <tr>
          <th scope="col">{useHeader}</th>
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

function ThreeColTable({
  rows,
  headers,
}: {
  headers: [string, string, string];
  rows: [ReactNode, ReactNode, ReactNode][];
}) {
  return (
    <table className="d1-grammar-table">
      <thead>
        <tr>
          <th scope="col">{headers[0]}</th>
          <th scope="col">{headers[1]}</th>
          <th scope="col">{headers[2]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([a, b, c], index) => (
          <tr key={index}>
            <th scope="row">{a}</th>
            <td>{b}</td>
            <td>
              <em>{c}</em>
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

export function Unit9Overview() {
  return (
    <article id="b2-u9-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 9 · Grammar · Conditionals</h2>
      <p>
        Conditionals: zero, first, second, third, mixed, inverted / unless, in case, as/so long as,
        provided (that)
      </p>

      <Rule title="Zero conditional">
        <FormTable
          rows={[
            [
              "form",
              <>
                <strong>if</strong> + present simple, present simple
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "General or scientific facts and definitions",
              <>
                If you <strong>have</strong> faith in something, you <strong>believe</strong> in
                something you cannot prove.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="First conditional">
        <FormTable
          rows={[
            [
              "form",
              <>
                <strong>if</strong> + a present tense, <strong>will</strong> + bare infinitive
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Real or likely conditions in the present or future and their results in the present and future",
              <>
                If you <strong>have</strong> a birthday party, you&apos;
                <strong>ll get</strong> loads of cool presents!
                <br />
                If you&apos;<strong>re working</strong> till half past six, we&apos;
                <strong>ll have</strong> dinner at about eight.
                <br />
                If you <strong>have revised</strong> properly, you <strong>won&apos;t have</strong>{" "}
                any problems in the test next week.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We can use <em>may, might, can, could, shall, should, ought to, have to</em> instead of{" "}
            <em>will</em>.
          </p>
          <p>
            <em>
              If you <strong>have</strong> a birthday party, you <strong>might get</strong> loads of
              cool presents!
            </em>
          </p>
          <p>
            We can use <strong>should</strong> + bare infinitive instead of present simple to
            suggest a situation is possible but unlikely.
          </p>
          <p>
            <em>
              If you <strong>should bump</strong> into Alex at the concert, you&apos;ll be able to
              get a lift home.
            </em>
          </p>
          <p>
            Form used for instructions: <strong>if</strong> + a present tense, imperative.
          </p>
          <p>
            <em>
              If you <strong>decide</strong> to have a birthday party, <strong>tell</strong> me!
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="unless, in case, as/so long as, provided (that)">
        <ThreeColTable
          headers={["Word or phrase", "Meaning", "Example"]}
          rows={[
            [
              <strong key="unless">unless</strong>,
              <>&apos;except if&apos; or &apos;if … not&apos;</>,
              <>
                I&apos;ll be there at six <strong>unless</strong> I get delayed. (= except if I get
                delayed / if I don&apos;t get delayed)
              </>,
            ],
            [
              <strong key="in case">in case</strong>,
              <>&apos;because he/she/it/etc might&apos;</>,
              <>
                Let&apos;s take our wellies <strong>in case</strong> it&apos;s muddy. (= because it
                might be muddy)
              </>,
            ],
            [
              <strong key="as long">as/so long as</strong>,
              <>&apos;if&apos; or &apos;only if&apos;</>,
              <>
                <strong>As long as</strong> I&apos;m happy, my parents don&apos;t care what job I
                do. / <strong>So long as</strong> I&apos;m happy, my parents don&apos;t care what
                job I do.
              </>,
            ],
            [
              <strong key="provided">provided (that)</strong>,
              <>&apos;if&apos; or &apos;only if&apos;</>,
              <>
                <strong>Provided (that)</strong> I&apos;m happy, my parents don&apos;t care what job
                I do.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Second conditional">
        <FormTable
          rows={[
            [
              "form",
              <>
                <strong>if</strong> + past simple or past continuous, <strong>would</strong> + bare
                infinitive
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Impossible, unlikely or hypothetical conditions in the present or future and their results in the present or future",
              <>
                If you <strong>had</strong> a beard, you <strong>would look</strong> just like
                Charles Dickens!
                <br />
                If you <strong>were flying</strong> to Rio, <strong>would</strong> you{" "}
                <strong>get</strong> there much quicker?
              </>,
            ],
            [
              "Advice",
              <>
                If I <strong>were</strong> you, I would think very carefully about my future. (more
                formal)
                <br />
                If I <strong>was</strong> you, I&apos;d have a party at the weekend! (more informal)
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We can use <em>might</em> or <em>could</em> instead of <em>would</em>. (<em>Could</em>{" "}
            here often means <em>would be able to</em>.)
          </p>
          <p>
            <em>
              If we <strong>were</strong> older, we <strong>could go</strong> on holiday on our own.
            </em>
          </p>
          <p>
            We can also use <em>could</em> in the <em>if</em> clause. Here, it means{" "}
            <em>was/were able to</em>.
          </p>
          <p>
            <em>
              If I <strong>could drive</strong>, I&apos;d buy a car.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Third conditional">
        <FormTable
          rows={[
            [
              "form",
              <>
                <strong>if</strong> + past perfect (simple or continuous), <strong>would</strong> +{" "}
                <strong>have</strong> + past participle
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Hypothetical conditions in the past and their results in the past",
              <>
                If you <strong>had worn</strong> a fake beard, no one{" "}
                <strong>would have known</strong> who you were! (= You didn&apos;t wear a fake beard
                so people knew who you were.)
                <br />
                If she&apos;<strong>d been wearing</strong> her new glasses, I{" "}
                <strong>would have noticed</strong> them. (= She wasn&apos;t wearing her new glasses
                so I didn&apos;t notice them.)
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We can also use <em>might</em>, <em>could</em> or <em>should</em> instead of{" "}
            <em>would</em>, depending on the meaning.
          </p>
          <p>
            <em>
              If I <strong>had done</strong> some revision, I{" "}
              <strong>might / could / should have passed</strong> the exam.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Mixed conditionals">
        <p>
          <strong>Type A</strong>
        </p>
        <FormTable
          rows={[
            [
              "form",
              <>
                <strong>if</strong> + past perfect (simple or continuous), <strong>would</strong> +
                bare infinitive
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Hypothetical past condition and a present result",
              <>
                If I <strong>had listened</strong> to my parents, I{" "}
                <strong>wouldn&apos;t be</strong> in so much trouble now. (= I didn&apos;t listen to
                my parents so I&apos;m in lots of trouble now.)
              </>,
            ],
          ]}
        />
        <p>
          <strong>Type B</strong>
        </p>
        <FormTable
          rows={[
            [
              "form",
              <>
                <strong>if</strong> + past simple or past continuous, <strong>would</strong> +{" "}
                <strong>have</strong> + past participle
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "Hypothetical present condition and a past result",
              <>
                If I <strong>had</strong> a mobile, I <strong>would have called</strong> you last
                night. (= I don&apos;t have a mobile so I didn&apos;t call you last night.)
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Inverted conditionals">
        <FormTable
          rows={[
            [
              "form",
              <>
                <strong>Should</strong> I/you/he/etc … instead of <strong>If</strong> I/you/he/etc
                should …
                <br />
                <strong>Were</strong> I/you/he/etc … instead of <strong>If</strong> I/you/he/etc
                were …
                <br />
                <strong>Had</strong> I/you/he/etc … instead of <strong>If</strong> I/you/he/etc had
                …
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              <>
                More formal form of the first conditional (with <em>should</em>)
              </>,
              <>
                <strong>Should</strong> the situation worsen, the United Nations is prepared to send
                in a peacekeeping force. (= If the situation should worsen …)
              </>,
            ],
            [
              "More formal form of the second conditional",
              <>
                <strong>Were</strong> the situation to worsen, the United Nations would be prepared
                to send in a peacekeeping force. (= If the situation were to worsen …)
              </>,
            ],
            [
              "More formal form of the third conditional",
              <>
                <strong>Had</strong> the situation worsened, the United Nations would have been
                prepared to send in a peacekeeping force. (= If the situation had worsened …)
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            For all conditional sentences (first, second, third, mixed, inverted), when the
            condition comes before the result it is usually followed by a comma. When the result
            comes first, no comma is necessary.
          </p>
          <p>
            <em>✓ If I had a mobile, I would have called you last night.</em>
          </p>
          <p>
            <em>✓ I would have called you last night if I had a mobile.</em>
          </p>
          <p>
            In conditional sentences, modals (<em>will, would, could</em>, etc) are sometimes
            followed by a continuous infinitive.
          </p>
          <p>
            <em>
              ✓ We&apos;d still <strong>be waiting</strong> if you hadn&apos;t turned up.
            </em>
          </p>
        </WatchOut>
        <div className="c1-us-uk">
          <strong>US vs UK Grammar</strong>
          <ul>
            <li>
              With second and third conditionals in informal conversation, speakers of American
              English sometimes use <em>would</em> or <em>would have</em> in the <em>if</em> clause.
              This is very unusual in British English.{" "}
              <em>
                US: How would you feel if this <strong>happened / would happen</strong> to you? ·
                UK: How would you feel if this <strong>happened</strong> to you?
              </em>{" "}
              <em>
                US: I would have felt awful if that{" "}
                <strong>had happened / would have happened</strong> to me. · UK: I would have felt
                awful if that <strong>had happened</strong> to me.
              </em>
            </li>
          </ul>
        </div>
      </Rule>
    </article>
  );
}
