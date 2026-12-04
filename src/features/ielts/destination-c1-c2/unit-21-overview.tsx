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

export function Unit21Overview() {
  return (
    <article id="c1-u21-overview" className="c1-overview c1-u21-overview">
      <h2>Unit 21 · Grammar · Noun phrases</h2>

      <section className="c1-rule">
        <h3>Countable nouns</h3>
        <ul>
          <li>
            Countable nouns have a singular and plural form.
            <br />
            <em>
              ✓ That <strong>painting</strong> is amazing.
              <br />✓ Those <strong>paintings</strong> are dreadful.
            </em>
          </li>
          <li>
            Some countable nouns …
            <ul>
              <li>
                have irregular plurals, eg <i>person/people</i>, <i>mouse/mice</i>.
              </li>
              <li>
                do not change in their plural form, eg <i>the sheep is …</i>, <i>the sheep are …</i>
                .
              </li>
            </ul>
          </li>
          <li>
            With hyphenated countable nouns, we usually form the plural by pluralising the key word,
            eg <i>brothers-in-law</i> and <i>over-achievers</i>.
          </li>
          <li>
            With organisations and groups of people (eg <i>group/team/etc</i>), it often makes no
            difference whether the verb is singular or plural.
            <br />
            <em>✓ The government is/are not doing anything to help the arts.</em>
          </li>
          <li>
            With some countable nouns, when we want to refer to a group, we use certain phrases
            ending in <i>of</i>. These include: <i>a flock of birds/sheep</i>,{" "}
            <i>a herd of cows/elephants</i>, <i>a pack of cards/dogs</i>,{" "}
            <i>a bunch of flowers/grapes/keys</i>, <i>a set of encyclopaedias/keys</i>
          </li>
        </ul>
      </section>

      <section className="c1-rule">
        <h3>Singular uncountable nouns</h3>
        <ul>
          <li>
            Singular uncountable nouns only have a singular form. They only take verbs in the
            singular.
            <br />
            <em>
              ✓ Is the <strong>information</strong> reliable?
            </em>
          </li>
          <li>
            Singular uncountable nouns include: <i>advice</i>, <i>blood</i>, <i>bread</i>,{" "}
            <i>furniture</i>, <i>hair</i>, <i>information</i>, <i>jewellery</i>, <i>knowledge</i>,{" "}
            <i>luggage</i>, <i>milk</i>, <i>money</i>, <i>news</i>, <i>permission</i>,{" "}
            <i>respect</i>, <i>water</i>
          </li>
          <li>
            With singular uncountable nouns, if we want to describe one particular item, we have to
            use a phrase ending in <i>of</i> before the noun. Common phrases include:{" "}
            <i>a bar of chocolate/soap</i>, <i>a bit of help/advice</i>, <i>a blade of grass</i>,{" "}
            <i>a block of concrete</i>, <i>a breath of fresh air</i>, <i>a drop of water</i>,{" "}
            <i>a grain of salt/sand</i>, <i>a gust of wind</i>, <i>a loaf of bread</i>,{" "}
            <i>a lump of sugar</i>, <i>a piece of bread/information</i>, <i>a scrap of paper</i>,{" "}
            <i>a sheet of paper</i>, <i>a slice of bread/cheese</i>, <i>a speck of dust/dirt</i>,{" "}
            <i>a spot of ink</i>
          </li>
        </ul>
      </section>

      <section className="c1-rule">
        <h3>Plural uncountable nouns</h3>
        <ul>
          <li>
            Plural uncountable nouns only have a plural form. They only take verbs in the plural.
            <br />
            <em>
              ✓ The <strong>scissors aren&apos;t</strong> on the table.
            </em>
          </li>
          <li>
            Plural uncountable nouns include: <i>arms</i>, <i>binoculars</i>, <i>cattle</i>,{" "}
            <i>clothes</i>, <i>congratulations</i>, <i>earnings</i>, <i>glasses</i>, <i>goods</i>,{" "}
            <i>groceries</i>, <i>jeans</i>, <i>odds</i>, <i>pants</i>, <i>pliers</i>,{" "}
            <i>premises</i>, <i>pyjamas</i>, <i>regards</i>, <i>remains</i>, <i>savings</i>,{" "}
            <i>scales</i>, <i>scissors</i>, <i>shorts</i>, <i>surroundings</i>, <i>thanks</i>,{" "}
            <i>tights</i>, <i>trousers</i>, <i>valuables</i>
          </li>
          <li>
            With plural uncountable nouns, we can sometimes use <i>a pair of</i>, usually when we
            see something as having two parts/legs/etc, eg{" "}
            <i>a pair of binoculars/trousers/scissors/etc</i>.
          </li>
        </ul>

        <WatchOut>
          <ul>
            <li>
              Some uncountable nouns end in <i>-s</i> but are singular, eg <i>diabetes</i>,{" "}
              <i>news</i>, <i>physics</i>, <i>politics</i>.
            </li>
            <li>
              Many nouns are countable with one meaning and uncountable with another meaning. These
              include: <i>cake</i>, <i>chicken</i>, <i>chocolate</i>, <i>damage</i>, <i>glass</i>,{" "}
              <i>hair</i>, <i>paper</i>, <i>time</i>, <i>wood</i>, <i>work</i>
              <br />
              <em>
                ✓ The table is made of <strong>wood</strong>. (uncountable, = the material)
                <br />✓ It&apos;s a picture of a local <strong>wood</strong>. (countable, = a small
                forest)
              </em>
            </li>
            <li>
              Some nouns which are usually uncountable are used as countable nouns in certain
              expressions, eg <i>a knowledge of</i>, <i>a great help</i>.
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Quantifiers</h3>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <thead>
              <tr>
                <th scope="col">Quantifiers only used with countable nouns</th>
                <th scope="col">Quantifiers only used with singular uncountable nouns</th>
                <th scope="col">Quantifiers used with all nouns</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <i>a couple of (the)</i>, <i>a number of</i>, <i>another (of the)</i>,{" "}
                  <i>both (of) (the)</i>, <i>each (of the)</i>, <i>either (of the)</i>, <i>every</i>
                  , <i>neither (of the)</i>, <i>the entire</i>, <i>the whole (of) (the)</i>,{" "}
                  <i>(a) few (of the)</i>, <i>only a few (of the)</i>, <i>half (of) (the)</i>,{" "}
                  <i>many (of the)</i>, <i>several (of the)</i>
                </td>
                <td>
                  <i>an amount of</i>, <i>a great deal of</i>, <i>a little (of the)</i>,{" "}
                  <i>little (of the)</i>, <i>much (of the)</i>, <i>only a little (of the)</i>
                </td>
                <td>
                  <i>all (of) (the)</i>, <i>a lot of / lots of (the)</i>, <i>any (of the)</i>,{" "}
                  <i>enough (of the)</i>, <i>more (of the)</i>, <i>most (of the)</i>, <i>no</i>,{" "}
                  <i>none (of the)</i>, <i>plenty of (the)</i>, <i>some (of the)</i>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WatchOut>
          <ul>
            <li>
              <i>a few</i> = some; <i>few</i> = not many; <i>only a few</i> = not many
            </li>
            <li>
              <i>little</i> + countable noun = small; <i>little</i> + uncountable noun = not much;{" "}
              <i>a little</i> + uncountable noun = some
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>
          Indefinite articles: <i>a/an</i>
        </h3>
        <p>With singular countable nouns</p>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <tbody>
              <tr>
                <th scope="row">talking about one thing, but not being specific</th>
                <td>
                  <em>
                    I&apos;d like to go to a concert tonight but there&apos;s nothing good on.
                  </em>
                </td>
              </tr>
              <tr>
                <th scope="row">mentioning something for the first time</th>
                <td>
                  <em>I&apos;ve had a great idea!</em>
                </td>
              </tr>
              <tr>
                <th scope="row">talking about things generally (formal)</th>
                <td>
                  <em>A poet sees the world differently. (= Poets see … )</em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WatchOut>
          <ul>
            <li>
              We use <i>a</i> before a consonant sound, and <i>an</i> before a vowel sound. It is
              the sound and not the spelling that is important (eg <i>a unique experience</i>,{" "}
              <i>an umbrella</i>).
            </li>
            <li>
              We use <i>a/an</i> to show what group someone or something belongs to, or to classify
              it/him/her.
              <br />
              <em>✓ Liz is a modernist.</em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>
          Definite article: <i>the</i>
        </h3>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <tbody>
              <tr>
                <th scope="row">singular countable nouns · being specific</th>
                <td>
                  <em>Is that the band you were talking about?</em>
                </td>
              </tr>
              <tr>
                <th scope="row">singular countable nouns · talking generally (formal)</th>
                <td>
                  <em>The guitar is one of the oldest musical instruments. (= Guitars are … )</em>
                </td>
              </tr>
              <tr>
                <th scope="row">plural countable and uncountable nouns · being specific</th>
                <td>
                  <em>The scales are balanced to symbolise equality.</em>
                </td>
              </tr>
              <tr>
                <th scope="row">singular uncountable nouns · being specific</th>
                <td>
                  <em>Who did the publicity for the show?</em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  with some adjectives to mean groups of people · talking generally (formal)
                </th>
                <td>
                  <em>Pop music has always appealed more to the young than the old.</em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WatchOut>
          <ul>
            <li>
              We often use <i>the</i> with physical things that are unique (eg <i>the moon</i>,{" "}
              <i>the Queen</i>).
            </li>
            <li>
              We often use <i>the</i> with superlatives (eg <i>the best</i>) and cardinal numbers
              (eg <i>the first</i>).
            </li>
            <li>
              We can use <i>the</i> to mean the well-known or the famous.
              <br />
              <em>
                ✓ I bumped into Damian Hirst, the artist, in the supermarket. (= the well-known
                artist)
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Zero article: no article at all</h3>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <tbody>
              <tr>
                <th scope="row">With plural countable and uncountable nouns · talking generally</th>
                <td>
                  <em>Don&apos;t let your young child use scissors unsupervised.</em>
                </td>
              </tr>
              <tr>
                <th scope="row">With singular uncountable nouns · talking generally</th>
                <td>
                  <em>An artist always needs inspiration.</em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <WatchOut>
          <p>
            We often use no article for concepts (ie not physical things), eg <i>society</i>,{" "}
            <i>space</i>, <i>nature</i>.
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Articles by category and with particular phrases and expressions</h3>
        <div className="c1-table-scroll">
          <table className="d1-grammar-table c1-detail-table">
            <thead>
              <tr>
                <th scope="col" />
                <th scope="col">indefinite article</th>
                <th scope="col">definite article</th>
                <th scope="col">zero article</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Time</th>
                <td>
                  <i>in an hour</i>, <i>in a second</i>
                </td>
                <td>
                  <i>in the 1840s</i>, <i>in the winter</i>, <i>in the afternoon</i>
                </td>
                <td>
                  <i>in 2010</i>, <i>in winter</i>, <i>in December</i>, <i>on Tuesday</i>,{" "}
                  <i>at night</i>
                </td>
              </tr>
              <tr>
                <th scope="row">People and work</th>
                <td>
                  <i>have a job</i>, <i>work as a teacher</i>,{" "}
                  <i>I met a very nice American last night</i>
                </td>
                <td>
                  <i>the King</i>, <i>the Principal</i>, <i>the President</i>, <i>the British</i>
                </td>
                <td>
                  <i>Russians</i>, <i>become President</i>, <i>go to work</i>, <i>be at work</i>,{" "}
                  <i>have work to do</i>
                </td>
              </tr>
              <tr>
                <th scope="row">Places</th>
                <td>
                  <i>Is there a beach near here?</i>
                </td>
                <td>
                  <i>the Himalayas</i>, <i>the Pacific Ocean</i>, <i>the Seine</i>, <i>the Earth</i>
                  , <i>the Antarctic</i>, <i>the USA</i>, <i>the UK</i>, <i>the Scilly Isles</i>
                </td>
                <td>
                  <i>Mount Everest</i>, <i>Berlin</i>, <i>America</i>, <i>Antarctica</i>,{" "}
                  <i>Jupiter</i>, <i>Fleet Street</i>, <i>Lake Michigan</i>, <i>Mykonos</i>
                </td>
              </tr>
              <tr>
                <th scope="row">Public buildings</th>
                <td>
                  <i>Is there a bank near here?</i>
                </td>
                <td>
                  <i>the bank</i>, <i>the post office</i>, <i>go to the hospital/prison/school</i>{" "}
                  (as a visitor)
                </td>
                <td>
                  <i>go to school/hospital/prison</i> (as a student/patient/prisoner)
                </td>
              </tr>
              <tr>
                <th scope="row">Entertainment and sport</th>
                <td>
                  <i>Play us a song!</i>, <i>I&apos;ve got a tennis ball.</i>
                </td>
                <td>
                  <i>play the guitar</i>, <i>the media</i>, <i>on the radio</i>,{" "}
                  <i>go to the cinema</i>, <i>watch the TV</i>
                </td>
                <td>
                  <i>play tennis</i>, <i>play guitar</i>, <i>listen to music</i>,{" "}
                  <i>on television</i>, <i>watch TV</i>
                </td>
              </tr>
              <tr>
                <th scope="row">Organisations</th>
                <td>
                  <i>Does Switzerland have an army?</i>
                </td>
                <td>
                  <i>the BBC</i>, <i>the police</i>, <i>the emergency services</i>,{" "}
                  <i>the United Nations</i>
                </td>
                <td>
                  <i>NATO</i>
                </td>
              </tr>
              <tr>
                <th scope="row">Education</th>
                <td>
                  <i>have a lesson</i>, <i>take an exam</i>
                </td>
                <td>
                  <i>be in the first year</i>
                </td>
                <td>
                  <i>geography</i>, <i>be in class/year/form 5</i>
                </td>
              </tr>
              <tr>
                <th scope="row">Travel</th>
                <td>
                  <i>take a taxi</i>, <i>catch a bus/train</i>
                </td>
                <td>
                  <i>in the car/taxi</i>, <i>on the bus/plane</i>
                </td>
                <td>
                  <i>on foot</i>, <i>go home</i>, <i>go by car/plane</i>
                </td>
              </tr>
              <tr>
                <th scope="row">Health</th>
                <td>
                  <i>have a cold/cough/headache/toothache/stomach ache</i>
                </td>
                <td>
                  <i>have the flu/measles</i>
                </td>
                <td>
                  <i>have flu/measles/toothache/stomach ache</i>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
