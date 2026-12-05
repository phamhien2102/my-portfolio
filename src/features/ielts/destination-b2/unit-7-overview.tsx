import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

function UseTable({
  rows,
  useHeader = "Use",
}: {
  rows: [ReactNode, ReactNode][];
  useHeader?: string;
}) {
  return (
    <table className="d1-grammar-table">
      <thead>
        <tr>
          <th scope="col">{useHeader}</th>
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

export function Unit7Overview() {
  return (
    <article id="b2-u7-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 7 · Grammar · Articles / countable and uncountable nouns / quantifiers</h2>
      <p>Articles / countable and uncountable nouns / quantifiers</p>

      <Rule title="Indefinite article">
        <p>
          There are two indefinite articles in English: <strong>a</strong> and <strong>an</strong>.{" "}
          <strong>An</strong> is used before vowel sounds.
        </p>
        <UseTable
          rows={[
            [
              "Singular countable nouns (when we are not being specific or when we mention something for the first time)",
              <>
                There&apos;s <strong>a</strong> good film on TV tonight.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            Whether we use <em>an</em> or <em>a</em> depends on the sound, <strong>not</strong> the
            spelling.
          </p>
          <p>
            <em>
              ✓ The news is on TV in <strong>an</strong> hour. · ✗ The news is on TV in{" "}
              <s>a hour</s>.
            </em>
          </p>
          <p>
            <em>
              ✓ Being in a film was <strong>a</strong> unique experience for me. · ✗ Being in a film
              was <s>an unique</s> experience for me.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Definite article">
        <p>
          There is one definite article in English: <strong>the</strong>.
        </p>
        <UseTable
          rows={[
            [
              "Singular countable nouns (when we are being specific)",
              <>
                Where&apos;s <strong>the</strong> DVD you were talking about?
              </>,
            ],
            [
              "Singular countable nouns (when we are talking generally)",
              <>
                <strong>The</strong> radio seemed amazing to people at first.
              </>,
            ],
            [
              "Plural countable nouns (when we are being specific)",
              <>
                I didn&apos;t believe <strong>the</strong> rumours about the prime minister.
              </>,
            ],
            [
              "Uncountable nouns (when we are being specific)",
              <>
                I followed <strong>the</strong> advice my lawyer gave me.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            The way we say <em>the</em> changes depending on the sound at the start of the next
            word. Before a consonant sound (<em>the media, the USA, the programme</em>), we
            pronounce it /ðə/. Before a vowel sound (<em>the announcer, the actor, the editor</em>),
            we pronounce it /ði/.
          </p>
          <p>
            We often use <em>the</em> when we are talking about something there is only one of.
          </p>
          <p>
            <em>
              ✓ <strong>the</strong> sky, <strong>the</strong> sun, <strong>the</strong> moon,{" "}
              <strong>the</strong> Prince of Wales, <strong>the</strong> North Pole,{" "}
              <strong>the</strong> World Cup.
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Zero article">
        <p>
          We often don&apos;t use an article at all. This is sometimes called the{" "}
          <strong>zero article</strong>.
        </p>
        <UseTable
          rows={[
            [
              "Plural countable nouns (when we are talking generally)",
              <>Journalists often face dangerous situations.</>,
            ],
            [
              "Uncountable nouns (when we are talking generally)",
              <>News travels fast these days.</>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Articles in phrases and expressions">
        <p>
          Notice how we use articles in the following phrases and expressions. Many of these are
          examples of general categories. For example, <em>the River Thames</em> means that we use{" "}
          <em>the</em> for all rivers.
        </p>
        <UseTable
          rows={[
            [
              "Time",
              <>
                <strong>definite article:</strong> in <strong>the</strong> 1990s, in (
                <strong>the</strong>) summer, in <strong>the</strong> morning
                <br />
                <strong>zero article:</strong> in 2008, in June, on Friday, at night
              </>,
            ],
            [
              "People and work",
              <>
                <strong>indefinite article:</strong> have <strong>a</strong> job, work as{" "}
                <strong>a</strong> …
                <br />
                <strong>definite article:</strong> <strong>the</strong> queen, <strong>the</strong>{" "}
                principal, <strong>the</strong> president, <strong>the</strong> French
                <br />
                <strong>zero article:</strong> become president, go to work, be at work, have work
                to do, he&apos;s French
              </>,
            ],
            [
              "Places",
              <>
                <strong>definite article:</strong> <strong>the</strong> Alps, <strong>the</strong>{" "}
                Atlantic Ocean, <strong>the</strong> River Thames, <strong>the</strong> Earth,{" "}
                <strong>the</strong> Arctic, <strong>the</strong> USA, <strong>the</strong> UK,{" "}
                <strong>the</strong> Cyclades
                <br />
                <strong>zero article:</strong> Mount Everest, Paris, America, Mars/Venus/Jupiter
                etc, Oxford Street, Lake Superior, Crete
              </>,
            ],
            [
              "Entertainment and sport",
              <>
                <strong>definite article:</strong> <strong>the</strong> media, on{" "}
                <strong>the</strong> radio, play <strong>the</strong> guitar, go to{" "}
                <strong>the</strong> cinema, watch (<strong>the</strong>) TV
                <br />
                <strong>zero article:</strong> listen to music, on television, play tennis/football
                etc
              </>,
            ],
            [
              "Organisations",
              <>
                <strong>definite article:</strong> <strong>the</strong> army, <strong>the</strong>{" "}
                police, <strong>the</strong> fire brigade
              </>,
            ],
            [
              "Education",
              <>
                <strong>definite article:</strong> go to <strong>the</strong> school (as a visitor),
                be in <strong>the</strong> first year
                <br />
                <strong>zero article:</strong> go to school (as a student), be in Class 3B, maths
              </>,
            ],
            [
              "Travel",
              <>
                <strong>indefinite article:</strong> take <strong>a</strong> taxi, catch{" "}
                <strong>a/the</strong> bus
                <br />
                <strong>definite article:</strong> on <strong>the</strong> bus
                <br />
                <strong>zero article:</strong> on foot, go home, go by bus
              </>,
            ],
            [
              "Health",
              <>
                <strong>indefinite article:</strong> have <strong>a</strong> cold/headache/cough
                <br />
                <strong>definite article:</strong> have (<strong>the</strong>) flu/measles
                <br />
                <strong>zero article:</strong> have toothache
              </>,
            ],
            [
              "Public buildings",
              <>
                <strong>definite article:</strong> <strong>the</strong> bank, <strong>the</strong>{" "}
                tax office, go to <strong>the</strong> hospital/prison (as a visitor)
                <br />
                <strong>zero article:</strong> go to hospital/prison/church (as a
                patient/prisoner/worshipper)
              </>,
            ],
          ]}
        />
        <div className="c1-us-uk">
          <strong>US vs UK Grammar</strong>
          <ul>
            <li>
              Speakers of American English do not usually use <em>hospital</em> without an article.{" "}
              <em>
                US: The ambulance took Simon to <strong>the</strong> hospital. · UK: The ambulance
                took Simon to hospital.
              </em>
            </li>
          </ul>
        </div>
      </Rule>

      <Rule title="Countable and uncountable nouns">
        <UseTable
          useHeader="Type"
          rows={[
            [
              <>
                <strong>Countable nouns</strong>
                <br />• Use <em>a, the, some, many</em>
                <br />• Use a singular or plural verb
              </>,
              <>
                I want to be <strong>a journalist</strong>.
                <br />
                Where is <strong>the newspaper</strong>?
                <br />
                There are <strong>some</strong> good <strong>articles</strong> in the paper.
                <br />
                How <strong>many channels</strong> do you get?
              </>,
            ],
            [
              <>
                <strong>Uncountable nouns</strong>
                <br />• Use <em>the, some, much</em>
                <br />• Use a singular verb
              </>,
              <>
                Did you hear <strong>the news</strong>?
                <br />
                <strong>Some</strong> important <strong>news</strong> has just come in.
                <br />
                How <strong>much information</strong> do we have about it?
                <br />
                Your <strong>advice was</strong> very useful.
              </>,
            ],
          ]}
        />
        <p>
          <strong>Common uncountable nouns:</strong> advice, coffee, furniture, glass, hair,
          homework, information, knowledge, luggage, money, news, paper, work
        </p>
        <WatchOut>
          <p>
            Most uncountable nouns are singular, but a few are plural. These include{" "}
            <em>clothes, scissors, jeans, spectacles, trousers, groceries</em>, etc. With these
            words, we use a plural verb.
          </p>
          <p>
            <em>
              Oh, no! My new clothes <strong>are</strong> dirty!
            </em>
          </p>
          <p>Some nouns are countable with one meaning and uncountable with another meaning.</p>
          <p>
            <em>
              Do you think you could bring me <strong>a</strong> clean <strong>glass</strong>?{" "}
              (countable)
            </em>
          </p>
          <p>
            <em>
              We should make computer monitors out of recycled <strong>glass</strong>. (uncountable)
            </em>
          </p>
        </WatchOut>
      </Rule>

      <Rule title="Quantifiers">
        <UseTable
          useHeader="Quantifier"
          rows={[
            [
              <>
                <strong>many</strong>
                <br />
                countable nouns, usually in negative statements and questions
              </>,
              <>
                There aren&apos;t <strong>many</strong> programmes on TV that I find interesting.
              </>,
            ],
            [
              <>
                <strong>much</strong>
                <br />
                uncountable nouns, usually in negative statements and questions
              </>,
              <>
                My dad never shows <strong>much</strong> interest in the news.
              </>,
            ],
            [
              <>
                <strong>a lot of / lots of</strong>
                <br />
                countable and uncountable nouns in positive statements
              </>,
              <>
                That film has won <strong>a lot of / lots of</strong> awards.
                <br />
                What <strong>a lot of</strong> luggage you&apos;ve got!
              </>,
            ],
            [
              <>
                <strong>a few</strong>
                <br />
                countable nouns, means &apos;some&apos;
              </>,
              <>
                There have been <strong>a few</strong> scandals in the papers recently.
              </>,
            ],
            [
              <>
                <strong>a little</strong>
                <br />
                uncountable nouns, means &apos;some&apos;
              </>,
              <>
                They say that <strong>a little</strong> knowledge is a dangerous thing.
              </>,
            ],
            [
              <>
                <strong>few</strong>
                <br />
                countable nouns, means &apos;not many&apos;
              </>,
              <>
                Richard has <strong>few</strong> interests outside work.
              </>,
            ],
            [
              <>
                <strong>little</strong>
                <br />
                uncountable nouns, means &apos;not much&apos;
              </>,
              <>
                The police have <strong>little</strong> information about the robbery.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            The phrase <em>only a few</em> means &apos;not many&apos;. The phrase{" "}
            <em>only a little</em> means &apos;not much&apos;.
          </p>
          <p>
            <em>
              There are <strong>only a few</strong> programmes on TV that I like watching.
            </em>
          </p>
          <p>
            <em>
              There&apos;s <strong>only a little</strong> sugar left, so get some when you go out.
            </em>
          </p>
        </WatchOut>
      </Rule>
    </article>
  );
}
