import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

function ThreeColTable({
  rows,
  headers,
}: {
  headers: [string, string, string];
  rows: [ReactNode, ReactNode, ReactNode][];
}) {
  return (
    <div className="c1-table-scroll">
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

export function Unit13Overview() {
  return (
    <article id="b2-u13-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 13 · Grammar · Modals</h2>
      <p>
        Modals: ability, permission, advice, criticism, obligation and necessity, degrees of
        certainty
      </p>

      <Rule title="Form">
        <ol>
          <li>
            All modals (<em>will, would, shall, should, can, could, may, might, must</em>) and the
            semi-modal <em>ought to</em> have only one form.
          </li>
          <li>
            Modals are followed by the bare infinitive (simple or continuous) or the bare perfect
            infinitive.
            <ul>
              <li>
                <em>
                  Toby <strong>should be</strong> very fit by now.
                </em>
              </li>
              <li>
                <em>
                  Toby <strong>should have recovered</strong> by now.
                </em>
              </li>
            </ul>
          </li>
          <li>
            The semi-modals <em>have to</em> and <em>need to</em> change their form depending on
            person and tense.
            <ul>
              <li>
                <em>
                  The doctor said I <strong>had/needed to</strong> give up red meat.
                </em>
              </li>
            </ul>
          </li>
        </ol>
      </Rule>

      <Rule title="Modals: ability">
        <ThreeColTable
          headers={["Use", "Modal", "Example"]}
          rows={[
            [
              "Expressing ability now or generally",
              <strong>can</strong>,
              <>
                I <strong>can</strong> run a kilometre in four minutes.
              </>,
            ],
            [
              "Expressing decisions made now about future ability",
              <strong>can</strong>,
              <>
                We <strong>can</strong> meet at the gym tomorrow, if you like.
              </>,
            ],
            [
              "Expressing ability in the past",
              <strong>could</strong>,
              <>
                I <strong>could</strong> do fifty press-ups with one hand when I was younger.
              </>,
            ],
            [
              "Expressing ability in present, future or general hypothetical situations",
              <strong>could</strong>,
              <>
                If only I <strong>could</strong> quit smoking!
              </>,
            ],
            [
              "Expressing ability in past hypothetical situations",
              <>
                <strong>could</strong> + perfect infinitive
              </>,
              <>
                I <strong>could have roasted</strong> the potatoes, but I decided that boiling them
                was healthier.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We use <em>be able to</em> for the infinitive and other tenses.
          </p>
          <p>
            <em>
              Infinitive: I&apos;d love to <strong>be able to</strong> fit into these jeans again!
            </em>
          </p>
          <p>
            <em>
              Future: I&apos;ll <strong>be able to</strong> leave hospital in a few weeks,
              apparently.
            </em>
          </p>
          <p>
            <em>
              Present perfect: I&apos;ve <strong>been able to</strong> swim since I was five.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Modals: permission">
        <ThreeColTable
          headers={["Use", "Modal", "Example"]}
          rows={[
            [
              "Asking for and giving permission now, for the future or generally",
              <strong>may / could / can</strong>,
              <>
                <strong>May / Could / Can</strong> I see the doctor, please?
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            <em>May</em> is more polite than <em>could</em>, and <em>could</em> is more polite than{" "}
            <em>can</em>.
          </p>
          <p>We don&apos;t usually use a modal to talk about past permission.</p>
          <p>
            <em>
              ✓ I <strong>was allowed to</strong> wear a knee support during the match. · ✗ I{" "}
              <s>could</s> wear a knee support during the match.
            </em>
          </p>
          <p>
            However, we do use <em>could</em> to talk about past permission in reported speech.
          </p>
          <p>
            <em>
              The coach said I <strong>could</strong> wear a knee support during the match.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Modals: advice">
        <ThreeColTable
          headers={["Use", "Modal", "Example"]}
          rows={[
            [
              "Asking for and giving advice now, for the future or generally",
              <strong>should / ought to</strong>,
              <>
                You <strong>ought to / should</strong> cut down on the amount of red meat you eat.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Modals: criticism">
        <ThreeColTable
          headers={["Use", "Modal", "Example"]}
          rows={[
            [
              "Criticising past behaviour",
              <>
                <strong>should / ought to</strong> (+ perfect infinitive)
              </>,
              <>
                He <strong>ought to / should have made</strong> more of an effort with his diet.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Modals: obligation and necessity">
        <ThreeColTable
          headers={["Use", "Modal", "Example"]}
          rows={[
            [
              "Expressing obligation or necessity",
              <strong>must / have to / need to</strong>,
              <>
                I <strong>must / have to / need to</strong> pick up that prescription from the
                chemist on the way home.
              </>,
            ],
            [
              "Expressing lack of obligation or necessity",
              <strong>needn't / don't have to / don't need to</strong>,
              <>
                You <strong>needn't / don't have to / don't need to</strong> pick up that
                prescription from the chemist as I&apos;ll get it while I&apos;m in town.
              </>,
            ],
            [
              "Expressing past obligation",
              <strong>had to</strong>,
              <>
                I <strong>had to</strong> take the pills three times a day for two weeks.
              </>,
            ],
            [
              "Expressing lack of past obligation",
              <>
                <strong>needn't</strong> (+ perfect infinitive) / <strong>didn't have to</strong> /{" "}
                <strong>didn't need to</strong>
              </>,
              <>
                I <strong>needn't have gone / didn't have to go / didn't need to go</strong> to the
                doctor.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            There is usually no difference in meaning between <em>must</em> and <em>have to</em>.
            However, we are sometimes more likely to use <em>must</em> for personal obligation
            (making our own decision) and <em>have to</em> for external obligation (someone else
            making a decision).
          </p>
          <p>
            We can also use <em>will have/need to</em> to express future obligation.
          </p>
          <p>
            <em>
              ✓ You&apos;ll <strong>have/need to</strong> be more careful about what you eat in
              future.
            </em>
          </p>
          <p>
            It is unusual to use <em>must</em> for questions. We usually use <em>have/need to</em>.
          </p>
          <p>
            <em>
              ✓ <strong>Do I have/need to</strong> take this medicine before every meal?
            </em>
          </p>
          <p>
            <em>Must</em> cannot be used as an infinitive. Use <em>to have to</em>.
          </p>
          <p>
            <em>
              ✓ I&apos;d hate <strong>to have to</strong> have injections every day. · ✗ I&apos;d
              hate <s>to must</s> have injections every day.
            </em>
          </p>
          <p>
            <em>Mustn't</em> and <em>don't/doesn't have/need to</em> have different meanings.
          </p>
          <p>
            <em>
              ✓ You <strong>mustn't</strong> do that! (Don&apos;t do that!)
            </em>
          </p>
          <p>
            <em>
              ✓ You <strong>don't have/need to</strong> do that. (You can do that if you want to but
              it&apos;s not necessary.)
            </em>
          </p>
          <p>
            <em>Needn't</em> (+ perfect infinitive) always refers to an action that happened.{" "}
            <em>Didn't have to</em> and <em>didn't need to</em> can refer to actions that did or
            didn&apos;t happen.
          </p>
          <p>
            <em>
              ✓ I <strong>needn't have gone</strong> to the doctor. (I went but it wasn&apos;t
              necessary.)
            </em>
          </p>
          <p>
            <em>
              ✓ I <strong>didn't have/need to</strong> go to the doctor because I suddenly felt
              better. (I didn&apos;t go.)
            </em>
          </p>
          <p>
            <em>
              ✓ I <strong>didn't have/need to</strong> go to the doctor but I went just to be on the
              safe side. (I did go.)
            </em>
          </p>
          <p>
            Be careful with the verb <em>need</em>. It can also take the <em>-ing</em> form.
          </p>
          <p>
            <em>✓ I need to sterilise this syringe.</em>
          </p>
          <p>
            <em>✓ This syringe needs sterilising.</em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Modals: degrees of certainty">
        <ThreeColTable
          headers={["Use", "Modal", "Example"]}
          rows={[
            [
              "Expressing certainty (or near certainty) about now or generally",
              <strong>must / can't / couldn't</strong>,
              <>
                That <strong>must</strong> be the district nurse at the door.
                <br />
                These <strong>can't / couldn't</strong> be the pills; they&apos;re the wrong colour.
              </>,
            ],
            [
              "Expressing certainty (or near certainty) about the past",
              <>
                <strong>must / can't / couldn't</strong> (+ perfect infinitive)
              </>,
              <>
                She <strong>must have been</strong> in a lot of pain.
                <br />
                His leg <strong>can't / couldn't have been</strong> in plaster for two years!
              </>,
            ],
            [
              "Expressing probability about now, the future or generally",
              <strong>should / ought to</strong>,
              <>
                You <strong>ought to / should</strong> feel better in a few days, as long as you get
                lots of rest.
              </>,
            ],
            [
              "Expressing probability about the past",
              <>
                <strong>should / ought to</strong> (+ perfect infinitive)
              </>,
              <>
                The bruise <strong>ought to / should have disappeared</strong> days ago. I wonder
                why it didn&apos;t.
              </>,
            ],
            [
              "Expressing possibility about now, the future or generally",
              <strong>could / may / might</strong>,
              <>
                You should talk to your doctor first because that diet{" "}
                <strong>could / may / might</strong> be dangerous.
              </>,
            ],
            [
              "Expressing possibility about the real past",
              <>
                <strong>could / may / might</strong> (+ perfect infinitive)
              </>,
              <>
                That <strong>could / may / might have been</strong> the doctor who rang earlier
                while we were out.
              </>,
            ],
            [
              "Expressing possibility about a hypothetical past",
              <>
                <strong>could / might</strong> (+ perfect infinitive)
              </>,
              <>
                It&apos;s a good thing you went to the doctor or you{" "}
                <strong>could / might have become</strong> quite ill.
              </>,
            ],
          ]}
        />
      </Rule>
    </article>
  );
}
