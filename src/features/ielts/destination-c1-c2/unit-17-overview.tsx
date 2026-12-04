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

export function Unit17Overview() {
  return (
    <article id="c1-u17-overview" className="c1-overview c1-u17-overview">
      <h2>Unit 17 · Grammar · Clauses</h2>

      <section className="c1-rule">
        <h3>Relative pronouns in relative clauses</h3>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <tbody>
              <tr>
                <th scope="row">
                  <i>who</i>
                </th>
                <td>to refer to people (and animals when we want to give them a personality)</td>
                <td>
                  <em>
                    There are a lot of people <strong>who</strong> hate having injections.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>which</i>
                </th>
                <td>
                  to refer to things and concepts (and animals when we don&apos;t want to give them
                  a personality)
                </td>
                <td>
                  <em>
                    This is the prescription <strong>which</strong> the doctor gave me.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>whom</i>
                </th>
                <td>
                  a formal word for <i>who</i>; as an object; must be used directly after a
                  preposition
                </td>
                <td>
                  <em>
                    That&apos;s the consultant with <strong>whom</strong> I spoke.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>that</i>
                </th>
                <td>
                  a more informal word for <i>who</i>, <i>which</i>, <i>when</i>, <i>where</i>,{" "}
                  <i>why</i>; only used in defining relative clauses
                </td>
                <td>
                  <em>
                    This is the prescription <strong>that</strong> the doctor gave me.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>when</i>
                </th>
                <td>
                  to refer to time; = <i>in/on/etc which</i>
                </td>
                <td>
                  <em>
                    I&apos;ll never forget the day <strong>when</strong> I broke my finger.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>where</i>
                </th>
                <td>
                  to refer to place or situation; = <i>in/at/etc which</i>
                </td>
                <td>
                  <em>
                    Harley Street, <strong>where</strong> she was born, is famous for its clinics.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>why</i>
                </th>
                <td>
                  often after the word <i>reason</i>; = the reason for which; only used in defining
                  relative clauses
                </td>
                <td>
                  <em>
                    And that&apos;s (the reason) <strong>why</strong> I wanted to become a vet.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>whose</i>
                </th>
                <td>
                  the possessive of <i>who</i> and <i>which</i>; can also come after a preposition
                </td>
                <td>
                  <em>
                    There are several kids in my class <strong>whose</strong> parents are doctors.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <i>what</i>
                </th>
                <td>= the thing(s) which; only used in defining relative clauses</td>
                <td>
                  <em>
                    <strong>What</strong> I don&apos;t understand is why she didn&apos;t take her
                    pills.
                  </em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WatchOut>
          <ul>
            <li>
              When we use a preposition with a relative pronoun, it is more formal to put the
              preposition before the pronoun.
              <br />
              <em>
                ✓ This is the medical encyclopaedia <strong>to which</strong> I referred. (very
                formal)
                <br />✓ This is the medical encyclopaedia <strong>which</strong> I referred{" "}
                <strong>to</strong>. (less formal)
              </em>
            </li>
            <li>
              <i>Which</i> can refer to the whole preceding clause, rather than just the preceding
              noun.
              <br />
              <em>
                ✓ She announced that she wanted to be a pathologist, <strong>which</strong> really
                shocked us. (= the announcement shocked us)
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Defining and non-defining relative clauses</h3>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <thead>
              <tr>
                <th scope="col">Defining relative clauses</th>
                <th scope="col">Non-defining relative clauses</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  These tell us which one of a group of things/people we are talking about. The
                  sentence doesn&apos;t usually make complete sense if we remove the relative
                  clause.
                  <br />
                  <em>
                    ✓ That&apos;s the doctor <strong>who did Karen&apos;s operation.</strong>
                  </em>
                </td>
                <td>
                  These simply give us more information about someone/something. The sentence makes
                  complete sense if we remove the relative clause.
                  <br />
                  <em>
                    ✓ Dr Lake, <strong>who has been working here for over ten years,</strong> is a
                    very experienced surgeon.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  We can use <i>that</i> instead of <i>who/which/etc</i>. This is more informal.
                  <br />
                  <em>
                    ✓ That&apos;s the doctor <strong>that</strong> did Karen&apos;s operation.
                  </em>
                </td>
                <td>
                  We cannot use <i>that</i> instead of <i>who/which/etc</i>.
                </td>
              </tr>
              <tr>
                <td>
                  We don&apos;t use a comma or commas.
                  <br />
                  <em>✓ That&apos;s the doctor who did Karen&apos;s operation.</em>
                </td>
                <td>
                  We must use a comma or commas.
                  <br />
                  <em>✓ Dr Lake, who is an experienced surgeon, is my uncle.</em>
                </td>
              </tr>
              <tr>
                <td>
                  We can omit the relative pronoun if it is the object.
                  <br />
                  <em>
                    ✓ That&apos;s the doctor <strong>who</strong> she saw. (more formal)
                    <br />✓ That&apos;s the doctor she saw. (less formal)
                  </em>
                </td>
                <td>
                  We cannot omit the relative pronoun.
                  <br />
                  <em>✓ Dr Lake, who is my uncle, is 50 years old.</em>
                </td>
              </tr>
              <tr>
                <td>
                  <i>When</i>, <i>where</i> and <i>why</i> can be omitted.
                  <br />
                  <em>
                    ✓ I&apos;ll never forget the day <strong>when</strong> I broke my arm.
                    <br />✓ I&apos;ll never forget the day I broke my arm.
                  </em>
                </td>
                <td>
                  We do not use <i>why</i>.
                  <br />
                  We cannot omit <i>where</i> and <i>when</i>.
                  <br />
                  <em>
                    ✓ Harley Street, <strong>where</strong> she was born, is famous for its clinics.
                  </em>
                </td>
              </tr>
              <tr>
                <td>
                  We cannot put a number or a determiner such as <i>some</i>, <i>none</i>,{" "}
                  <i>much</i> and <i>many</i> before <i>of which</i> or <i>of whom</i>.
                </td>
                <td>
                  We can put a number or a determiner such as <i>some</i>, <i>none</i>, <i>much</i>{" "}
                  and <i>many</i> before <i>of which</i> or <i>of whom</i>.
                  <br />
                  <em>
                    ✓ I bought some drugs, <strong>some of which</strong> were expensive.
                  </em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="c1-rule">
        <h3>Participle clauses</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>To replace a relative clause</th>
              <td>
                <em>
                  She was the nurse <strong>looking</strong> after the patients at the time. (who
                  was looking)
                  <br />
                  The boy <strong>taken</strong> to hospital was 13 years old. (who was taken)
                </em>
              </td>
            </tr>
            <tr>
              <th>With prepositions and conjunctions</th>
              <td>
                <em>
                  After <strong>giving</strong> blood, I went home.
                  <br />
                  After <strong>having given</strong> blood, I went home.
                </em>
              </td>
            </tr>
            <tr>
              <th>To explain the reason for something</th>
              <td>
                <em>
                  <strong>Being</strong> frightened of needles, Tony was not looking forward to the
                  injection.
                  <br />
                  <strong>Having had</strong> several operations before, Ali wasn&apos;t
                  particularly nervous this time.
                </em>
              </td>
            </tr>
            <tr>
              <th>To talk about actions happening at the same time</th>
              <td>
                <em>
                  <strong>Sitting</strong> in the waiting room, I could hear the sound of the
                  dentist drilling.
                </em>
              </td>
            </tr>
            <tr>
              <th>To talk about actions happening in sequence</th>
              <td>
                <em>
                  <strong>Having found</strong> an optician close to the office, I made an
                  appointment for that evening.
                </em>
              </td>
            </tr>
            <tr>
              <th>As an alternative passive form</th>
              <td>
                <em>
                  <strong>Given</strong> an aspirin, I began to feel better. (when/because I was
                  given an aspirin)
                </em>
              </td>
            </tr>
            <tr>
              <th>As an alternative conditional form</th>
              <td>
                <em>
                  <strong>Given</strong> the chance, I&apos;d definitely study pharmacology. (if I
                  were given the chance)
                </em>
              </td>
            </tr>
          </tbody>
        </table>

        <WatchOut>
          <p>
            When the participle clause doesn&apos;t have its own subject, the clause and the rest of
            the sentence must both refer to the same subject.
          </p>
          <p>
            <em>
              ✓ Standing in the hot, crowded room, I began to feel dizzy. (= I was standing)
              <br />✗ Standing in the hot, crowded room, my head began to feel heavy. (= my head
              wasn&apos;t standing)
            </em>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Infinitive clauses</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>To start a sentence</th>
              <td>
                <em>
                  <strong>To be</strong> a successful surgeon is the dream of many young children.
                  <br />
                  (= It is the dream of many young children <strong>to be</strong> a successful
                  surgeon.)
                </em>
              </td>
            </tr>
            <tr>
              <th>
                After the verb <i>to be</i>
              </th>
              <td>
                <em>
                  My job was <strong>to give</strong> the patients their lunch.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>Concession clauses</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>
                <i>although / though / even though</i>
              </th>
              <td>
                <em>
                  Even though she&apos;d put on sun cream, Tamsin got burnt.
                  <br />
                  Tamsin got burnt, though she had put on sun cream.
                  <br />
                  Tamsin put on sun cream. She still got burnt, though.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>in spite of / despite</i> (+ noun or <i>-ing</i>)
              </th>
              <td>
                <em>
                  Despite putting on sun cream, Tamsin got burnt.
                  <br />
                  In spite of the fact that she put on sun cream, Tamsin got burnt.
                  <br />
                  Despite the sun cream, Tamsin still got burnt.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>while/whereas</i>
              </th>
              <td>
                <em>
                  While antibiotics are effective against bacteria, they do not work against
                  viruses.
                  <br />
                  Bacterial infections can be cured with antibiotics, whereas viruses cannot.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>however</i>
              </th>
              <td>
                <em>
                  Penicillin is a powerful antibiotic. However, some people are allergic to it.
                  <br />
                  Penicillin is a powerful antibiotic. Some people are allergic to it, however.
                  <br />
                  Penicillin is a powerful antibiotic. Some people, however, are allergic to it.
                </em>
              </td>
            </tr>
            <tr>
              <th>other phrases and structures</th>
              <td>
                <em>
                  Try as he might, he couldn&apos;t put up with the pain.
                  <br />
                  However hard he (might have) tried, he couldn&apos;t put up with the pain.
                  <br />
                  Hard though/as he tried, he couldn&apos;t put up with the pain.
                  <br />
                  Much as he tried, he couldn&apos;t put up with the pain.
                </em>
              </td>
            </tr>
          </tbody>
        </table>

        <WatchOut>
          <ul>
            <li>
              With <i>in spite of / despite + -ing</i>, both parts of the sentence must refer to the
              same subject.
            </li>
            <li>
              <i>Even if</i> is used to emphasise that it doesn&apos;t matter if something happens
              or is true, another situation remains the same.
              <br />
              <em>
                ✓ Even if they found a cure for cancer tomorrow, it would take several years before
                it was available.
              </em>
            </li>
            <li>
              <i>Even if</i> is used to suggest that something may or may not happen, whereas{" "}
              <i>even though</i> suggests that the action actually takes place.
              <br />
              <em>
                ✓ Even if she tried to give her an injection, she couldn&apos;t. (= She probably
                hasn&apos;t tried yet.)
                <br />✓ Even though she tried to give her an injection, she couldn&apos;t. (= She
                tried and was unsuccessful.)
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>
    </article>
  );
}
