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

export function Unit7Overview() {
  return (
    <article id="c1-u7-overview" className="c1-overview c1-u7-overview">
      <h2>Unit 7 · Grammar · Passives and causatives</h2>

      <section className="c1-rule">
        <h3>The passive</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>When we don’t know who does/did something</th>
              <td>
                <em>
                  The car <strong>was stolen</strong> at approximately 1.30 am.
                </em>
              </td>
            </tr>
            <tr>
              <th>When it’s obvious who does/did something</th>
              <td>
                <em>
                  <strong>Having been introduced</strong> in 1988, the Road Traffic Act regulates
                  all vehicle use on UK roads.
                </em>
              </td>
            </tr>
            <tr>
              <th>When it’s not important who does/did something</th>
              <td>
                <em>
                  The XL500 <strong>was designed</strong> with young families in mind, so there’s
                  plenty of room in the boot.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                To emphasise new information
                <br />
                (which appears at the end of the sentence)
              </th>
              <td>
                <em>
                  This type of submarine <strong>was developed</strong> during the Second World War
                  by the Americans.
                </em>
              </td>
            </tr>
            <tr>
              <th>To avoid starting clauses with long expressions</th>
              <td>
                <em>
                  <strong>We were surprised</strong> by the number of people trying to leave the
                  city for the long weekend.
                  <br />
                  (More natural than{" "}
                  <i>
                    The number of people trying to leave the city for the long weekend surprised us.
                  </i>
                  )
                </em>
              </td>
            </tr>
            <tr>
              <th>To produce a formal style</th>
              <td>
                <em>
                  All passengers <strong>are required</strong> to present their ticket to the
                  inspector.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>Impersonal passive</h3>
        <table className="d1-grammar-table c1-detail-table">
          <thead>
            <tr>
              <th scope="col">Form</th>
              <th scope="col">Common verbs</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>
                noun + verb in passive form + infinitive
                <br />/ perfect infinitive
              </th>
              <td>
                agree, assume, believe, claim, consider, estimate, expect, feel, find, guarantee,
                know, mean, presume, regard, report, say, suppose, think, understand
              </td>
              <td>
                <em>
                  Tourism <strong>is expected to become</strong> a major part of the country’s
                  economy.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>There</i> + verb in passive form + infinitive
                <br />/ perfect infinitive
              </th>
              <td>
                agree, assume, believe, claim, consider, estimate, expect, feel, find, guarantee,
                know, mean, presume, regard, report, say, suppose, think, understand
              </td>
              <td>
                <em>
                  There <strong>are reported to have been</strong> a record number of accidents on
                  the roads this year.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>It</i> + verb in passive form + <i>that</i> clause
              </th>
              <td>
                accept, agree, argue, assume, believe, calculate, claim, consider, estimate, expect,
                feel, know, presume, report, say, suggest, suppose, think, understand
              </td>
              <td>
                <em>
                  It <strong>is thought that</strong> the new railway will provide employment
                  opportunities for local people.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>Direct and indirect object</h3>
        <p>
          Some verbs in active sentences can be followed by both a direct and an indirect object
          (usually a person). Common verbs include: <i>bring</i>, <i>buy</i>, <i>get</i>,{" "}
          <i>give</i>, <i>leave</i>, <i>lend</i>, <i>make</i>, <i>offer</i>, <i>owe</i>, <i>pass</i>
          , <i>pay</i>, <i>promise</i>, <i>refuse</i>, <i>send</i>, <i>show</i>, <i>take</i>,{" "}
          <i>teach</i>, <i>tell</i>, <i>write</i>, etc.
        </p>
        <p>There are two possible passive forms.</p>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>Active sentence</th>
              <td>
                <em>
                  Michael <strong>gave</strong> the plane tickets to Jill.
                </em>
              </td>
            </tr>
            <tr>
              <th>With indirect object as subject of passive verb</th>
              <td>
                <em>
                  Jill <strong>was given</strong> the plane tickets (by Michael).
                </em>
              </td>
            </tr>
            <tr>
              <th>With direct object as subject of passive verb</th>
              <td>
                <em>
                  The plane tickets <strong>were given</strong> to Jill (by Michael).
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              In the second structure in the table above, we sometimes omit the preposition before
              indirect object pronouns.
              <br />
              <em>
                ✓ Sharon’s Rolls-Royce <strong>was left (to) her</strong> by her grandfather.
              </em>
            </li>
            <li>
              With the verbs <i>explain</i> and <i>suggest</i>, the preposition before indirect
              object pronouns cannot be omitted. They cannot be used with the first structure in the
              table above.
              <br />
              <em>
                ✗ I was explained how to drive the train.
                <br />✗ How to drive the train was explained me.
                <br />✓ How to drive the train <strong>was explained to me</strong>.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Avoiding the passive</h3>
        <p>
          The passive is not normally used with verbs in the present perfect continuous, past
          perfect continuous, future continuous or future perfect continuous tenses. Various
          prepositional phrases are used to avoid the passive in these tenses, including the
          following.
        </p>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>
                <i>in progress</i>
              </th>
              <td>
                <em>
                  ✗ Preparations for the flight will be being made as the President arrives at the
                  airport.
                  <br />✓ Preparations for the flight will be <strong>in progress</strong> as the
                  President arrives at the airport.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>in training</i>
              </th>
              <td>
                <em>
                  ✗ At the end of this year, I will have been being trained as a pilot for four
                  years.
                  <br />✓ At the end of this year, I will have been <strong>in training</strong> as
                  a pilot for four years.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>on display</i>
              </th>
              <td>
                <em>
                  ✗ Vintage cars have been being displayed in the town centre all this week.
                  <br />✓ Vintage cars have been <strong>on display</strong> in the town centre all
                  this week.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>under consideration</i>
              </th>
              <td>
                <em>
                  ✗ By the time they came to a decision, the problem had been being considered for
                  some time.
                  <br />✓ By the time they came to a decision, the problem had been{" "}
                  <strong>under consideration</strong> for some time.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>under construction</i>
              </th>
              <td>
                <em>
                  ✗ The new railway station has been being built for two years now.
                  <br />✓ The new railway station has been <strong>under construction</strong> for
                  two years now.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              Some verbs are not usually used in the passive. They include intransitive verbs such
              as <i>appear</i>, <i>arrive</i>, <i>die</i>, etc.
            </li>
            <li>
              Many verbs used statively are also not usually used in the passive. They include{" "}
              <i>consist</i>, <i>deserve</i>, <i>fit</i>, <i>have</i>, <i>lack</i>, <i>look</i>,{" "}
              <i>mind</i>, <i>realise</i>, <i>resemble</i>, <i>seem</i>, <i>suit</i>, etc.
            </li>
            <li>
              The verb <i>let</i> is not used in the passive when it means ‘allow’, although phrasal
              verbs with <i>let</i> can be used in the passive.
              <br />
              <em>
                ✓ Alice was clearly guilty, but she <strong>was let off</strong> with a warning.
              </em>
            </li>
            <li>
              Some verbs can be followed by the bare infinitive (without <i>to</i>) in active
              sentences. They are followed by the full infinitive in passive sentences. These verbs
              include <i>hear</i>, <i>help</i>, <i>make</i> and <i>see</i>.
              <br />
              <em>
                ✓ We heard Jim <strong>say</strong> he was going to Albania. (active)
                <br />✓ Jim was heard <strong>to say</strong> he was going to Albania. (passive)
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>
          Causatives: <i>get/have something done</i>
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>Actions we arrange for other people to do for us</th>
              <td>
                <em>
                  Did you finally <strong>get your bike fixed</strong>?
                </em>
              </td>
            </tr>
            <tr>
              <th>Things we experience (usually negative and not intended)</th>
              <td>
                <em>
                  I heard that Susie <strong>had her motorbike stolen</strong>.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              In general, <i>get</i> is more informal than <i>have</i> in causative structures.
            </li>
            <li>
              We can use other verbs instead of <i>get</i> and <i>have</i> with a causative meaning.
              They include <i>need</i>, <i>want</i> and <i>would like</i>.
              <br />
              <em>
                ✓ I’d like those cars <strong>washed</strong> by this evening, please.
              </em>
            </li>
            <li>
              The structure <i>get something done</i> can also mean ‘finish doing something’.
              <br />
              <em>
                ✓ We’ll set off as soon as I’ve <strong>got the car fixed</strong>.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>
          Causatives: <i>get somebody to do</i> / <i>have somebody do</i>
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>Actions we make somebody/something do for us</th>
              <td>
                <em>
                  Did you <strong>get Alex to drive</strong> you all the way to London?
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>
          Causatives: <i>get/have somebody doing</i>
        </h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>Actions we make somebody/something start doing</th>
              <td>
                <em>
                  Don’t worry. We’ll soon <strong>have your car running</strong> like new.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              Most of the time, we do not show who does/did an action (the ‘agent’) in a passive or
              causative sentence. When we do want to refer to the agent, we use <i>by</i>.
              <br />
              <em>
                ✓ We should get the car looked at <strong>by</strong> a professional.
              </em>
            </li>
            <li>
              When we want to refer to materials or instruments used in a passive or causative
              sentence, we use <i>with</i>.
              <br />
              <em>
                ✓ The engine is started <strong>with</strong> a special electronic card instead of a
                key.
              </em>
            </li>
            <li>
              We use other prepositions after some past participles that are used like adjectives.
              <br />
              <em>
                ✓ I am frightened <strong>of</strong> driving on motorways.
                <br />✓ My car is covered <strong>in</strong> dirt.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>
    </article>
  );
}
