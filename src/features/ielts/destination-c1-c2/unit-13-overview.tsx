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

export function Unit13Overview() {
  return (
    <article id="c1-u13-overview" className="c1-overview c1-u13-overview">
      <h2>Unit 13 · Grammar · Unreal time</h2>

      <section className="c1-rule">
        <ul>
          <li>
            Sometimes we use the past simple and continuous to refer to the present, the future or a
            general situation.
          </li>
          <li>
            Sometimes we use the past perfect simple and continuous to refer to a hypothetical past
            that didn&apos;t actually happen.
          </li>
        </ul>
        <WatchOut>
          <p>
            For all of the situations below with the past simple and past continuous, with the verb{" "}
            <i>to be</i> after <i>I</i> and <i>he/she/it</i>, there is a choice of <i>was</i> or{" "}
            <i>were</i>.
          </p>
          <p>
            <em>
              ✓ I wish I <strong>was</strong> rich.
              <br />✓ I wish I <strong>were</strong> rich.
            </em>
          </p>
          <p>
            Both <i>was</i> and <i>were</i> are common in informal English but <i>were</i> is
            sometimes more appropriate in formal, written English and is always used in the phrase{" "}
            <i>If I were you …</i>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Conditionals</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>
                For hypothetical and unlikely current, future or general conditions
                <br />
                (see Unit 11 for more information)
              </th>
              <td>
                <em>
                  I wouldn&apos;t accept a job unless I <strong>was</strong> absolutely sure what
                  the salary was.
                  <br />
                  If you <strong>were travelling</strong> to Russia, would you get roubles before
                  you left or when you arrived?
                </em>
              </td>
            </tr>
            <tr>
              <th>
                For hypothetical past conditions
                <br />
                (see Unit 11 for more information)
              </th>
              <td>
                <em>
                  If I <strong>had known</strong>, I would have taken some dollars with me.
                  <br />
                  If I <strong>had been running</strong> the bank, I would have given you an
                  overdraft!
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>
          <i>imagine</i> / <i>what if</i> / <i>suppose</i> / <i>supposing</i>
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>To consider hypothetical or unlikely current, future or general situations</th>
              <td>
                <em>
                  Supposing you <strong>were given</strong> ten million euros, what would you spend
                  it on?
                  <br />
                  What if you <strong>were walking</strong> down the street and you suddenly found a
                  wallet? Would you hand it in?
                </em>
              </td>
            </tr>
            <tr>
              <th>To consider hypothetical or unlikely past situations</th>
              <td>
                <em>
                  Suppose you <strong>had won</strong> the lottery last night. What would you have
                  done?
                  <br />
                  Imagine you&apos;<strong>d been working</strong> there for 40 years. What kind of
                  pension would you have got?
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <p>
            We can also use a present tense instead of past simple or past continuous after these
            words and phrases. This indicates that the situation is more likely to happen.
          </p>
          <p>
            <em>
              ✓ Supposing you <strong>become</strong> a millionaire, how will it change your life?
              (more likely)
              <br />✓ Supposing you <strong>became</strong> a millionaire, how would it change your
              life? (less likely)
            </em>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>
          <i>as if</i> / <i>as though</i>
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>For current, future or general untrue, hypothetical comparisons</th>
              <td>
                <em>
                  She acts as if/though she <strong>was</strong> a millionaire.
                  <br />
                  Colin acts as if/though he <strong>were making</strong> a million pounds a month.
                </em>
              </td>
            </tr>
            <tr>
              <th>For past untrue, hypothetical comparisons</th>
              <td>
                <em>
                  Tony looks as if/though someone <strong>had just handed</strong> him a million
                  euros.
                  <br />
                  It&apos;s almost as if/though they&apos;<strong>d been working</strong> for free.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              When the verb before <i>as if/though</i> is in a present or present perfect tense, we
              only use a past tense for comparisons that we know aren&apos;t true.
              <br />
              <em>
                ✓ She behaves as if she <strong>were</strong> really wealthy. (= She&apos;s not
                really wealthy.)
              </em>
            </li>
            <li>
              When the verb before <i>as if/though</i> is in a present or present perfect tense, for
              comparisons that are possible, we use a present or present perfect tense after{" "}
              <i>as if/though</i>.
              <br />
              <em>
                ✓ She looks as if she&apos;<strong>s</strong> really wealthy. (= It&apos;s very
                possible that she is wealthy.)
              </em>
            </li>
            <li>
              When the verb before <i>as if/though</i> is in a past tense, we use a past tense after{" "}
              <i>as if/though</i> for comparisons that are either true or hypothetical.
              <br />
              <em>
                ✓ She looked as if she <strong>was</strong> really wealthy but I knew she
                wasn&apos;t / so maybe she was.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Questions and requests</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>To make questions and requests more polite</th>
              <td>
                <em>
                  How much money <strong>did</strong> you <strong>want</strong> to spend, madam?
                  <br />I <strong>was wondering</strong> whether you might be able to give me some
                  advice.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>
          <i>it&apos;s (high/about) time</i>
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>To suggest that something should be done now or in the immediate future</th>
              <td>
                <em>
                  It&apos;s (high/about) time I <strong>got</strong> a mortgage.
                  <br />
                  It&apos;s (high/about) time we <strong>were leaving</strong>.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <p>
            With <i>It&apos;s (high/about) time</i>, there is often no real difference in meaning
            between past simple and past continuous.
          </p>
          <p>
            <em>
              ✓ It&apos;s time I <strong>went</strong> home.
              <br />✓ It&apos;s time I <strong>was going</strong> home.
            </em>
          </p>
          <p>
            We can also use a full infinitive after <i>It&apos;s time</i>, but not after{" "}
            <i>It&apos;s high/about time</i>.
          </p>
          <p>
            <em>
              ✓ It&apos;s time <strong>to think</strong> about getting a loan.
            </em>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>
          <i>would rather</i> / <i>sooner</i>
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>For current, general or future preference</th>
              <td>
                <em>
                  Jan would rather/sooner we <strong>bought</strong> a house than{" "}
                  <strong>carried</strong> on renting.
                  <br />
                  Would you rather/sooner I <strong>was begging</strong> in the streets?
                </em>
              </td>
            </tr>
            <tr>
              <th>For past preference</th>
              <td>
                <em>
                  We&apos;d rather/sooner you <strong>hadn&apos;t lent</strong> Kurdip the money.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <p>
            <i>Would rather/sooner</i> + past simple/continuous is only used to talk about
            preference regarding someone else. When there is no change of subject, we use{" "}
            <i>would rather/sooner</i> + bare infinitive, or <i>would prefer</i> + full infinitive.
          </p>
          <p>
            <em>
              ✓ She&apos;d rather <strong>not borrow</strong> any money from you.
              <br />✓ She&apos;d prefer <strong>not to borrow</strong> any money from you.
            </em>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>
          <i>wish</i> / <i>if only</i>
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>Wishes about now, the future or generally</th>
              <td>
                <em>
                  Do you wish you <strong>had</strong> a bigger house?
                  <br />
                  If only I <strong>was earning</strong> a reasonable salary.
                </em>
              </td>
            </tr>
            <tr>
              <th>Wishes about the past</th>
              <td>
                <em>
                  If only I&apos;<strong>d bought</strong> a lottery ticket this morning.
                  <br />
                  Carla wished she&apos;<strong>d been keeping</strong> a much closer eye on her
                  investments.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <p>
            When <i>wish</i> is in the past simple, it is still followed by the past simple or past
            continuous for current, future or general wishes.
          </p>
          <p>
            <em>
              ✓ Simon dearly wished that he <strong>had</strong> a bigger house.
              <br />✓ I sat there and wished I <strong>was earning</strong> a reasonable salary.
            </em>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>
          Other structures with <i>wish</i> / <i>if only</i>
        </h3>
        <table className="d1-grammar-table c1-detail-table">
          <tbody>
            <tr>
              <th>
                To criticise other people or wish for a situation to be different
                <br />
                <i>Wish / If only</i> + <i>would</i>
              </th>
              <td>
                <em>
                  I wish they <strong>would offer</strong> me a pay rise.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                Wishes about ability or permission
                <br />
                <i>Wish / If only</i> + <i>could</i>
              </th>
              <td>
                <em>
                  I wish I <strong>could find</strong> a job that pays well.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                Wishes about past ability or permission
                <br />
                <i>Wish / If only</i> + <i>could</i> + perfect infinitive
              </th>
              <td>
                <em>
                  I wish I <strong>could have got</strong> a mortgage with a fixed interest rate.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                To express desires in a very formal way
                <br />
                <i>Wish</i> + full infinitive
              </th>
              <td>
                <em>
                  I wish <strong>to speak</strong> to the bank manager.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                To wish someone luck/happiness/success/etc
                <br />
                <i>Wish</i> + noun
              </th>
              <td>
                <em>
                  I wish him every <strong>success</strong>.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              We do not usually use <i>would</i> when the subject of <i>wish</i> is the same as the
              subject of <i>would</i>.
              <br />
              <em>
                ✗ Pete wishes he <strong>would earn</strong> more.
                <br />✓ Pete wishes he <strong>earnt</strong> / <strong>could earn</strong> more.
              </em>
            </li>
            <li>
              We do not use <i>wish</i> to express desires about a real, possible future. We can use{" "}
              <i>hope</i> instead.
              <br />
              <em>
                ✗ I wish the cheque <strong>arrives</strong> tomorrow.
                <br />✓ I <strong>hope</strong> the cheque arrives tomorrow.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>
    </article>
  );
}
