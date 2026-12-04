import type { ReactNode } from "react";
import "./course.css";

function WatchOut({ children }: { children: ReactNode }) {
  return (
    <aside className="c1-watch">
      <h3>Watch out!</h3>
      {children}
    </aside>
  );
}

export function Unit25Overview() {
  return (
    <article id="c1-u25-overview" className="c1-overview c1-u25-overview">
      <h2>Unit 25 · Grammar · Reporting</h2>

      <section className="c1-rule">
        <h3>Reported speech: tense changes</h3>
        <ul>
          <li>
            If the reporting verb is in the past (eg <i>said</i>), we usually have to change the
            tense of what the person actually said. The general rule is go back one tense but there
            are some exceptions.
          </li>
          <li>There is no tense change with past perfect simple and continuous.</li>
        </ul>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <thead>
              <tr>
                <th scope="col">Direct speech</th>
                <th scope="col">Reported speech</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>present simple:</strong>{" "}
                  <em>
                    Sam <strong>doesn&apos;t play</strong> hockey very often.
                  </em>
                </td>
                <td>
                  <strong>past simple:</strong>{" "}
                  <em>
                    Fiona said that Sam <strong>didn&apos;t play</strong> hockey very often.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>present continuous:</strong>{" "}
                  <em>
                    I&apos;m <strong>winning</strong>!
                  </em>
                </td>
                <td>
                  <strong>past continuous:</strong>{" "}
                  <em>
                    Carol shouted to us that she <strong>was winning</strong>.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>present perfect simple:</strong>{" "}
                  <em>
                    I&apos;ve never <strong>been given</strong> a trophy before!
                  </em>
                </td>
                <td>
                  <strong>past perfect simple:</strong>{" "}
                  <em>
                    Paul said that he&apos;d never <strong>been given</strong> a trophy before.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>present perfect continuous:</strong>{" "}
                  <em>
                    They&apos;ve <strong>been playing</strong> for four hours.
                  </em>
                </td>
                <td>
                  <strong>past perfect continuous:</strong>{" "}
                  <em>
                    She told us that they&apos;d <strong>been playing</strong> for four hours.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>past simple:</strong>{" "}
                  <em>
                    We <strong>lost</strong> the match.
                  </em>
                </td>
                <td>
                  <strong>past perfect simple:</strong>{" "}
                  <em>
                    Finally he told us that they <strong>had lost</strong> the match.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>past continuous:</strong>{" "}
                  <em>
                    We <strong>were winning</strong> until half-time.
                  </em>
                </td>
                <td>
                  <strong>past perfect continuous:</strong>{" "}
                  <em>
                    She said they <strong>had been winning</strong> until half-time.
                  </em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WatchOut>
          <ul>
            <li>
              When something is still true, we can change tense but we don&apos;t have to.
              <br />
              <em>
                ✓ The article said that fishing <strong>is/was</strong> the most popular sport in
                Britain.
              </em>
            </li>
            <li>
              When we are reporting a scientific or historical fact, we don&apos;t usually change
              tense.
              <br />
              <em>
                ✓ Alan told me that Queen Victoria <strong>hated</strong> Gladstone, the Prime
                Minister.
              </em>
            </li>
            <li>
              Although we can usually leave out <i>that</i> (Alan told me (that) Queen Victoria …),
              we cannot leave out <i>that</i> after the verbs <i>reply</i> and <i>shout</i>.
              <br />
              <em>
                ✓ I <strong>replied that</strong> going swimming in such cold water was a ridiculous
                idea.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Reported speech: modal and semi-modal changes</h3>
        <ul>
          <li>
            If the reporting verb is in the past (eg <i>said</i>), we sometimes have to change
            modals and semi-modals.
          </li>
          <li>
            <i>Could</i>, <i>would</i>, <i>should</i>, <i>ought to</i>, <i>had better</i> and{" "}
            <i>need</i> do not change.
            <br />
            <em>
              ✓ &apos;I could swim when I was three,&apos; said Lizzie. → Lizzie said that she could
              swim when she was three.
            </em>
          </li>
        </ul>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <thead>
              <tr>
                <th scope="col">Direct speech</th>
                <th scope="col">Reported speech</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <i>will/shall</i>
                </td>
                <td>
                  <i>would</i>
                </td>
              </tr>
              <tr>
                <td>
                  <i>can</i>
                </td>
                <td>
                  <i>could</i>
                </td>
              </tr>
              <tr>
                <td>
                  <i>must</i>
                </td>
                <td>
                  <i>must</i>, <i>had to</i>, <i>be to</i>, <i>should</i>
                </td>
              </tr>
              <tr>
                <td>
                  <i>have to</i>
                </td>
                <td>
                  <i>had to</i>
                </td>
              </tr>
              <tr>
                <td>
                  <i>don&apos;t/doesn&apos;t have to</i>
                </td>
                <td>
                  <i>didn&apos;t have to</i>
                </td>
              </tr>
              <tr>
                <td>
                  <i>mustn&apos;t</i>
                </td>
                <td>
                  <i>mustn&apos;t</i>, <i>be not to</i>, <i>shouldn&apos;t</i>
                </td>
              </tr>
              <tr>
                <td>
                  <i>may</i>
                </td>
                <td>
                  <i>might</i>
                </td>
              </tr>
              <tr>
                <td>
                  <i>am/is/are going to</i>
                </td>
                <td>
                  <i>was/were going to</i>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WatchOut>
          <ul>
            <li>
              When we are expressing obligation, <i>must</i> in direct speech usually changes to{" "}
              <i>had to</i>, <i>be to</i> or <i>should</i> in reported speech.
              <br />
              <em>
                ✓ &apos;You must do what the referee tells you,&apos; said the coach. → The coach
                said that we <strong>had to / were to / should</strong> do what the referee told us.
              </em>
            </li>
            <li>
              When we are expressing obligation, <i>mustn&apos;t</i> can become <i>mustn&apos;t</i>,{" "}
              <i>be not to</i> or <i>shouldn&apos;t</i>.
              <br />
              <em>
                ✓ &apos;You mustn&apos;t cheat under any circumstances!&apos; → We were told that we{" "}
                <strong>mustn&apos;t / were not to / shouldn&apos;t</strong> cheat under any
                circumstances.
              </em>
            </li>
            <li>
              <i>Must</i> doesn&apos;t usually change to <i>had to</i> or <i>should</i> when we are
              expressing probability.
              <br />
              <em>
                ✓ &apos;It must have felt wonderful when they won!&apos; said Dave. → Dave said that
                it <strong>must</strong> have felt wonderful when they won.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Reported speech: pronoun and determiner changes</h3>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <thead>
              <tr>
                <th scope="col">Direct speech</th>
                <th scope="col">Reported speech</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>my:</strong>{" "}
                  <em>
                    It&apos;s <strong>my</strong> turn.
                  </em>
                </td>
                <td>
                  <strong>his/her:</strong>{" "}
                  <em>
                    Eddie pointed out that it was <strong>his</strong> turn.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>this/that + noun:</strong>{" "}
                  <em>
                    I bought <strong>this</strong> fishing rod yesterday.
                  </em>
                </td>
                <td>
                  <strong>the/that:</strong>{" "}
                  <em>
                    Linda said she&apos;d bought <strong>the</strong> fishing rod the day before.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>this/that + verb:</strong>{" "}
                  <em>
                    <strong>This</strong> is a great game!
                  </em>
                </td>
                <td>
                  <strong>it/that:</strong>{" "}
                  <em>
                    Tony said <strong>it</strong> was a great game.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>these/those + noun:</strong>{" "}
                  <em>
                    Look at <strong>these</strong> baseball gloves!
                  </em>
                </td>
                <td>
                  <strong>the/those:</strong>{" "}
                  <em>
                    Alison told us to look at <strong>the</strong> baseball gloves.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>these/those + verb:</strong>{" "}
                  <em>
                    <strong>These</strong> are the best baseball gloves I&apos;ve ever seen.
                  </em>
                </td>
                <td>
                  <strong>they:</strong>{" "}
                  <em>
                    She said <strong>they</strong> were the best baseball gloves she&apos;d ever
                    seen.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>verb + these/those (without an object):</strong>{" "}
                  <em>
                    I&apos;ve had <strong>these</strong> for years.
                  </em>
                </td>
                <td>
                  <strong>them:</strong>{" "}
                  <em>
                    She said she&apos;d had <strong>them</strong> for years.
                  </em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WatchOut>
          <ul>
            <li>
              We do not need to change time words/phrases when the information is still true at the
              moment of speaking/writing.
              <br />
              <em>
                ✓ &apos;I&apos;ll see you at the match next week,&apos; said Dave. → Dave told us
                he&apos;d see us at the match next week.
              </em>
            </li>
            <li>
              In narratives, writers often use direct speech time words and phrases for dramatic
              effect.
              <br />
              <em>
                ✓ Carlo turned to Fraser and said that, <strong>here, now</strong>, they would
                decide who the champion was once and for all.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Reported speech: time and place changes</h3>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <thead>
              <tr>
                <th scope="col">Direct speech</th>
                <th scope="col">Reported speech</th>
                <th scope="col">Direct speech</th>
                <th scope="col">Reported speech</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <i>here</i>
                </td>
                <td>
                  <i>there</i>
                </td>
                <td>
                  <i>now, at the moment</i>
                </td>
                <td>
                  <i>then, at that moment</i>
                </td>
              </tr>
              <tr>
                <td>
                  <i>tomorrow</i>
                </td>
                <td>
                  <i>the following/next day, the day after</i>
                </td>
                <td>
                  <i>next week/year/etc</i>
                </td>
                <td>
                  <i>the following/next week, the week after</i>
                </td>
              </tr>
              <tr>
                <td>
                  <i>tonight</i>
                </td>
                <td>
                  <i>that night</i>
                </td>
                <td>
                  <i>last week/year/etc</i>
                </td>
                <td>
                  <i>the week before, the previous week</i>
                </td>
              </tr>
              <tr>
                <td>
                  <i>yesterday</i>
                </td>
                <td>
                  <i>the day before, the previous day</i>
                </td>
                <td>
                  <i>ago</i>
                </td>
                <td>
                  <i>before, previously, earlier</i>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="c1-rule">
        <h3>Reported questions</h3>
        <ul>
          <li>
            With reported questions, we make the same changes regarding tense, pronoun and time and
            place word/phrases as we do with reported speech.
          </li>
          <li>In reported questions we don&apos;t use the question form or question marks.</li>
        </ul>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <thead>
              <tr>
                <th scope="col">Direct speech</th>
                <th scope="col">Reported speech</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" colSpan={2}>
                  Questions beginning with the verbs <i>have</i>, <i>do</i>, <i>be</i> and modals
                </th>
              </tr>
              <tr>
                <td>
                  <em>&apos;Do you want to play Monopoly?&apos; asked Cheryl.</em>
                </td>
                <td>
                  <em>
                    Cheryl asked <strong>if/whether we wanted</strong> to play Monopoly.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row" colSpan={2}>
                  Questions with <i>what</i>, <i>who</i>, <i>which</i>, <i>when</i>, <i>where</i>,{" "}
                  <i>why</i> and <i>how</i>
                </th>
              </tr>
              <tr>
                <td>
                  <em>&apos;What time did the match start?&apos; asked Jimmy.</em>
                </td>
                <td>
                  <em>
                    Jimmy asked Andrea <strong>what time the match had started</strong>.
                  </em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WatchOut>
          <p>The structure question word + infinitive is very common with reported questions.</p>
          <p>
            <em>
              ✓ She asked me <strong>how to tune</strong> a piano.
              <br />✓ He asked me <strong>what to do</strong>.
            </em>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Reported commands and requests</h3>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <thead>
              <tr>
                <th scope="col" />
                <th scope="col">Direct speech</th>
                <th scope="col">Reported speech</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Commands</th>
                <td>
                  <em>&apos;Put the cricket bats away!&apos; said Alex.</em>
                  <br />
                  <span>
                    <i>tell / command / order / instruct</i> + sb + full infinitive
                  </span>
                </td>
                <td>
                  <em>
                    Alex <strong>told me to put</strong> the cricket bats away.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">Requests</th>
                <td>
                  <em>&apos;Would you put the cricket bats away?&apos; asked Alex.</em>
                  <br />
                  <span>
                    <i>ask</i> + sb + full infinitive
                  </span>
                </td>
                <td>
                  <em>
                    Alex <strong>asked me to put</strong> the cricket bats away.
                  </em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="c1-rule">
        <h3>Reporting verbs</h3>
        <p>
          Different reporting verbs take different grammatical patterns. Some verbs can take more
          than one pattern, eg <i>deny doing</i>, <i>deny sth</i>, <i>deny (that) …</i>.
        </p>
        <p>
          Common reporting verbs include:{" "}
          <i>
            accuse, agree, apologise, ask, beg, claim, command, cry, deny, explain, instruct, order,
            promise, refuse, reply, respond, say, shout, state, suggest, tell, whisper
          </i>
        </p>
      </section>
    </article>
  );
}
