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

export function Unit11Overview() {
  return (
    <article id="c1-u11-overview" className="c1-overview c1-u11-overview">
      <h2>Unit 11 · Grammar · Conditionals</h2>

      <section className="c1-rule">
        <h3>
          Zero conditional (<i>if/when/whenever</i> + present tense, present tense)
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>General or scientific facts and definitions</th>
              <td>
                <em>
                  If you <strong>burn</strong> fossil fuels, carbon dioxide{" "}
                  <strong>is produced</strong>.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>
          First conditional (<i>if</i> + present tense, <i>will</i> + bare infinitive / imperative)
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>
                Real conditions in the present or future and their results in the present or future
              </th>
              <td>
                <em>
                  If we <strong>continue</strong> to pollute our planet, future generations{" "}
                  <strong>will suffer</strong>.
                </em>
              </td>
            </tr>
            <tr>
              <th>To give conditional instructions</th>
              <td>
                <em>
                  If the people from Greenpeace <strong>call</strong>, <strong>tell</strong> them
                  I&apos;ll call them back later.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <p>
            Other modals and semi-modals can be used instead of <i>will</i> in the result clause in
            first conditionals. These include <i>be going to</i>, <i>can</i>, <i>could</i>,{" "}
            <i>may</i>, <i>might</i>, <i>shall</i>, <i>should</i>, <i>have to</i> and{" "}
            <i>ought to</i>.
          </p>
          <p>
            <em>
              ✓ We <strong>might</strong> prevent disaster if we change the way we live now.
            </em>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>
          Second conditional (<i>if</i> + past simple / past continuous, <i>would</i> + bare
          infinitive)
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>
                Hypothetical conditions in the present or future and their hypothetical results in
                the present or future
              </th>
              <td>
                <em>
                  What <strong>would</strong> the local government <strong>do</strong> if there{" "}
                  <strong>was</strong> an earthquake in the area?
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <p>
            Other modals can be used instead of <i>would</i> in the result clause in second
            conditionals. These include <i>might</i> and <i>could</i>.
          </p>
          <p>
            <em>
              ✓ If the weather was better, we <strong>could</strong> have a picnic.
            </em>
          </p>
        </WatchOut>
        <section className="c1-us-uk">
          <h3>US vs UK Grammar</h3>
          <ul>
            <li>
              In British English, we can use both <i>was</i> and <i>were</i> after <i>if</i> with
              first and third person singular. <i>Were</i> is more common in a formal style. In
              American English, it is usual to use <i>were</i>.
              <p>
                UK:{" "}
                <em>
                  If I <strong>was/were</strong> a gambler, I&apos;d put money on Jim being late.
                </em>
              </p>
              <p>
                US:{" "}
                <em>
                  If I <strong>were</strong> a gambler, I&apos;d put money on Jim being late.
                </em>
              </p>
            </li>
            <li>
              In both British and American English, <i>were</i> is usually used in the phrase{" "}
              <i>If I were you, …</i>.
            </li>
          </ul>
        </section>
      </section>

      <section className="c1-rule">
        <h3>
          Third conditional (<i>if</i> + past perfect, <i>would have</i> + past participle)
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>Hypothetical conditions in the past and their results in the past</th>
              <td>
                <em>
                  A lot more people <strong>would have been trapped</strong> by the flood if there{" "}
                  <strong>hadn&apos;t been</strong> a warning.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <p>
            Other modals can be used instead of <i>would</i> in the result clause in third
            conditionals. These include <i>might</i>, <i>could</i> and <i>should</i>.
          </p>
          <p>
            <em>
              ✓ If you hadn&apos;t had a lot of luck, you <strong>could have lost</strong> all your
              money.
            </em>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Mixed conditionals</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>Hypothetical conditions in the past and their results in the present</th>
              <td>
                <em>
                  You <strong>might not be</strong> in so much trouble if you{" "}
                  <strong>hadn&apos;t started</strong> gambling.
                </em>
              </td>
            </tr>
            <tr>
              <th>Hypothetical conditions in the present and their results in the past</th>
              <td>
                <em>
                  If I <strong>were</strong> you, I <strong>would have made</strong> Paula buy her
                  own lottery ticket.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>Inverted conditionals</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>
                More formal form of the first conditional
                <br />
                (with <i>should</i>)
              </th>
              <td>
                <em>
                  <strong>Should</strong> the drought continue, many people will be forced to leave
                  their villages.
                </em>
                <br />
                (= If the drought should continue … / If the drought continues …)
              </td>
            </tr>
            <tr>
              <th>More formal form of the second conditional</th>
              <td>
                <em>
                  <strong>Were</strong> we to stop using fossil fuels tomorrow, it would still take
                  decades for the planet to recover.
                </em>
                <br />
                (= If we were to stop … / If we stopped …)
              </td>
            </tr>
            <tr>
              <th>More formal form of the third conditional</th>
              <td>
                <em>
                  <strong>Had</strong> Charles Darwin not visited the Galapagos Islands, he might
                  never have developed his theory of evolution.
                </em>
                <br />
                (= If Charles Darwin hadn&apos;t visited …)
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              When the verb to be inverted is negative, we put <i>not</i> after the subject.
              <br />
              <em>
                ✓ Had we <strong>not</strong> attended the meeting, we would have had no idea of the
                council&apos;s plans.
              </em>
            </li>
            <li>
              When the <i>if</i> clause comes before the result clause, we usually separate the two
              clauses with a comma. When the result clause comes first, we do not use a comma.
              <br />
              <em>
                ✓ If you share a car to work, you can save on energy.
                <br />✓ You can save on energy if you share a car to work.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Other conditional structures</h3>
        <table className="d1-grammar-table c1-detail-table">
          <tbody>
            <tr>
              <th>
                <i>As/so long as</i>
              </th>
              <td>
                <em>
                  We&apos;ll go up to the mountains this weekend <strong>as long as</strong> the
                  weather&apos;s okay.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>Provided/Providing (that)</i>
              </th>
              <td>
                <em>
                  You can have a pet <strong>provided that</strong> you promise to look after it
                  properly.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>On condition (that)</i>
              </th>
              <td>
                <em>
                  Applications for membership are accepted <strong>on condition that</strong>{" "}
                  applicants are over 18.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>Suppose/Supposing</i>
              </th>
              <td>
                <em>
                  <strong>Supposing</strong> the price of oil tripled tomorrow. What do you think
                  would happen?
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>If it wasn&apos;t/weren&apos;t for</i> + noun
              </th>
              <td>
                <em>
                  I think I&apos;d be quite lonely{" "}
                  <strong>if it wasn&apos;t/weren&apos;t for</strong> my dog, Buster.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>Were it not for</i> + noun
              </th>
              <td>
                <em>
                  <strong>Were it not for</strong> my dog, Buster, I think I&apos;d be quite lonely.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>But for</i> + noun
              </th>
              <td>
                <em>
                  <strong>But for</strong> your help, I wouldn&apos;t have been able to quit
                  gambling.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>If it hadn&apos;t been for</i> + noun
              </th>
              <td>
                <em>
                  <strong>If it hadn&apos;t been for</strong> your help, I wouldn&apos;t have been
                  able to quit gambling.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>Had it not been for</i> + noun
              </th>
              <td>
                <em>
                  <strong>Had it not been for</strong> your help, I wouldn&apos;t have been able to
                  quit gambling.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>If … (should) happen to</i>
              </th>
              <td>
                <em>
                  <strong>If you (should) happen to</strong> see Davina, ask her whether she would
                  look after the cats this weekend.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>If … should</i>
              </th>
              <td>
                <em>
                  <strong>If you should</strong> see Davina, ask her whether she would look after
                  the cats this weekend.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>If … happened to</i>
              </th>
              <td>
                <em>
                  <strong>If you happened to</strong> see someone drop litter in the street, what
                  would you do?
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>If … were to</i>
              </th>
              <td>
                <em>
                  Do you think it would reduce pollution if the government <strong>were to</strong>{" "}
                  introduce a new tax on petrol?
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>If so/not</i>
              </th>
              <td>
                <em>
                  Are you concerned about the environment? <strong>If so</strong>, you might be
                  interested in joining Greenpeace.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>Otherwise</i>
              </th>
              <td>
                <em>
                  You should have your air conditioner serviced, <strong>otherwise</strong>{" "}
                  you&apos;ll waste a lot of energy.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>Unless</i>
              </th>
              <td>
                <em>
                  <strong>Unless</strong> governments act now, the environment is really going to
                  suffer.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>In case of</i> + noun
              </th>
              <td>
                <em>
                  <strong>In case of</strong> fire, leave the building by the nearest emergency
                  exit.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>In case</i>
              </th>
              <td>
                <em>
                  Take a coat with you <strong>in case</strong> the weather gets worse.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>
          Other uses of <i>if</i>
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>To mean &apos;if it is true that&apos;</th>
              <td>
                <em>
                  <strong>If you were at the meeting</strong>, why didn&apos;t you raise the issue
                  of recycling?
                </em>
              </td>
            </tr>
            <tr>
              <th>To mean &apos;if you are willing to&apos;</th>
              <td>
                <em>
                  <strong>If you&apos;ll follow me</strong>, I&apos;ll show you into the park
                  manager&apos;s office.
                </em>
              </td>
            </tr>
            <tr>
              <th>To mean &apos;I&apos;m saying this in case&apos;</th>
              <td>
                <em>
                  <strong>If you like zoos</strong>, the one in Singapore is fantastic.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </article>
  );
}
