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
      <section id="d1-u1-present-simple" className="chapter d1-chapter d1-grammar-chapter">
        <h1>Present simple</h1>
        <h2>Form</h2>
        <GrammarTable
          label="Present simple forms"
          headings={["statement", "negative", "question"]}
          rows={[
            [
              "I / you / we / they play …",
              "I / you / we / they do not (don’t) play …",
              "Do I / you / we / they play …?",
            ],
            [
              "He / she / it plays …",
              "He / she / it does not (doesn’t) play …",
              "Does he / she / it play …?",
            ],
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

      <section id="d1-u1-present-continuous" className="chapter d1-chapter d1-grammar-chapter">
        <h1>Present continuous</h1>
        <h2>Form</h2>
        <GrammarTable
          label="Present continuous forms"
          headings={["statement", "negative", "question"]}
          rows={[
            ["I am (’m) playing …", "I am not (’m not) playing …", "Am I playing …?"],
            [
              "He / she / it is (’s) playing …",
              "He / she / it is not (isn’t / ’s not) playing …",
              "Is he / she / it playing …?",
            ],
            [
              "You / we / they are (’re) playing …",
              "You / we / they are not (aren’t / ’re not) playing …",
              "Are you / we / they playing …?",
            ],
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

      <section id="d1-u1-stative" className="chapter d1-chapter d1-grammar-chapter">
        <h1>Stative verbs</h1>
        <p>
          Stative verbs do not usually describe actions. They describe states (feelings, thoughts,
          etc.). They are not normally used in continuous tenses.
        </p>
        <p>✓ I like reading books in my free time.</p>
        <p>
          <s>✗ I am liking reading books in my free time.</s>
        </p>
        <h2>Common stative verbs</h2>
        <p>
          appear, be, believe, belong to, hate, have, include, know, like, love, need, prefer, see,
          seem, taste, think, understand, want
        </p>
        <WatchOut chapter="d1-u1-stative" />
      </section>

      <section id="d1-u1-mixed" className="chapter d1-chapter d1-practice-chapter">
        <h1>Unit 1 · Practice A–F</h1>
        <Unit1Practice />
      </section>
    </>
  );
}
