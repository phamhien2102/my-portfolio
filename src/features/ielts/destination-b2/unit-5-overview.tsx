import type { ReactNode } from "react";
import "../destination-c1-c2/course.css";

function FormTable({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <table className="d1-grammar-table">
      <tbody>
        {rows.map(([label, form]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{form}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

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

export function Unit5Overview() {
  return (
    <article id="b2-u5-overview" className="c1-overview c1-u1-overview">
      <h2>Unit 5 · Grammar · Future time</h2>
      <p>Future time / present tenses in time clauses / prepositions of time and place</p>

      <Rule title="Expressing the future: will/won't and be going to">
        <p>
          There is sometimes little difference in meaning between <strong>will</strong> and{" "}
          <strong>be going to</strong>. It is often just a matter of formality.{" "}
          <strong>Will</strong> is generally more formal than <strong>be going to</strong>.
        </p>
        <UseTable
          rows={[
            [
              "Facts about the future",
              <>
                The website <strong>will</strong> come online next week. (more formal)
                <br />
                The website&apos;s <strong>going to</strong> come online next week. (more informal)
              </>,
            ],
            [
              "Predictions not based on present evidence",
              <>
                In the future, everyone <strong>will</strong> have their own flying car. (more
                formal)
                <br />
                In the future, everyone <strong>is going to</strong> have their own flying car.
                (more informal)
              </>,
            ],
            [
              "Decisions made at the moment of speaking",
              <>
                I&apos;ve decided! I <strong>won&apos;t</strong> get a new DVD player just yet.
                (emphasising the decision)
                <br />
                I&apos;ve decided! I&apos;m <strong>not going to</strong> get a new DVD player just
                yet. (emphasising the intention)
              </>,
            ],
          ]}
        />
        <p>
          Sometimes it is more appropriate to use <em>will</em> rather than <em>be going to</em>.
        </p>
        <UseTable
          rows={[
            [
              "Offers and suggestions",
              <>
                I&apos;<strong>ll</strong> help you with your physics homework, if you like.
              </>,
            ],
            [
              "Requests",
              <>
                <strong>Will</strong> you help me with my physics homework?
              </>,
            ],
            [
              "Most first conditional sentences",
              <>
                If we get a computer, we&apos;<strong>ll</strong> be able to surf the Internet.
              </>,
            ],
          ]}
        />
        <WatchOut>
          <p>
            With offers and suggestions in the question form, we do not use <strong>will</strong>{" "}
            with <em>I</em> and <em>we</em>. We use <strong>shall</strong>.
          </p>
          <p>
            <em>
              ✓ <strong>Shall</strong> I help you with your physics homework?
            </em>
          </p>
          <p>
            <em>
              ✗ <s>Will I help you with your physics homework?</s>
            </em>
          </p>
        </WatchOut>
        <p>
          Sometimes it is more appropriate to use <em>be going to</em> rather than <em>will</em>.
        </p>
        <UseTable
          rows={[
            [
              "Plans and intentions (which you already have when you speak)",
              <>
                I&apos;m <strong>going to</strong> be a famous doctor one day!
              </>,
            ],
            [
              "Predictions based on present evidence",
              <>
                It sounds like the plane&apos;s <strong>going to</strong> take off in a few minutes.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Expressing the future: present continuous">
        <UseTable
          rows={[
            [
              "Arrangements made before the moment of speaking",
              <>
                <strong>Are</strong> they <strong>installing</strong> the new computers next week?
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Expressing the future: present simple">
        <UseTable
          rows={[
            [
              "Timetables, arrangements and fixed events (which the speaker cannot change)",
              <>
                The bus to the science museum <strong>leaves</strong> at 8 o&apos;clock tomorrow
                morning.
              </>,
            ],
            [
              <>
                After <em>if</em> in first conditional and zero conditional sentences
              </>,
              <>
                If technology <strong>continues</strong> to advance so quickly, what will life be
                like in a hundred years?
              </>,
            ],
            [
              "After certain time expressions (see below)",
              <>
                We&apos;ll find out as soon as we <strong>get</strong> to the lab.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Expressing the future: future perfect simple">
        <FormTable rows={[["Form", <>will/won&apos;t + have + past participle</>]]} />
        <UseTable
          rows={[
            [
              "Actions which are completed some time between now and a point in the future",
              <>
                I&apos;ll <strong>have finished</strong> my chemistry homework by the time you come
                home.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Expressing the future: future continuous">
        <FormTable rows={[["Form", <>will/won&apos;t + be + -ing form</>]]} />
        <UseTable
          rows={[
            [
              "Actions in progress at a point in the future",
              <>
                This time next week, I&apos;ll <strong>be taking</strong> my biology exam.
              </>,
            ],
            [
              "Habits or repeated actions at a point in the future",
              <>
                In the future, we&apos;ll all <strong>be flying</strong> around using jet-packs.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Expressing the future: future perfect continuous">
        <FormTable rows={[["Form", <>will/won&apos;t + have + been + -ing form</>]]} />
        <UseTable
          rows={[
            [
              "Actions in progress up to a point in the future",
              <>
                At seven o&apos;clock, I&apos;ll <strong>have been doing</strong> my chemistry
                homework for three hours!
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Present tenses in time clauses">
        <p>
          In time clauses, we do not use <em>will</em> or <em>be going to</em> immediately after
          some time words and phrases. We use a present tense (present simple, present continuous or
          present perfect) to talk about the future.
        </p>
        <UseTable
          useHeader="Time words and phrases"
          rows={[
            [
              "when",
              <>
                It&apos;ll be wonderful <strong>when</strong> scientists{" "}
                <strong>find / have found</strong> a cure for cancer.
              </>,
            ],
            [
              "as soon as",
              <>
                Let me know <strong>as soon as</strong> your new computer{" "}
                <strong>arrives / has arrived</strong>.
              </>,
            ],
            [
              "before",
              <>
                It&apos;ll be several years <strong>before</strong> we{" "}
                <strong>send / we&apos;ve sent</strong> a manned mission to Mars.
              </>,
            ],
            [
              "after",
              <>
                Let&apos;s go for a pizza <strong>after</strong> we <strong>go / have been</strong>{" "}
                to the natural history museum.
              </>,
            ],
            [
              "until / till",
              <>
                The rocket won&apos;t be launched <strong>until</strong> they{" "}
                <strong>do / have done</strong> a final check.
              </>,
            ],
            [
              "while",
              <>
                Think of me <strong>while</strong> you <strong>travel / are travelling</strong> to
                the Moon!
              </>,
            ],
            [
              "once",
              <>
                We&apos;ll stop for petrol <strong>once</strong> we{" "}
                <strong>pass / we&apos;ve passed</strong> Cambridge.
              </>,
            ],
          ]}
        />
      </Rule>

      <Rule title="Prepositions of time and place">
        <FormTable
          rows={[
            [
              "Key prepositions of time",
              <>
                (from) Monday <strong>to</strong> Friday · <strong>on</strong> Monday ·{" "}
                <strong>on</strong> my birthday/Easter Sunday/etc · <strong>in</strong> July ·{" "}
                <strong>on</strong> September 20th · <strong>in</strong> 2008 ·{" "}
                <strong>in (the)</strong> summer · <strong>at</strong> three o&apos;clock ·{" "}
                <strong>in/for</strong> an hour · <strong>at</strong> the moment ·{" "}
                <strong>in</strong> the morning/afternoon/evening · <strong>at</strong> night ·{" "}
                <strong>in/on</strong> time · just <strong>in</strong> time <strong>for</strong> ·{" "}
                <strong>in</strong> the beginning/end · <strong>at</strong> the beginning/end{" "}
                <strong>of</strong> · <strong>at</strong> the age <strong>of</strong> ·{" "}
                <strong>at</strong> the weekend · <strong>next/last</strong> week
              </>,
            ],
            [
              "Key prepositions of place",
              <>
                turn right <strong>at</strong> a place · sit <strong>on</strong> sth · go{" "}
                <strong>in(to)</strong> a building · wait <strong>in(side)</strong> a building ·
                arrive <strong>in</strong> London/Greece · arrive <strong>at</strong> the stadium ·{" "}
                <strong>in/on/at</strong> the corner (of) · come/go/walk/etc <strong>to</strong> a
                place · <strong>next to/beside/by</strong> the building · <strong>at/on</strong> the
                front/back <strong>of</strong> · <strong>in front of/behind</strong> the station ·
                go <strong>out of</strong> a building · go <strong>towards</strong> the station ·{" "}
                <strong>between</strong> the two buildings · <strong>opposite</strong> the station
              </>,
            ],
          ]}
        />
        <div className="c1-us-uk">
          <strong>US vs UK Grammar</strong>
          <ul>
            <li>
              Speakers of American English do not always use <strong>on</strong> before days of the
              week.{" "}
              <em>
                US: We&apos;ve got a biology test Monday / on Monday. · UK: We&apos;ve got a biology
                test <strong>on</strong> Monday.
              </em>
            </li>
            <li>
              Speakers of American English often say &apos;Monday <strong>through</strong>{" "}
              Friday&apos;.{" "}
              <em>
                US: I&apos;m going to be on a field trip Monday <strong>through</strong> Friday. ·
                UK: I&apos;m going to be on a field trip <strong>from</strong> Monday{" "}
                <strong>to</strong> Friday.
              </em>
            </li>
          </ul>
        </div>
      </Rule>
    </article>
  );
}
