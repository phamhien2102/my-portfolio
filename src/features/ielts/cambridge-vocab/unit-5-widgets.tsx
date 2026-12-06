"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { ExerciseActions } from "./exercise-actions";
import { UNIT_5_EX_2_3, UNIT_5_WORD_BUILDING, type Unit5WordRow } from "./unit-5-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Accept full answer or the remainder after a printed seed letter. */
function matchesSeeded(value: string, seed: string | undefined, answers: readonly string[]) {
  if (matches(value, answers)) return true;
  if (!seed) return false;
  const rest = answers.map((answer) =>
    norm(answer).startsWith(norm(seed)) ? norm(answer).slice(norm(seed).length) : norm(answer),
  );
  return matches(value, rest);
}

function asList(value: string | readonly string[] | undefined): string[] {
  if (!value) return [];
  return typeof value === "string" ? [value] : [...value];
}

function GapCell({
  id,
  answers,
  value,
  checked,
  onChange,
}: {
  id: string;
  answers: readonly string[];
  value: string;
  checked: boolean;
  onChange: (next: string) => void;
}) {
  const ok = matches(value, answers);
  return (
    <input
      className="cv-gap"
      aria-label={`Gap ${id}`}
      value={value}
      data-result={checked ? (ok ? "correct" : "wrong") : undefined}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

function FixedCell({ text }: { text: string }) {
  return <em className="cv-wb-fixed">{text}</em>;
}

function rowKey(row: Unit5WordRow, index: number) {
  return row.subjectFixed ? asList(row.subject)[0] : `row-${index}`;
}

/** Unit 5 · 2.2–2.3 as on the book page (table left, sentences right). */
export function Unit5WordBuilding() {
  const [wb, setWb] = useCvPersistedState<Record<string, string>>("unit-5-widgets:wb", {});
  const [wbChecked, setWbChecked] = useState(false);
  const [wbShow, setWbShow] = useState(false);
  const [sent, setSent] = useCvPersistedState<Record<string, string>>("unit-5-widgets:sent", {});
  const [sentChecked, setSentChecked] = useState(false);
  const [sentShow, setSentShow] = useState(false);

  const setWbGap = (id: string, value: string) => {
    setWbChecked(false);
    setWb((current) => ({ ...current, [id]: value }));
  };

  const setSentGap = (id: string, value: string) => {
    setSentChecked(false);
    setSent((current) => ({ ...current, [id]: value }));
  };

  return (
    <div className="cv-word-pair cv-u5-wb-pair">
      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <span className="cv-instruction">WORD BUILDING Complete the table.</span>
        </h2>
        <table className="cv-table cv-word-table">
          <thead>
            <tr>
              <th scope="col">Subject</th>
              <th scope="col">Person</th>
              <th scope="col">Adjective</th>
            </tr>
          </thead>
          <tbody>
            {UNIT_5_WORD_BUILDING.map((row, index) => {
              const sKey = `s${index}`;
              const pKey = `p${index}`;
              const aKey = `a${index}`;
              const subjectAnswers = asList(row.subject);
              const personAnswers = asList(row.person);
              const adjAnswers = asList(row.adjective);
              return (
                <tr key={rowKey(row, index)}>
                  <td>
                    {row.subjectFixed ? (
                      <FixedCell text={subjectAnswers[0]} />
                    ) : (
                      <GapCell
                        id={sKey}
                        answers={subjectAnswers}
                        value={wb[sKey] ?? ""}
                        checked={wbChecked}
                        onChange={(value) => setWbGap(sKey, value)}
                      />
                    )}
                  </td>
                  <td>
                    {row.personFixed ? (
                      <FixedCell text={personAnswers[0]} />
                    ) : (
                      <GapCell
                        id={pKey}
                        answers={personAnswers}
                        value={wb[pKey] ?? ""}
                        checked={wbChecked}
                        onChange={(value) => setWbGap(pKey, value)}
                      />
                    )}
                  </td>
                  <td>
                    {row.adjectiveFixed ? (
                      <FixedCell text={adjAnswers[0]} />
                    ) : (
                      <GapCell
                        id={aKey}
                        answers={adjAnswers}
                        value={wb[aKey] ?? ""}
                        checked={wbChecked}
                        onChange={(value) => setWbGap(aKey, value)}
                      />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {wbShow && (
          <ul className="cv-list">
            <li className="cv-feedback" data-tone="ok">
              architecture → architect → architectural
            </li>
            <li className="cv-feedback" data-tone="ok">
              archaeology → archaeologist → archaeological
            </li>
            <li className="cv-feedback" data-tone="ok">
              biology → biologist → biological
            </li>
            <li className="cv-feedback" data-tone="ok">
              economics → economist → economic
            </li>
            <li className="cv-feedback" data-tone="ok">
              geology → geologist → geological
            </li>
            <li className="cv-feedback" data-tone="ok">
              geography → geographer → geographical
            </li>
            <li className="cv-feedback" data-tone="ok">
              journalism → journalist → journalistic
            </li>
            <li className="cv-feedback" data-tone="ok">
              languages → linguist → linguistic
            </li>
            <li className="cv-feedback" data-tone="ok">
              law → lawyer → legal
            </li>
            <li className="cv-feedback" data-tone="ok">
              mathematics / maths → mathematician → mathematical
            </li>
            <li className="cv-feedback" data-tone="ok">
              science → scientist → scientific
            </li>
          </ul>
        )}
        <ExerciseActions
          letter="2.2"
          checked={wbChecked}
          show={wbShow}
          onToggleCheck={() => setWbChecked((value) => !value)}
          onToggleShow={() => setWbShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.3</span>
          <span className="cv-instruction">
            Complete the sentences with suitable words from the table.
          </span>
        </h2>
        <ol className="cv-list cv-u5-23-list">
          {UNIT_5_EX_2_3.map((item, index) => {
            const id = `u5-23-${index + 1}`;
            const example = "example" in item ? item.example : undefined;
            const seed = "seed" in item ? item.seed : undefined;
            const value = sent[id] ?? "";
            const ok = matchesSeeded(value, seed, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.before}
                  {example ? (
                    <span className="cv-cloze-example">{example}</span>
                  ) : (
                    <span className="cv-cloze-blank">
                      {seed ? <span className="cv-cloze-seed">{seed}</span> : null}
                      <input
                        className="cv-cloze-input"
                        aria-label={`Exercise 2.3, question ${index + 1}`}
                        value={value}
                        data-result={sentChecked ? (ok ? "correct" : "wrong") : undefined}
                        autoComplete="off"
                        spellCheck={false}
                        onChange={(event) => setSentGap(id, event.target.value)}
                      />
                    </span>
                  )}
                  {item.after}
                </span>
                {sentShow && !example && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.3"
          checked={sentChecked}
          show={sentShow}
          onToggleCheck={() => setSentChecked((value) => !value)}
          onToggleShow={() => setSentShow((value) => !value)}
        />
      </div>
    </div>
  );
}
