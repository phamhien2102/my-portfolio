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

export function Unit19Overview() {
  return (
    <article id="b2-u19-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 19 · Grammar · Questions / question tags / indirect questions</h2>
      <p>Questions / question tags / indirect questions</p>

      <Rule title="Questions">
        <p>
          <strong>Form</strong>
        </p>
        <FormTable
          headers={["", "Example"]}
          rows={[
            [
              <>
                With <em>be</em> as a main verb
              </>,
              <>
                <strong>Am/Was I</strong> on time?
                <br />
                <strong>Are/Were you/we/they</strong> tired?
                <br />
                <strong>Is/Was he/she/it</strong> cold?
              </>,
            ],
            [
              <>
                With <em>be</em> as an auxiliary verb
              </>,
              <>
                <strong>Am/Was I</strong> interrupting you?
                <br />
                <strong>Are/Were you/we/they going</strong> on a picnic?
                <br />
                <strong>Is/Was he/she/it working</strong>?
              </>,
            ],
            [
              <>
                With <em>have</em> as an auxiliary verb
              </>,
              <>
                <strong>Have/Had I/you/we/they got</strong> any money?
                <br />
                <strong>Has/Had he/she/it finished</strong>?
              </>,
            ],
            [
              <>
                With <em>have</em> as a main verb and with all other verbs
              </>,
              <>
                <strong>Do/Did I/you/we/they have</strong> enough time?
                <br />
                <strong>Does/Did he/she/it need</strong> anything?
              </>,
            ],
            [
              "With modals",
              <>
                <strong>Should I</strong> wait?
                <br />
                <strong>Could you</strong> help me?
                <br />
                <strong>Will she</strong> be here soon?
                <br />
                <strong>Might they</strong> be lost?
              </>,
            ],
            [
              <>
                With <em>who, whose, whom, what, which, where, when, why</em> and <em>how</em>
              </>,
              <>
                <strong>Who</strong> is taking the rubbish out?
                <br />
                <strong>Whose</strong> book is this?
                <br />
                <strong>To whom</strong> did you speak?
                <br />
                <strong>What</strong> is the weather like?
                <br />
                <strong>Which</strong> do you want?
                <br />
                <strong>Where</strong> did you go on holiday?
                <br />
                <strong>When</strong> is Terry starting work?
                <br />
                <strong>Why</strong> did they leave?
                <br />
                <strong>How</strong> do you spell &apos;environment&apos;?
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            With the question words <em>who</em> and <em>what</em>, whether we use <em>do</em> or
            not depends on whether the question word refers to the <strong>subject</strong> or{" "}
            <strong>object</strong> of the verb.
          </p>
          <p>
            <em>
              ✓ <strong>Subject:</strong> Who saw you? (= Someone saw you. Who?)
            </em>
          </p>
          <p>
            <em>
              ✓ <strong>Object:</strong> Who did you see? (= You saw someone. Who?)
            </em>
          </p>
          <p>
            Remember that after <em>do</em> or <em>does</em>, we use the bare infinitive.
          </p>
          <p>
            <em>
              ✓ Did you <strong>go</strong> to the talk on the environment? · ✗ Did you <s>went</s>{" "}
              to the talk on the environment?
            </em>
          </p>
          <p>
            <em>
              ✓ Does Tom <strong>want</strong> a glass of orange juice? · ✗ Does Tom <s>wants</s> a
              glass of orange juice?
            </em>
          </p>
          <p>
            Remember that the verb <em>mean</em> forms questions just like other main verbs.
          </p>
          <p>
            <em>
              ✓ What <strong>does</strong> &apos;environmental&apos; <strong>mean</strong>? · ✗ What{" "}
              <s>means &apos;environmental&apos;</s>?
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Question tags">
        <p>
          <strong>Form</strong>
        </p>
        <FormTable
          headers={["", "Example"]}
          rows={[
            [
              <>
                With <em>be</em> as a main verb
              </>,
              <>
                You <strong>are</strong> Canadian, <strong>aren&apos;t you</strong>?
                <br />
                She <strong>is</strong> beautiful, <strong>isn&apos;t she</strong>?
              </>,
            ],
            [
              "With auxiliary verbs and modals",
              <>
                You <strong>haven&apos;t</strong> lost my CD, <strong>have you</strong>?
                <br />
                We <strong>are having</strong> the lesson early tomorrow,{" "}
                <strong>aren&apos;t we</strong>?
                <br />
                People <strong>should</strong> recycle things, <strong>shouldn&apos;t they</strong>?
                <br />
                There <strong>will</strong> be lots of people there,{" "}
                <strong>won&apos;t there</strong>?
              </>,
            ],
            [
              <>
                With <em>have</em> as a main verb
              </>,
              <>
                Tom <strong>has</strong> a lovely voice, <strong>hasn&apos;t/doesn&apos;t</strong>{" "}
                he?
              </>,
            ],
            [
              "With other verbs",
              <>
                You play the guitar, <strong>don&apos;t</strong> you?
                <br />
                Frank lives in Germany now, <strong>doesn&apos;t</strong> he?
                <br />
                Your friends really enjoyed themselves at the party, <strong>
                  didn&apos;t
                </strong>{" "}
                they?
              </>,
            ],
            [
              <>
                With <em>Let&apos;s</em>
              </>,
              <>
                Let&apos;s get a DVD tonight, <strong>shall we</strong>?
              </>,
            ],
            [
              "With imperatives",
              <>
                Pass me that book, <strong>will/would/could</strong> you?
                <br />
                Don&apos;t forget tonight, <strong>will</strong> you?
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "To ask someone to agree with us (falling intonation)",
              <>
                It&apos;s really hot, <strong>isn&apos;t it?</strong> ↓
              </>,
            ],
            [
              "To check whether something is true (rising intonation)",
              <>
                You&apos;re Spanish, <strong>aren&apos;t you?</strong> ↑
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            In sentences with <em>I am</em>, we use <em>aren&apos;t I?</em> as the question tag. In
            sentences with <em>I am not</em>, we use <em>am I?</em>
          </p>
          <p>
            <em>
              ✓ I&apos;m the best student in the class, <strong>aren&apos;t I?</strong>
            </em>
          </p>
          <p>
            <em>
              ✓ I&apos;m not very tall, <strong>am I?</strong>
            </em>
          </p>
          <p>
            With <em>everyone</em>, <em>no one</em> and <em>someone</em>, we use question tags with
            a plural verb and <em>they</em>.
          </p>
          <p>
            <em>
              ✓ Everyone&apos;s going to be there, <strong>aren&apos;t they?</strong>
            </em>
          </p>
          <p>
            <em>
              ✓ No one wants to come, <strong>do they?</strong>
            </em>
          </p>
          <p>
            <em>
              ✓ Someone&apos;s been in here, <strong>haven&apos;t they?</strong>
            </em>
          </p>
          <p>
            Usually, when we have a positive verb in a sentence, we use a negative question tag.
            When we have a negative verb in a sentence, we use a positive question tag. In sentences
            with a negative word like <em>no</em>, <em>little</em>, <em>never</em>, <em>nobody</em>,{" "}
            <em>no one</em>, <em>hardly</em>, etc, we use a positive question tag.
          </p>
          <p>
            <em>
              ✓ You have got <strong>no</strong> manners, <strong>have you?</strong>
            </em>
          </p>
          <p>
            <em>
              ✓ We <strong>never</strong> enjoy our holiday, <strong>do we?</strong>
            </em>
          </p>
          <p>
            In sentences where the subject is <em>there</em>, we repeat <em>there</em> in the
            question tag.
          </p>
          <p>
            <em>
              ✓ There&apos;s no point calling Tim now, <strong>is there?</strong>
            </em>
          </p>
        </WatchOut>
        <div className="c1-us-uk">
          <strong>US vs UK Grammar</strong>
          <ul>
            <li>
              In American English, a question tag with <em>do</em> can be used after a sentence with{" "}
              <em>have got</em>. This is not usually done in British English.{" "}
              <em>
                US: They&apos;ve got a lot of money, <strong>don&apos;t they?</strong> · UK:
                They&apos;ve got a lot of money, <strong>haven&apos;t they?</strong>
              </em>
            </li>
          </ul>
        </div>
      </Rule>

      <Rule title="Indirect questions">
        <p>
          <strong>Form:</strong> introductory phrase or question + clause with normal word order
        </p>
        <p>
          <strong>Use:</strong> We use indirect questions when we want to ask questions politely.
        </p>
        <FormTable
          headers={["Some introductory phrases and questions", "Example"]}
          rows={[
            ["Can/Could you tell me ...?", <>Could you tell me what time it is?</>],
            ["Could you let me know ...?", <>Could you let me know when it starts?</>],
            ["Do you know ...?", <>Do you know who that woman is?</>],
            [
              "I wonder if you could tell me ...",
              <>I wonder if you could tell me how much this costs.</>,
            ],
            ["I wonder if you know ...", <>I wonder if you know what the starting salary is.</>],
            [
              "I would like to know ...",
              <>I would like to know what your company is going to do about it.</>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We <strong>do not</strong> use question word order in the second part of the sentence.
          </p>
          <p>
            <em>
              ✓ I would like to know when <strong>the next train to London leaves</strong>. · ✗ I
              would like to know when <s>does the next train to London leave</s>.
            </em>
          </p>
          <p>
            Some indirect questions, which begin with a question word, need a question mark at the
            end.
          </p>
          <p>
            <em>
              ✓ <strong>Could</strong> you tell me where the library is?
            </em>
          </p>
          <p>
            If a direct question is a &apos;yes/no&apos; question, the equivalent indirect question
            uses <em>if</em> or <em>whether</em>.
          </p>
          <p>
            <em>
              ✓ I wonder <strong>if/whether</strong> you have read this book.
            </em>
          </p>
        </WatchOut>
      </Rule>
    </article>
  );
}
