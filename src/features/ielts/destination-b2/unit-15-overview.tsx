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

export function Unit15Overview() {
  return (
    <article id="b2-u15-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 15 · Grammar · The passive / the causative / direct and indirect objects</h2>
      <p>The passive / the causative / direct and indirect objects</p>

      <Rule title="The passive">
        <p>
          <strong>Form:</strong> noun + <em>be</em> in the correct form + past participle (+{" "}
          <em>by/with</em> + noun)
        </p>
        <FormTable
          headers={["Tense", "Active", "Passive"]}
          rows={[
            [
              "present simple",
              "They grow bananas in tropical areas.",
              <>
                <em>am/is/are</em> + past participle
                <br />
                Bananas <strong>are grown</strong> in tropical areas.
              </>,
            ],
            [
              "present continuous",
              "They are redecorating the café.",
              <>
                <em>am/is/are</em> + <em>being</em> + past participle
                <br />
                The café <strong>is being redecorated</strong>.
              </>,
            ],
            [
              "present perfect simple",
              "Has anyone peeled the carrots?",
              <>
                <em>has/have</em> + <em>been</em> + past participle
                <br />
                Have the carrots <strong>been peeled</strong>?
              </>,
            ],
            [
              "past simple",
              "They served the meal in an elegant dining room.",
              <>
                <em>was/were</em> + past participle
                <br />
                The meal <strong>was served</strong> in an elegant dining room.
              </>,
            ],
            [
              "past continuous",
              "We asked for coffee while they were preparing the bill.",
              <>
                <em>was/were</em> + <em>being</em> + past participle
                <br />
                We asked for coffee while the bill <strong>was being prepared</strong>.
              </>,
            ],
            [
              "past perfect simple",
              "Someone had eaten all the food by the time I got there.",
              <>
                <em>had</em> + <em>been</em> + past participle
                <br />
                All the food <strong>had been eaten</strong> by the time I got there.
              </>,
            ],
            [
              "will future",
              "We will deliver your pizza in forty minutes.",
              <>
                <em>will</em> + <em>be</em> + past participle
                <br />
                Your pizza <strong>will be delivered</strong> in forty minutes.
              </>,
            ],
            [
              "be going to future",
              "Overweight customers are going to sue Burgerland.",
              <>
                <em>is/are going to</em> + <em>be</em> + past participle
                <br />
                Burgerland <strong>is going to be sued</strong> by overweight customers.
              </>,
            ],
            [
              "future perfect simple",
              "They will have harvested all the grapes by the end of September.",
              <>
                <em>will</em> + <em>have</em> + <em>been</em> + past participle
                <br />
                All the grapes <strong>will have been harvested</strong> by the end of September.
              </>,
            ],
            [
              "modal",
              "You should brush the chicken breast with oil and then fry it.",
              <>
                modal + <em>be</em> + past participle
                <br />
                The chicken breast <strong>should be brushed</strong> with oil and then fried.
              </>,
            ],
            [
              "modal + perfect infinitive",
              "They should have delivered the groceries by now.",
              <>
                modal + <em>have</em> + <em>been</em> + past participle
                <br />
                The groceries <strong>should have been delivered</strong> by now.
              </>,
            ],
            [
              <>-ing (gerund)</>,
              "I don't like people telling me what to do in the kitchen.",
              <>
                <em>being</em> + past participle
                <br />I don&apos;t like <strong>being told</strong> what to do in the kitchen.
              </>,
            ],
          ]}
        />
        <UseTable
          rows={[
            [
              "When we don't know who does/did something",
              <>
                My groceries <strong>have been stolen</strong>!
              </>,
            ],
            [
              "When it's obvious who does/did something",
              <>
                A boy <strong>was arrested</strong> in town yesterday for stealing an apple.
              </>,
            ],
            [
              "When it's not important who does/did something",
              <>
                The French bistro <strong>is being knocked down</strong>.
              </>,
            ],
            [
              "When we want to emphasise new information or use a formal style",
              <>
                The potato <strong>was brought</strong> to Europe by Sir Walter Raleigh.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            We do not normally use the passive in the present perfect continuous, past perfect
            continuous, future continuous or future perfect continuous. Use a different phrase
            instead.
          </p>
          <p>
            <em>
              ✓ The restaurant has been <strong>under construction</strong> for four years. · ✗ The
              restaurant <s>has been being built</s> for four years.
            </em>
          </p>
          <p>
            <em>
              ✓ Dave has been <strong>in training</strong> as a chef for three years. · ✗ Dave{" "}
              <s>has been being trained</s> as a chef for three years.
            </em>
          </p>
          <p>
            We usually only use <em>by</em> to say who did something when it is important
            information.
          </p>
          <p>
            <em>
              ✓ Margarine was invented <strong>by</strong> a French chef. · ✓ The best pizzas are
              made <strong>by</strong> the Italians. · ✗ Waiter! This steak has been overcooked{" "}
              <s>by someone</s>.
            </em>
          </p>
          <p>
            We usually use <em>with</em> when we talk about the thing used to do something.
          </p>
          <p>
            <em>
              ✓ The soup should then be stirred <strong>with</strong> a spoon. · ✗ The soup should
              then be stirred <s>by a spoon</s>.
            </em>
          </p>
          <p>
            Some verbs are not normally used in the passive. They include intransitive verbs
            (without objects), such as <em>appear</em> and <em>die</em>, and some common transitive
            verbs, such as <em>have</em>, <em>let</em>, <em>lack</em>, etc.
          </p>
        </WatchOut>
      </Rule>

      <Rule title="The impersonal passive">
        <p>
          To express other people&apos;s opinions in a formal style, we can use two special forms of
          the passive. They can be used with a number of verbs, including:{" "}
          <em>say, believe, think, claim, estimate,</em> etc. Some other verbs (
          <em>argue, suggest, calculate,</em> etc) are usually used with only the second structure.
        </p>
        <p>
          <strong>Form:</strong>
        </p>
        <ul>
          <li>
            noun + <em>is/are said to</em> + bare infinitive / perfect infinitive
          </li>
          <li>
            <em>It is said that</em> + clause
          </li>
        </ul>
        <FormTable
          headers={["Active", "Passive"]}
          rows={[
            [
              <>
                People <strong>think</strong> he is a great chef.
              </>,
              <>
                He <strong>is thought to be</strong> a great chef.
                <br />
                <strong>It is thought that</strong> he is a great chef.
              </>,
            ],
            [
              <>
                People <strong>believe</strong> he was a great chef.
              </>,
              <>
                He <strong>is believed to have been</strong> a great chef.
                <br />
                <strong>It is believed that</strong> he was a great chef.
              </>,
            ],
            [
              <>
                People <strong>claim</strong> he <strong>has had</strong> an influence on many other
                chefs.
              </>,
              <>
                He <strong>is claimed to have had</strong> an influence on many other chefs.
                <br />
                <strong>It is claimed that</strong> he <strong>has had</strong> an influence on many
                other chefs.
              </>,
            ],
            [
              <>
                People <strong>say</strong> he <strong>has been making</strong> the best cheese in
                the area for over thirty years.
              </>,
              <>
                He <strong>is said to have been making</strong> the best cheese in the area for over
                thirty years.
                <br />
                <strong>It is said that</strong> he <strong>has been making</strong> the best cheese
                in the area for over thirty years.
              </>,
            ],
            [
              <>
                People <strong>estimated</strong> that his restaurant <strong>was</strong> worth
                over $10 million.
              </>,
              <>
                His restaurant <strong>was estimated to be / to have been</strong> worth over $10
                million.
                <br />
                <strong>It was estimated that</strong> his restaurant <strong>was</strong> worth
                over $10 million.
              </>,
            ],
            [
              <>
                People <strong>have suggested</strong> that he is a great chef.
              </>,
              <>
                <strong>It has been suggested that</strong> he is a great chef.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="The causative">
        <p>
          <strong>Form:</strong> noun + <em>have/get</em> in the correct form + noun + past
          participle (+ <em>by/with</em> + noun)
        </p>
        <UseTable
          rows={[
            [
              "To show that someone arranges for someone else to do something for them",
              <>
                I <strong>have</strong> my groceries <strong>delivered</strong> by the supermarket
                once a week.
                <br />
                We <strong>are having</strong> a new cooker <strong>put in</strong> tomorrow.
                <br />
                We <strong>had</strong> a large wedding cake <strong>made</strong>.
                <br />
                <strong>Have</strong> you <strong>had</strong> your kitchen{" "}
                <strong>decorated</strong>?
                <br />
                We <strong>are going to have</strong> the food for the party <strong>made</strong>{" "}
                by a catering company.
              </>,
            ],
            [
              "To refer to an unpleasant situation which hasn't been arranged",
              <>
                We <strong>had</strong> our herb garden <strong>vandalised</strong> while we were
                away.
                <br />
                The Smiths <strong>have had</strong> their new microwave <strong>stolen</strong>.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            Using the verb <em>get</em> is usually more informal than using <em>have</em>.
          </p>
          <p>
            <em>
              ✓ Can you go and <strong>get</strong> this recipe <strong>photocopied</strong> for me?
            </em>
          </p>
          <p>
            We can also use <em>get somebody to do</em> and <em>have somebody do</em> when we want
            to refer to the person we arrange to do something for us.
          </p>
          <p>
            <em>
              ✓ Why don&apos;t you <strong>get the chef to prepare</strong> you a vegetarian meal?
            </em>
          </p>
          <p>
            <em>
              ✓ Why don&apos;t you <strong>have the chef prepare</strong> you a vegetarian meal?
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Direct and indirect objects">
        <p>
          Some verbs can be followed by both a direct and an indirect object (usually a person).
          These verbs include:{" "}
          <em>
            bring, buy, get, give, lend, make, offer, owe, pass, promise, send, show, take, teach,
            tell, write,
          </em>{" "}
          etc.
        </p>
        <FormTable
          headers={["Active", "Passive"]}
          rows={[
            [
              <>
                We can put the indirect object either immediately after the verb, or at the end of
                the sentence with a preposition (<em>for/to</em>, etc).
                <br />
                <br />A friend gave <strong>my sister</strong> this cookery book.
                <br />A friend gave this cookery book <strong>to my sister</strong>.
              </>,
              <>
                The subject of the sentence can be either the indirect object or the direct object
                of the active sentence.
                <br />
                <br />
                <strong>My sister</strong> was given this cookery book by a friend.
                <br />
                <strong>This cookery book</strong> was given to my sister by a friend.
              </>,
            ],
          ]}
        />
      </Rule>
    </article>
  );
}
