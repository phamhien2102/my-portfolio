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

export function Unit9Overview() {
  return (
    <article id="c1-u9-overview" className="c1-overview c1-u9-overview">
      <h2>Unit 9 · Grammar · Modals and semi-modals</h2>

      <section className="c1-rule">
        <ul>
          <li>
            The nine main modals (<i>will</i>, <i>would</i>, <i>can</i>, <i>could</i>, <i>may</i>,{" "}
            <i>might</i>, <i>shall</i>, <i>should</i>, <i>must</i>) have only one form (ie they do
            not change tense or person) and are followed by a simple or continuous bare infinitive
            (eg <i>could</i> + <i>do</i>, <i>be doing</i>, <i>have done</i>, <i>have been doing</i>
            ). They can also be followed by a bare infinitive in the passive (eg <i>could</i> +{" "}
            <i>be done</i>, <i>have been done</i>).
          </li>
          <li>
            Semi-modals have similar meanings to modals. They include: <i>need (to)</i>,{" "}
            <i>ought to</i>, <i>had better</i> and <i>have (got) to</i>.
          </li>
          <li>
            Some semi-modals, such as <i>had better</i>, do not change tense or person. Others, such
            as <i>have (got) to</i>, do.
          </li>
          <li>
            Some semi-modals can be used in combination with modals, producing phrases such as{" "}
            <i>might have to</i>.
          </li>
        </ul>
      </section>

      <section className="c1-rule">
        <h3>Ability</h3>
        <table className="d1-grammar-table c1-detail-table">
          <thead>
            <tr>
              <th scope="col" colSpan={2}>
                Use
              </th>
              <th scope="col">Modal / form</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th rowSpan={4} scope="rowgroup">
                Real ability
              </th>
              <th scope="row">Current or general ability</th>
              <td>
                <i>can</i>, <i>can&apos;t</i>
              </td>
              <td>
                <em>
                  You <strong>can&apos;t</strong> really <strong>speak</strong> seven languages
                  fluently, <strong>can</strong> you?
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">Past ability</th>
              <td>
                <i>could</i>, <i>couldn&apos;t</i>
              </td>
              <td>
                <em>
                  There&apos;s no way you <strong>could read</strong> when you were two!
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">
                Decisions made now about
                <br />
                future ability
              </th>
              <td>
                <i>can</i>, <i>can&apos;t</i>, <i>could</i>, <i>couldn&apos;t</i>
              </td>
              <td>
                <em>
                  I <strong>can get</strong> you a paper when I go to the shop, if you like.
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">Future ability</th>
              <td>
                <i>will/won&apos;t be able to</i>
              </td>
              <td>
                <em>
                  One day, maybe, all adults <strong>will be able to read</strong> and write.
                </em>
              </td>
            </tr>
            <tr>
              <th rowSpan={3} scope="rowgroup">
                Hypothetical ability
              </th>
              <th scope="row">
                Current or general
                <br />
                hypothetical ability
              </th>
              <td>
                <i>could</i>, <i>couldn&apos;t</i>
              </td>
              <td>
                <em>
                  I <strong>couldn&apos;t go</strong> on a quiz show. I&apos;d be too scared!
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">Future hypothetical ability</th>
              <td>
                <i>could</i>, <i>couldn&apos;t</i>
              </td>
              <td>
                <em>
                  I <strong>could go</strong> with them to the cinema tomorrow but I won&apos;t
                  because I&apos;ve already seen the film.
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">Past hypothetical ability</th>
              <td>
                <i>could have</i>, <i>couldn&apos;t have</i>
              </td>
              <td>
                <em>
                  They <strong>could have asked</strong> the Prime Minister much more searching
                  questions. I wonder why they didn&apos;t.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              The full negative form of modals is written as two words, eg <i>could not</i>. The
              exception is <i>cannot</i>, which is one word.
            </li>
            <li>
              <i>Can</i> and <i>could</i> cannot be used as infinitives. We can use{" "}
              <i>to be able to</i> instead.
              <br />
              <em>
                ✓ I&apos;d love <strong>to be able to</strong> come with you to the cinema tomorrow
                but I just can&apos;t.
              </em>
            </li>
            <li>
              We don&apos;t usually use <i>could</i> for past ability on one occasion. We use{" "}
              <i>was/were able to</i>, <i>managed</i> or <i>succeeded</i>, etc.
              <br />
              <em>
                ✓ Luckily, she <strong>was able to</strong> finish the article in time.
              </em>
              <br />
              However, with verbs such as <i>see</i>, <i>hear</i>, <i>feel</i>, etc we can use{" "}
              <i>could</i> for past ability on one occasion.
              <br />
              <em>
                ✓ I <strong>could see</strong> that she was tired.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Permission</h3>
        <table className="d1-grammar-table c1-detail-table">
          <thead>
            <tr>
              <th scope="col">Use</th>
              <th scope="col">Modal / form</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Asking for permission</th>
              <td>
                <i>may</i>, <i>could</i>, <i>couldn&apos;t</i>, <i>can</i>, <i>can&apos;t</i>
              </td>
              <td>
                <em>
                  <strong>Can</strong> I <strong>finish</strong> watching this before I go to bed?
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">Giving/refusing permission</th>
              <td>
                <i>may</i>, <i>may not</i>, <i>could</i>, <i>couldn&apos;t</i>, <i>can</i>,{" "}
                <i>can&apos;t</i>
              </td>
              <td>
                <em>
                  No, you <strong>can&apos;t</strong>.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              <i>May</i> is more polite and formal than <i>could</i>, and <i>could</i> is more
              polite and formal than <i>can</i>.
            </li>
            <li>
              We don&apos;t usually use modals to talk about past permission. We can use{" "}
              <i>was/were allowed to</i>.
              <br />
              <em>
                ✓ We <strong>were allowed to</strong> buy one comic each.
              </em>
            </li>
            <li>
              However, we do use <i>could</i> to talk about past permission in reported speech. (see
              Unit 25 for more information)
              <br />
              <em>
                ✓ Mum said we <strong>could buy</strong> one comic each.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Asking for and giving advice</h3>
        <table className="d1-grammar-table c1-detail-table">
          <thead>
            <tr>
              <th scope="col">Use</th>
              <th scope="col">Modal / form</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Asking for and giving advice</th>
              <td>
                <i>should</i>, <i>shouldn&apos;t</i>, <i>ought to</i>, <i>oughtn&apos;t to</i>,{" "}
                <i>had better</i>
              </td>
              <td>
                <em>
                  You <strong>should try</strong> to get that poem published.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              We can only use <i>hadn&apos;t better</i> in questions.
              <br />
              <em>
                ✓ <strong>Hadn&apos;t</strong> you <strong>better check</strong> that these facts
                are actually true?
              </em>
            </li>
            <li>
              We can also use <i>might/may as well</i> to give advice and make suggestions. This
              suggests that, although the suggestion is not perfect, there is no better option.
              <br />
              <em>
                ✓ We <strong>may as well watch</strong> this as there&apos;s nothing else on.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Criticism</h3>
        <table className="d1-grammar-table c1-detail-table">
          <thead>
            <tr>
              <th scope="col">Use</th>
              <th scope="col">Modal / form</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Criticising past behaviour</th>
              <td>
                <i>should have</i>, <i>shouldn&apos;t have</i>, <i>ought to have</i>,{" "}
                <i>oughtn&apos;t to have</i>
              </td>
              <td>
                <em>
                  You <strong>shouldn&apos;t have spoken</strong> to Mrs Todd like that.
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">
                Expressing annoyance at past
                <br />
                behaviour
              </th>
              <td>
                <i>could have</i>, <i>might have</i>
              </td>
              <td>
                <em>
                  You <strong>could/might have told</strong> me you were going to be late!
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">Criticising general behaviour</th>
              <td>
                <i>will</i>
              </td>
              <td>
                <em>
                  He <strong>will</strong> slam the door every time he goes out.
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">
                Criticising a specific example of
                <br />
                someone&apos;s general behaviour
              </th>
              <td>
                <i>would</i>
              </td>
              <td>
                <em>
                  You <strong>would</strong> take the car just when I wanted to go out.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <p>
            We can also use <i>might as well</i> to suggest criticism.
            <br />
            <em>
              ✓ I <strong>might as well</strong> be dead for all you care.
            </em>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Obligation</h3>
        <table className="d1-grammar-table c1-detail-table">
          <thead>
            <tr>
              <th scope="col">Use</th>
              <th scope="col">Modal / form</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Current or general obligation</th>
              <td>
                <i>must</i>, <i>mustn&apos;t</i>, <i>have (got) to</i>, <i>need (to)</i>
              </td>
              <td>
                <em>
                  You <strong>have to be</strong> a good communicator to be a press spokesperson.
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">
                A lack of current or general
                <br />
                obligation
              </th>
              <td>
                <i>don&apos;t have to</i>, <i>haven&apos;t got to</i>, <i>needn&apos;t</i>,{" "}
                <i>don&apos;t need (to)</i>
              </td>
              <td>
                <em>
                  You <strong>don&apos;t</strong> always <strong>need to have</strong> a degree to
                  become a journalist.
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">Future obligation</th>
              <td>
                <i>will have to</i>, <i>must</i>, <i>mustn&apos;t</i>, <i>have (got) to</i>,{" "}
                <i>(will) need (to)</i>
              </td>
              <td>
                <em>
                  You&apos;<strong>ll have to do</strong> quite a lot of research before you write
                  this report.
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">A lack of future obligation</th>
              <td>
                <i>don&apos;t/won&apos;t have to</i>, <i>haven&apos;t got to</i>,{" "}
                <i>needn&apos;t</i>, <i>don&apos;t/won&apos;t need (to)</i>
              </td>
              <td>
                <em>
                  I&apos;m glad we <strong>won&apos;t have to write</strong> any more essays on this
                  course.
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">Past obligation</th>
              <td>
                <i>had to</i>, <i>needed (to)</i>
              </td>
              <td>
                <em>
                  We <strong>had to come up with</strong> three questions each.
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">A lack of past obligation</th>
              <td>
                <i>didn&apos;t have to</i>, <i>didn&apos;t need (to)</i>, <i>needn&apos;t have</i>
              </td>
              <td>
                <em>
                  In the past, politicians <strong>didn&apos;t have to deal</strong> with being in a
                  24-hour media spotlight.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              We are more likely to use <i>must</i> for personal obligation (making our own decision
              about what we must do) and <i>have to</i> for external obligation (someone else making
              a decision about what we must do).
            </li>
            <li>
              Using <i>must</i> for questions is extremely formal. We usually use <i>have to</i>.
              <br />
              <em>
                ✓ Do you <strong>have to</strong> have a degree to be a journalist?
              </em>
            </li>
            <li>
              <i>Mustn&apos;t</i> is used for prohibition. <i>Don&apos;t have to</i> is used for a
              lack of obligation.
            </li>
            <li>
              We can use <i>didn&apos;t have to</i> and <i>didn&apos;t need to</i> for things that
              we did or didn&apos;t actually do. However, we only use <i>needn&apos;t have done</i>{" "}
              for things that we actually did but weren&apos;t obliged to do.
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Degrees of certainty</h3>
        <table className="d1-grammar-table c1-detail-table">
          <thead>
            <tr>
              <th scope="col">Use</th>
              <th scope="col">Modal / form</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                Certainty (or near certainty) about
                <br />
                now, the future or generally
              </th>
              <td>
                <i>will</i>, <i>would</i>, <i>must</i>, <i>can</i>, <i>can&apos;t</i>, <i>could</i>,{" "}
                <i>couldn&apos;t</i>
              </td>
              <td>
                <em>
                  &apos;There&apos;s someone at the door.&apos;
                  <br />
                  &apos;That&apos;<strong>ll be</strong> the postman.&apos;
                  <br />
                  &apos;It <strong>can&apos;t be</strong>. He&apos;s already been.&apos;
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">
                Certainty (or near certainty)
                <br />
                about the past
              </th>
              <td>
                <i>will have</i>, <i>won&apos;t have</i>, <i>would have</i>,{" "}
                <i>wouldn&apos;t have</i>, <i>must have</i>, <i>can&apos;t have</i>,{" "}
                <i>couldn&apos;t have</i>
              </td>
              <td>
                <em>
                  &apos;They <strong>won&apos;t have heard</strong> the news, will they?&apos;
                  <br />
                  &apos;They <strong>must have heard</strong> by now, surely.&apos;
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">
                Probability about now, the future
                <br />
                or generally
              </th>
              <td>
                <i>should</i>, <i>shouldn&apos;t</i>, <i>ought to</i>, <i>oughtn&apos;t to</i>,{" "}
                <i>may/might well (not)</i>, <i>could well</i>, <i>might easily</i>
              </td>
              <td>
                <em>
                  &apos;The weather <strong>should be</strong> good tomorrow, shouldn&apos;t
                  it?&apos;
                  <br />
                  &apos;Actually, the forecast said it <strong>may well rain</strong>.&apos;
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">Probability about the past</th>
              <td>
                <i>should have</i>, <i>shouldn&apos;t have</i>, <i>ought to have</i>,{" "}
                <i>oughtn&apos;t to have</i>, <i>may/might well (not) have</i>,{" "}
                <i>might easily (not) have</i>
              </td>
              <td>
                <em>
                  &apos;Jan <strong>should have finished</strong> writing her article by now,
                  shouldn&apos;t she?&apos;
                  <br />
                  &apos;She <strong>may well have done</strong>, but I haven&apos;t seen it
                  yet.&apos;
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">
                Possibility about now, the future or
                <br />
                generally
              </th>
              <td>
                <i>could</i>, <i>may (not)</i>, <i>might</i>, <i>mightn&apos;t</i>,{" "}
                <i>may/might/could just</i>
              </td>
              <td>
                <em>
                  I <strong>might (just) have</strong> time to get to the library before it closes.
                </em>
              </td>
            </tr>
            <tr>
              <th scope="row">Possibility about the real past</th>
              <td>
                <i>could have</i>, <i>may (not) have</i>, <i>might have</i>,{" "}
                <i>mightn&apos;t have</i>
              </td>
              <td>
                <em>
                  Jim <strong>might not have checked</strong> his e-mail yet.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <p>
            <i>should</i> and <i>should have</i> can be used in <i>that</i> clauses after words
            expressing importance and reactions.
            <br />
            <em>
              ✓ It&apos;s strange that you <strong>should</strong> say that.
              <br />✓ Was it necessary that Alan <strong>should have been invited</strong> to the
              meeting?
            </em>
          </p>
        </WatchOut>
      </section>
    </article>
  );
}
