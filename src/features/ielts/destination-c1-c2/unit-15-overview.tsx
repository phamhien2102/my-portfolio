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

export function Unit15Overview() {
  return (
    <article id="c1-u15-overview" className="c1-overview c1-u15-overview">
      <h2>Unit 15 · Grammar · Adjectives and adverbs</h2>

      <section className="c1-rule">
        <h3>Position of adjectives</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>Before a noun</th>
              <td>
                <em>
                  I love your <strong>new</strong> house.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                After verbs such as{" "}
                <i>appear, be, become, feel, get, grow, look, seem, smell, sound, taste</i> and{" "}
                <i>turn</i>
              </th>
              <td>
                <em>
                  The material this dress is made out of <strong>feels rough</strong>.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <ul>
            <li>
              The verbs in the table above are not normally followed by adverbs. However, some of
              them can be followed by adverbs when the verb refers to an action.
              <br />
              <em>
                ✓ She <strong>looked angrily</strong> at the man behind the counter.
              </em>
            </li>
            <li>
              After <i>as, how, so, this</i> (= so), <i>that</i> (= so) and <i>too</i>, adjectives
              come before the article.
              <br />
              <em>
                ✓ I could never live in as <strong>crowded a city</strong> as Tokyo.
                <br />✓ Tokyo&apos;s so/that <strong>crowded a city</strong> that I&apos;d hate to
                live there.
                <br />✓ How <strong>crowded a city</strong> is Tokyo?
                <br />✓ I could never live in Tokyo – it&apos;s too <strong>crowded a city</strong>.
              </em>
            </li>
            <li>
              Some adjectives only appear after a verb and not before a noun. These include
              adjectives beginning with <i>a-</i>, such as{" "}
              <i>afraid, aghast, alike, alive, alone, asleep, awake,</i> etc.
              <br />
              <em>
                ✓ A boy was <strong>asleep</strong> in the street.
                <br />✗ There was an <strong>asleep</strong> boy in the street.
              </em>
            </li>
          </ul>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Position of multiple adjectives</h3>
        <p>
          When more than one adjective is used before a noun, they usually appear in the following
          order, sometimes separated by commas:{" "}
          <strong>judgement, size, shape, colour, origin, material, purpose</strong>
        </p>
        <p>
          <em>
            We&apos;ve got a <strong>lovely little wooden</strong> cabin in the mountains.
            <br />I love your <strong>long, red, Chinese, silk</strong> curtains.
            <br />
            What you need for your living room is a <strong>large oak dining</strong> table.
          </em>
        </p>
      </section>

      <section className="c1-rule">
        <h3>Adjectives used as nouns</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>To refer to members of a general social group</th>
              <td>
                <em>
                  We need to provide better housing for <strong>the poor</strong>.
                </em>
              </td>
            </tr>
            <tr>
              <th>To refer to members of a specific group</th>
              <td>
                <em>
                  When the building collapsed, <strong>the injured</strong> were rushed to hospital.
                </em>
              </td>
            </tr>
            <tr>
              <th>To refer to some nationalities</th>
              <td>
                <em>
                  <strong>The French</strong> have introduced new housing regulations in Paris.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>Position of adverbs</h3>
        <p>
          There are three places in a clause where an adverb (or adverbial phrase) might appear: at
          the beginning, at the end and with the verb. Different kinds of adverb go in different
          positions, and some may go in more than one position.
        </p>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>Adverbs do not normally appear between a verb and its direct object.</th>
              <td>
                <em>
                  ✗ They built very quickly the house.
                  <br />✓ They built the house <strong>very quickly</strong>.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                With verbs formed using auxiliary verbs, the adverb normally follows the (first)
                auxiliary.
              </th>
              <td>
                <em>
                  ✓ The town <strong>has always been</strong> popular with tourists.
                  <br />✓ Our house <strong>will probably have been decorated</strong> by the time
                  you get there.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                Adverbs of frequency (<i>always, often,</i> etc) follow auxiliary verbs and{" "}
                <i>be</i> and come before other verbs.
              </th>
              <td>
                <em>
                  ✓ I&apos;m <strong>rarely</strong> in the city centre.
                  <br />✓ I <strong>rarely</strong> go to the city centre.
                </em>
              </td>
            </tr>
            <tr>
              <th>Connecting adverbs usually go at the beginning of a clause.</th>
              <td>
                <em>
                  ✓ We bought it as an investment; <strong>then</strong>, all the property prices in
                  the area fell.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>Comparisons</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>Comparative: to compare things or people that are different</th>
              <td>
                <em>
                  Your flat is much <strong>bigger</strong> and <strong>more comfortable</strong>{" "}
                  than ours.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                Superlative: to compare one member of a group of people or things with the whole
                group
              </th>
              <td>
                <em>
                  Mexico City is probably my <strong>least favourite</strong> city.
                  <br />I think my home town is the <strong>best</strong> place in the world.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>Comparative and superlative modifiers</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>
                Modifiers with comparatives:{" "}
                <i>
                  (quite) a bit, a great deal, a good deal, a little, (quite) a lot, any,
                  considerably, even, far, just, little, much, no, slightly, somewhat
                </i>
              </th>
              <td>
                <em>
                  This area has become <strong>considerably more</strong> crowded and{" "}
                  <strong>far</strong> noisier in the last ten years.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                Modifiers with superlatives:{" "}
                <i>by far, far and away, easily, far from, much, quite</i>
              </th>
              <td>
                <em>
                  If you ask me, Ladybridge is <strong>easily</strong> the nicest area of town to
                  live in.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="c1-rule">
        <h3>Structures used to make comparisons</h3>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>
                <i>(nearly/almost/just/half/twice/easily/etc) as … as</i>
              </th>
              <td>
                <em>
                  Platinum is about <strong>twice as</strong> expensive <strong>as</strong> gold.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>not (nearly/quite) as/so … as</i>
              </th>
              <td>
                <em>
                  Iron <strong>isn&apos;t nearly as</strong> hard <strong>as</strong> diamond.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>nothing like as … as / nowhere near as … as</i>
              </th>
              <td>
                <em>
                  Iron is <strong>nothing like as / nowhere near as</strong> hard{" "}
                  <strong>as</strong> diamond.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                <i>the … , the …</i>
              </th>
              <td>
                <em>
                  <strong>The taller</strong> the building, <strong>the greater</strong> the fire
                  risk.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <p>
            <em>
              ✓ Paper is <strong>not nearly as</strong> strong <strong>as</strong> plastic. (large
              difference between the things being referred to)
              <br />✓ Gold is <strong>not quite as</strong> valuable <strong>as</strong> it was last
              month. (small difference between the things being referred to)
            </em>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Gradable and ungradable adjectives</h3>
        <p>
          Ungradable adjectives describe qualities which are extreme and which cannot be
          &apos;more&apos; or &apos;less&apos;, eg{" "}
          <i>
            amazing, dead, exhausted, fantastic, helpless, impossible, incredible, necessary,
            perfect, pointless, right, splendid, unacceptable, wonderful, wrong,
          </i>{" "}
          etc. Other adjectives are gradable.
        </p>
        <table className="d1-grammar-table">
          <tbody>
            <tr>
              <th>
                Modifiers with ungradable adjectives:{" "}
                <i>absolutely, completely, quite, totally, utterly,</i> etc
              </th>
              <td>
                <em>
                  After working on the building site all day, Tim was{" "}
                  <strong>absolutely exhausted</strong>.
                </em>
              </td>
            </tr>
            <tr>
              <th>
                Modifiers with gradable adjectives:{" "}
                <i>a bit, a little, fairly, quite, really, too, very,</i> etc
              </th>
              <td>
                <em>
                  Pete was <strong>a bit tired</strong> after working on the building site all day,
                  but it wasn&apos;t too bad.
                </em>
              </td>
            </tr>
          </tbody>
        </table>
        <WatchOut>
          <p>
            When <i>quite</i> is used with gradable adjectives, it means &apos;rather, fairly&apos;.
            When <i>quite</i> is used with ungradable adjectives, it means &apos;absolutely,
            completely&apos;.
          </p>
          <p>
            <em>
              ✓ Our flat&apos;s <strong>quite nice</strong>, but not perfect.
              <br />✓ I love your flat! The balconies are <strong>quite splendid</strong>!
            </em>
          </p>
        </WatchOut>
      </section>

      <section className="c1-rule">
        <h3>Confusing cases</h3>
        <p>
          Some words have the same form as an adjective and as an adverb and some also form
          adjectives with <i>-ly</i>. The different forms can have different meanings. These
          include:
        </p>
        <ul>
          <li>
            <i>fair / fairly</i>
          </li>
          <li>
            <i>free / freely</i>
          </li>
          <li>
            <i>late / lately</i>
          </li>
          <li>
            <i>straight</i>
          </li>
          <li>
            <i>fine / finely</i>
          </li>
          <li>
            <i>high / highly</i>
          </li>
          <li>
            <i>short / shortly</i>
          </li>
          <li>
            <i>right / rightly</i>
          </li>
          <li>
            <i>fast</i>
          </li>
          <li>
            <i>well</i>
          </li>
          <li>
            <i>hard / hardly</i>
          </li>
          <li>
            <i>wide / widely</i>
          </li>
          <li>
            <i>near / nearly</i>
          </li>
        </ul>
        <p>
          <em>
            ✓ Sandstone is not a very <strong>hard</strong> material.
            <br />✓ I could <strong>hardly</strong> hear the music.
            <br />✓ Hit it too <strong>hard</strong> and you&apos;ll break it.
            <br />✗ Hit it too <strong>hardly</strong> and you&apos;ll break it.
          </em>
        </p>
        <WatchOut>
          <p>
            Some adjectives end in <i>-ly</i>, eg{" "}
            <i>costly, deadly, friendly, likely, lively, lonely, lovely</i>. They do not form
            adverbs, but we often use a phrase such as <i>in a … way</i> to describe how something
            is done.
          </p>
          <p>
            <em>
              ✓ She looked at me <strong>in a very friendly way</strong>.
            </em>
          </p>
        </WatchOut>
      </section>
    </article>
  );
}
