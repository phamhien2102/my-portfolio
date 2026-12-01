import { WatchOut } from "./watch-out";
import { HelpfulHints } from "./helpful-hints";
import { Unit1Practice } from "./unit-1-practice";

function GrammarTable({
  label,
  headings,
  rows,
}: {
  label: string;
  headings: string[];
  rows: string[][];
}) {
  return (
    <table className="d1-grammar-table" aria-label={label}>
      <thead>
        <tr>
          {headings.map((heading) => (
            <th scope="col" key={heading}>
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([heading, ...cells]) => (
          <tr key={heading}>
            <th scope="row">{heading}</th>
            {cells.map((cell) => (
              <td key={cell}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Unit1Chapters() {
  return (
    <>
      <section id="d1-u1-overview" className="chapter d1-chapter">
        <h1>Unit 1 · Present simple, present continuous, stative verbs</h1>
        <p className="lead">
          Learn when to use each present tense, then apply it in exercises A–F.
        </p>
        <ul>
          <li>
            <a href="#d1-u1-present-simple">Present simple</a> for routines, states, and general
            truths.
          </li>
          <li>
            <a href="#d1-u1-present-continuous">Present continuous</a> for actions in progress and
            temporary situations.
          </li>
          <li>
            <a href="#d1-u1-stative">Stative verbs</a> for feelings, thoughts, and other states.
          </li>
          <li>
            <a href="#d1-u1-mixed">Practice A–F</a>
          </li>
        </ul>
      </section>

      <section id="d1-u1-present-simple" className="chapter d1-chapter">
        <h1>Present simple</h1>
        <h2>Form</h2>
        <GrammarTable
          label="Present simple forms"
          headings={["Form", "I / you / we / they", "He / she / it"]}
          rows={[
            ["Statement", "They play", "She plays"],
            ["Negative", "They do not (don’t) play", "She does not (doesn’t) play"],
            ["Question", "Do they play?", "Does she play?"],
          ]}
        />
        <h2>Use</h2>
        <GrammarTable
          label="Uses of the present simple"
          headings={["Use", "Example"]}
          rows={[
            ["Present habits", "Marsha goes to dance lessons every Saturday."],
            ["Permanent situations", "Does Dan work at the cinema?"],
            ["States", "I like the new James Bond film."],
            ["General truths", "You play chess with 32 pieces."],
          ]}
        />
        <HelpfulHints chapter="d1-u1-present-simple" />
        <WatchOut chapter="d1-u1-present-simple" />
      </section>

      <section id="d1-u1-present-continuous" className="chapter d1-chapter">
        <h1>Present continuous</h1>
        <h2>Form</h2>
        <GrammarTable
          label="Present continuous forms"
          headings={["Form", "I", "He / she / it", "You / we / they"]}
          rows={[
            ["Statement", "I am playing", "She is playing", "They are playing"],
            ["Negative", "I’m not playing", "She isn’t playing", "They aren’t playing"],
            ["Question", "Am I playing?", "Is she playing?", "Are they playing?"],
          ]}
        />
        <h2>Use</h2>
        <GrammarTable
          label="Uses of the present continuous"
          headings={["Use", "Example"]}
          rows={[
            ["Actions happening now", "Jan is watching a DVD upstairs."],
            ["Temporary situations", "She is working at the museum until the end of the month."],
            [
              "Annoying habits with always",
              "My brother is always borrowing my CDs without asking!",
            ],
          ]}
        />
        <HelpfulHints chapter="d1-u1-present-continuous" />
      </section>

      <section id="d1-u1-stative" className="chapter d1-chapter">
        <h1>Stative verbs</h1>
        <p>
          Use the present simple for verbs that express feelings, thoughts, possession, or other
          states.
        </p>
        <p>
          For example, <em>I like reading books in my free time.</em>
        </p>
        <h2>Common stative verbs</h2>
        <p>
          appear, be, believe, belong to, hate, have, include, know, like, love, need, prefer, see,
          seem, taste, think, understand, want
        </p>
        <WatchOut chapter="d1-u1-stative" />
      </section>

      <section id="d1-u1-mixed" className="chapter d1-chapter">
        <h1>Unit 1 · Practice A–F</h1>
        <Unit1Practice />
      </section>
    </>
  );
}
