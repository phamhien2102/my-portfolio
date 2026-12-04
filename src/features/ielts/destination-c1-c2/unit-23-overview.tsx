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

function VerbList({ verbs }: { verbs: string[] }) {
  return (
    <p>
      {verbs.map((verb, index) => (
        <span key={verb}>
          {index > 0 && ", "}
          <i>{verb}</i>
        </span>
      ))}
    </p>
  );
}

export function Unit23Overview() {
  return (
    <article id="c1-u23-overview" className="c1-overview c1-u23-overview">
      <h2>Unit 23 · Grammar · Verbal complements</h2>

      <section className="c1-rule">
        <h3>
          Verb + <i>-ing</i> form
        </h3>
        <p>
          <em>
            Sue admitted <strong>feeling</strong> rather upset.
          </em>
        </p>
        <VerbList
          verbs={[
            "admit",
            "adore",
            "advocate",
            "appreciate",
            "avoid",
            "can't help",
            "carry on",
            "compare",
            "consider",
            "contemplate",
            "delay",
            "deny",
            "detest",
            "discuss",
            "dislike",
            "end up",
            "endure",
            "enjoy",
            "escape",
            "face",
            "fancy",
            "feel like",
            "finish",
            "foresee",
            "give up",
            "include",
            "involve",
            "justify",
            "keep (on)",
            "mention",
            "mind",
            "miss",
            "postpone",
            "practise",
            "put off",
            "recommend",
            "resent",
            "resist",
            "risk",
            "suggest",
            "take up",
          ]}
        />

        <WatchOut>
          <ul>
            <li>
              Many verbs are followed by a preposition + <i>-ing</i> form.
              <br />
              <em>
                ✓ Damien insisted <strong>on going</strong> to the party.
                <br />✓ I&apos;m looking forward <strong>to meeting</strong> your brother.
              </em>
            </li>
            <li>
              The verbs <i>feel</i>, <i>hear</i>, <i>see</i>, <i>notice</i>, <i>overhear</i> and{" "}
              <i>watch</i> can also be followed by an object + the bare infinitive (without{" "}
              <i>to</i>).
              <br />
              <em>
                ✓ I saw Martha <strong>cross</strong> the road. (= I saw all of it.)
                <br />✓ I saw Martha <strong>crossing</strong> the road. (= I saw part of it.)
              </em>
            </li>
            <li>
              When the verb and the gerund refer to different subjects, we can use an object pronoun
              or a possessive pronoun to make it clear.
              <br />
              <em>✓ Do you mind me/my going out with your sister?</em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>
          Verb + object + <i>-ing</i> form
        </h3>
        <p>
          <em>
            They caught <strong>him taking</strong> money from the till.
          </em>
        </p>
        <VerbList
          verbs={[
            "catch",
            "feel",
            "find",
            "glimpse",
            "hear",
            "notice",
            "observe",
            "overhear",
            "see",
            "smell",
            "watch",
          ]}
        />
      </section>

      <section className="c1-rule">
        <h3>Verb + full infinitive</h3>
        <p>
          <em>
            Can you afford <strong>to buy</strong> that car?
          </em>
        </p>
        <VerbList
          verbs={[
            "afford",
            "agree",
            "aim",
            "appear",
            "apply",
            "arrange",
            "aspire",
            "attempt",
            "beg",
            "cease",
            "choose",
            "claim",
            "come",
            "dare",
            "decide",
            "demand",
            "deserve",
            "desire",
            "expect",
            "fail",
            "happen",
            "help",
            "hesitate",
            "hope",
            "learn",
            "manage",
            "need",
            "neglect",
            "offer",
            "opt",
            "plan",
            "prepare",
            "pretend",
            "promise",
            "refuse",
            "resolve",
            "rush",
            "seem",
            "strive",
            "tend",
            "undertake",
            "volunteer",
            "vote",
            "wait",
            "want",
            "work",
            "yearn",
          ]}
        />
      </section>

      <section className="c1-rule">
        <h3>Verb + object + full infinitive</h3>
        <p>
          <em>
            My sister advised <strong>me to tell</strong> Jim the truth.
          </em>
        </p>
        <VerbList
          verbs={[
            "advise",
            "allow",
            "ask",
            "assign",
            "assist",
            "authorise",
            "beg",
            "cause",
            "challenge",
            "choose",
            "command",
            "compel",
            "convince",
            "dare",
            "decide",
            "defy",
            "desire",
            "employ",
            "empower",
            "enable",
            "encourage",
            "expect",
            "force",
            "free",
            "help",
            "hire",
            "inspire",
            "instruct",
            "intend",
            "invite",
            "lead",
            "motivate",
            "move",
            "need",
            "nominate",
            "order",
            "permit",
            "persuade",
            "pick",
            "prepare",
            "prompt",
            "qualify",
            "raise",
            "recommend",
            "recruit",
            "remind",
            "request",
            "select",
            "send",
            "signal",
            "teach",
            "tell",
            "tempt",
            "trust",
            "want",
            "warn",
          ]}
        />
      </section>

      <section className="c1-rule">
        <h3>Verb + object + bare infinitive</h3>
        <p>
          <em>
            The teacher let <strong>the class leave</strong> early.
          </em>
        </p>
        <VerbList
          verbs={["help", "let", "make", "feel", "hear", "notice", "overhear", "see", "watch"]}
        />

        <WatchOut>
          <ul>
            <li>
              In passive forms, <i>make</i> is followed by the full infinitive.
              <br />
              <em>
                ✓ Mum <strong>made me apologise</strong> to my sister.
                <br />✓ I <strong>was made to apologise</strong> to my sister.
              </em>
            </li>
            <li>
              The verbs <i>dare</i> and <i>need</i> can be used as modals, in which case they are
              followed by the bare infinitive.
              <br />
              <em>
                ✓ I don&apos;t dare tell Simone what happened.
                <br />✓ You needn&apos;t invite Ralph if you&apos;d rather not.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>
          Verb (+ object) + infinitive or <i>-ing</i> form with little or no change in meaning
        </h3>
        <VerbList
          verbs={[
            "begin",
            "bother",
            "can't bear/stand",
            "continue",
            "hate",
            "intend",
            "love",
            "prefer",
            "start",
          ]}
        />
      </section>

      <section className="c1-rule">
        <h3>
          Verb (+ object) + infinitive or <i>-ing</i> form with a change in meaning
        </h3>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <thead>
              <tr>
                <th scope="col" />
                <th scope="col">verb (+ object) + infinitive</th>
                <th scope="col">
                  verb (+ object) + <i>-ing</i>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  <i>consider/imagine</i>
                </th>
                <td>
                  believe; think something is/was
                  <br />
                  <em>I&apos;ve always considered him to be a friend.</em>
                </td>
                <td>
                  think about
                  <br />
                  <em>We&apos;re considering getting engaged.</em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>forget</i>
                </th>
                <td>
                  not do something you were planning to do
                  <br />
                  <em>I forgot to ask Brian about the wedding.</em>
                </td>
                <td>
                  not be able to remember a past event
                  <br />
                  <em>I&apos;ll never forget asking Helen to marry me.</em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>go on</i>
                </th>
                <td>
                  stop one action or subject of discussion and start another
                  <br />
                  <em>
                    We chatted about the football for a while and then he went on to tell me about
                    his divorce.
                  </em>
                </td>
                <td>
                  continue
                  <br />
                  <em>How can you go on living with Michael?</em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>like</i>
                </th>
                <td>
                  be in the habit of doing; think it right to do
                  <br />
                  <em>I like to eat with my family once a week.</em>
                </td>
                <td>
                  enjoy
                  <br />
                  <em>I don&apos;t like being spoken to in such a rude manner.</em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>mean</i>
                </th>
                <td>
                  intend
                  <br />
                  <em>I&apos;m sure Rania didn&apos;t mean to upset you.</em>
                </td>
                <td>
                  involve
                  <br />
                  <em>Being in love means never having to say you&apos;re sorry.</em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>regret</i>
                </th>
                <td>
                  be sorry about giving someone bad news (used with verbs such as <i>say</i>,{" "}
                  <i>tell</i>, <i>inform</i>, etc)
                  <br />
                  <em>We regret to inform you that the hotel is full.</em>
                </td>
                <td>
                  be sorry about what (has) happened
                  <br />
                  <em>Do you regret splitting up with Alec?</em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>remember</i>
                </th>
                <td>
                  do something you are/were planning to do
                  <br />
                  <em>Did you remember to order the flowers?</em>
                </td>
                <td>
                  think of a past event
                  <br />
                  <em>I don&apos;t remember asking for your opinion.</em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>stop</i>
                </th>
                <td>
                  interrupt an action to do something else
                  <br />
                  <em>Why didn&apos;t you stop to think before you acted?</em>
                </td>
                <td>
                  stop an action
                  <br />
                  <em>Will you please just stop telling me what to do?</em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>try</i>
                </th>
                <td>
                  make an effort to achieve something
                  <br />
                  <em>Try not to forget her birthday.</em>
                </td>
                <td>
                  do something as an experiment to solve a problem
                  <br />
                  <em>You could try buying her some flowers.</em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="c1-rule">
        <h3>
          Preparatory <i>it</i>
        </h3>
        <p>
          With some verbs, such as <i>find</i>, <i>think</i> or <i>consider</i>, it is often
          possible to use <i>it</i> as a preparatory object.
        </p>
        <p>
          <em>✓ I consider it incredible that James and Alice are still together.</em>
        </p>
      </section>

      <section className="c1-rule">
        <h3>Subjunctive</h3>
        <ul>
          <li>
            The subjunctive is a verb form which does not take <i>-s</i> in the third person
            singular.
          </li>
          <li>
            It is possible to use the subjunctive in <i>that</i> clauses after words suggesting that
            something is necessary or preferable.
            <br />
            <em>
              ✓ The doctor suggested that Sam <strong>take</strong> some time off work.
              <br />✓ It is very important that Greg <strong>not know</strong> about this.
            </em>
          </li>
          <li>
            The subjunctive forms for <i>be</i> are <i>I be</i>, <i>you be</i>, etc.
            <br />
            <em>
              ✓ It&apos;s absolutely essential that I <strong>be</strong> informed as soon as the
              President arrives.
            </em>
          </li>
          <li>
            We can also use <i>should</i>.
            <br />
            <em>
              ✓ The doctor suggested that Sam <strong>(should) take</strong> some time off work.
            </em>
          </li>
        </ul>
      </section>
    </article>
  );
}
