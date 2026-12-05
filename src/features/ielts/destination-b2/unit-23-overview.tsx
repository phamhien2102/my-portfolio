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

function Ex({ children }: { children: ReactNode }) {
  return <em>{children}</em>;
}

export function Unit23Overview() {
  return (
    <article id="b2-u23-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 23 · Grammar · Relative clauses / participles</h2>
      <p>Relative clauses / participles</p>

      <Rule title="Relative clauses">
        <p>
          Relative clauses give us extra information about something/someone or identify which
          particular thing/person we are talking about. They are often introduced by the following
          words.
        </p>
        <FormTable
          headers={["Use", "Example"]}
          rows={[
            [
              <>
                <em>which</em> (for things and animals)
              </>,
              <Ex key="ex">
                Did you see the film <strong>which</strong> was on TV last night?
              </Ex>,
            ],
            [
              <>
                <em>who</em> (for people, and animals when we want to give them a personality)
              </>,
              <Ex key="ex">
                Tom Davies, <strong>who</strong> is appearing in concert in Reading this week, is
                with me in the studio.
              </Ex>,
            ],
            [
              <>
                <em>when</em> (for times)
              </>,
              <Ex key="ex">
                Do you remember the day <strong>when</strong> we met?
              </Ex>,
            ],
            [
              <>
                <em>where</em> (for places)
              </>,
              <Ex key="ex">
                This is the place <strong>where</strong> they filmed <em>Citizen Kane</em>.
              </Ex>,
            ],
            [
              <>
                <em>why</em> (for reasons)
              </>,
              <Ex key="ex">
                That&apos;s the reason <strong>why</strong> he&apos;s so popular.
              </Ex>,
            ],
            [
              <>
                <em>whom</em> (for people as the object of the relative clause)
              </>,
              <Ex key="ex">
                Is that the man <strong>whom</strong> we saw at the cinema yesterday?
              </Ex>,
            ],
            [
              <>
                <em>whose</em> (for possession)
              </>,
              <Ex key="ex">
                My next guest on the show is John Travolta, <strong>whose</strong> career goes back
                to the early seventies.
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            When the relative pronoun (<em>who, which,</em> etc) is the subject of the relative
            clause, you do not need another subject.
          </p>
          <p>
            <Ex>
              ✓ I admire Jude Law, <strong>who</strong> always works hard on his films.
            </Ex>
          </p>
          <p>
            <Ex>
              ✗{" "}
              <s>
                I admire Jude Law, <strong>who he</strong> always works hard on his films.
              </s>
            </Ex>
          </p>
          <p>
            <em>Whom</em> is quite formal. In informal English, we often use <em>who</em> instead of{" "}
            <em>whom</em>. However, after a preposition, we always use <em>whom</em>. Informally, we
            usually put the preposition at the end of the clause and use <em>who</em>.
          </p>
          <p>
            <Ex>
              ✓ Is that the man <strong>who</strong> we saw at the cinema yesterday?
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ Charlie Chaplin was a comic genius <strong>to whom</strong> all comedians owe a
              great deal.
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ Charlie Chaplin was a comic genius <strong>who</strong> all comedians owe a great
              deal <strong>to</strong>.
            </Ex>
          </p>
          <p>
            <em>Where</em> can be replaced by a preposition + <em>which</em>. Informally, we usually
            put the preposition at the end of the clause.
          </p>
          <p>
            <Ex>
              ✓ The theatre <strong>where / in which</strong> I first acted is somewhere around
              here.
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ The theatre <strong>which</strong> I first acted <strong>in</strong> is somewhere
              around here.
            </Ex>
          </p>
          <p>
            The same is true of <em>when</em>, which can be replaced by a preposition +{" "}
            <em>which</em>.
          </p>
          <p>
            <Ex>
              ✓ Do you know the year <strong>when / in which</strong> the first western was made?
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ Do you know the year <strong>which</strong> the first western was made{" "}
              <strong>in</strong>?
            </Ex>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Non-defining relative clauses">
        <p>
          Non-defining relative clauses simply give us more information about something/someone. The
          sentence makes complete sense without the relative clause.
        </p>
        <FormTable
          headers={["Use", "Example"]}
          rows={[
            [
              "To give extra information about something/someone",
              <Ex key="ex">
                Ray Watson, <strong>who starred in Bandits</strong>, is considering making a film
                based on the life of Einstein.
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            Non-defining relative clauses are separated from the rest of the sentence by commas.
          </p>
          <p>
            <Ex>
              ✓ <em>Megamonsters</em>, which was filmed in New York, is a very disappointing film.
            </Ex>
          </p>
          <p>
            We cannot leave out the word which introduces the relative clause and we cannot use the
            word <em>that</em> instead.
          </p>
          <p>
            <Ex>
              ✗{" "}
              <s>
                <em>Megamonsters</em>, was filmed in New York, is a very disappointing film.
              </s>
            </Ex>
          </p>
          <p>
            <Ex>
              ✗{" "}
              <s>
                <em>Megamonsters</em>, <strong>that</strong> was filmed in New York, is a very
                disappointing film.
              </s>
            </Ex>
          </p>
          <p>
            <em>Which</em> can refer back to the whole of the sentence.
          </p>
          <p>
            <Ex>
              ✓ We finally got tickets for the concert, <strong>which</strong> was very lucky. (=
              Getting tickets was lucky, not the concert.)
            </Ex>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Defining relative clauses">
        <p>
          Defining relative clauses tell us which one of a group of things/people we are talking
          about. The sentence doesn&apos;t usually make complete sense without the relative clause.
        </p>
        <FormTable
          headers={["Use", "Example"]}
          rows={[
            [
              "To tell us which one of a group of things/people we are talking about",
              <>
                <Ex>
                  The book <strong>which</strong> I&apos;ve read was the best of all.
                </Ex>
                <br />
                <Ex>
                  The one <strong>who</strong> is wearing a blue shirt is Justin Timberlake,
                  isn&apos;t it?
                </Ex>
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            Defining relative clauses are not separated from the rest of the sentence by commas.
          </p>
          <p>
            <Ex>✓ This is the DVD which I told you about the other day.</Ex>
          </p>
          <p>
            We can also use <em>that</em> to introduce the relative clause.
          </p>
          <p>
            <Ex>
              ✓ This is the DVD <strong>that</strong> I told you about the other day.
            </Ex>
          </p>
          <p>
            We can often leave out the word which introduces the relative clause when it is the
            object of the clause.
          </p>
          <p>
            <Ex>✓ This is the DVD I told you about the other day.</Ex>
          </p>
          <p>
            Notice that we do not need a preposition when we use <em>where</em> or <em>when</em>.
          </p>
          <p>
            <Ex>
              ✓ The theatre <strong>where</strong> I first acted is somewhere around here.
            </Ex>
          </p>
          <p>
            <Ex>
              ✗{" "}
              <s>
                The theatre <strong>where</strong> I first acted <strong>in</strong> is somewhere
                around here.
              </s>
            </Ex>
          </p>
          <p>
            <Ex>
              ✓ Do you know the year <strong>when</strong> the first western was made?
            </Ex>
          </p>
          <p>
            <Ex>
              ✗{" "}
              <s>
                Do you know the year <strong>when</strong> the first western was made{" "}
                <strong>in</strong>?
              </s>
            </Ex>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Participles">
        <ul>
          <li>
            Present participles end in <em>-ing</em>.
          </li>
          <li>
            Past participles usually end in <em>-ed</em>, although there are many irregular verbs.
          </li>
          <li>
            Perfect participles are formed using <em>having</em> + past participle.
          </li>
        </ul>
        <FormTable
          headers={["Use", "Example"]}
          rows={[
            [
              "To follow prepositions and conjunctions (present and perfect participles)",
              <>
                <Ex>
                  <strong>By appearing</strong> in that cigarette advert, he damaged his acting
                  career.
                </Ex>
                <br />
                <Ex>
                  After <strong>playing / having played</strong> video games all morning, I was
                  really tired.
                </Ex>
              </>,
            ],
            [
              "To explain the reason for something (present and perfect participles)",
              <>
                <Ex>
                  <strong>Being</strong> quite good looking, Ralph decided to make a career as a
                  model.
                </Ex>
                <br />
                <Ex>
                  <strong>Having seen</strong> the film before, I knew what was going to happen.
                </Ex>
              </>,
            ],
            [
              "To talk about actions happening at the same time (present participles)",
              <Ex key="ex">
                <strong>Waiting</strong> for the show to begin, I felt really nervous.
              </Ex>,
            ],
            [
              "To replace some relative clauses (present and past participles)",
              <>
                <Ex>
                  Imagine being the person <strong>directing</strong> a big budget film! (= Imagine
                  being the person <strong>who is directing</strong> a big budget film!)
                </Ex>
                <br />
                <Ex>
                  The person <strong>chosen</strong> for the part will be contacted by phone. (= The
                  person <strong>who is chosen</strong> for the part will be contacted by phone.)
                </Ex>
              </>,
            ],
            [
              "To talk about past actions happening in sequence (perfect participles)",
              <Ex key="ex">
                <strong>Having finished</strong> my homework, I decided to go to the cinema.
              </Ex>,
            ],
            [
              "As an alternative passive form (past participles)",
              <Ex key="ex">
                <strong>Made</strong> to wait, the actor began to get very annoyed.
              </Ex>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            You have to be careful that the participle and the rest of the sentence both refer to
            the same subject.
          </p>
          <p>
            <Ex>✓ Watching TV, I saw a news report about Hollywood.</Ex>
          </p>
          <p>
            <Ex>
              ✗ <s>Watching TV, a news report came on about Hollywood.</s>
            </Ex>
          </p>
        </WatchOut>
      </Rule>
    </article>
  );
}
