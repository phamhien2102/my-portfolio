"use client";

import { useState } from "react";

import { ExerciseActions } from "./exercise-actions";
import { UNIT_5_WORD_BUILDING, type Unit5WordRow } from "./unit-5-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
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

function rowKey(row: Unit5WordRow, index: number) {
  return row.subjectFixed ? asList(row.subject)[0] : `row-${index}`;
}

/** Word-building table for Unit 5 · 2.2. */
export function Unit5WordBuilding() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  const set = (id: string, value: string) => {
    setChecked(false);
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">2.2</span>
        <span className="cv-instruction">WORD BUILDING Complete the table.</span>
      </h2>
      <div style={{ overflowX: "auto" }}>
        <table className="cv-table">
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
                      subjectAnswers[0]
                    ) : (
                      <GapCell
                        id={sKey}
                        answers={subjectAnswers}
                        value={answers[sKey] ?? ""}
                        checked={checked}
                        onChange={(value) => set(sKey, value)}
                      />
                    )}
                  </td>
                  <td>
                    {row.personFixed ? (
                      personAnswers[0]
                    ) : (
                      <GapCell
                        id={pKey}
                        answers={personAnswers}
                        value={answers[pKey] ?? ""}
                        checked={checked}
                        onChange={(value) => set(pKey, value)}
                      />
                    )}
                  </td>
                  <td>
                    {row.adjectiveFixed ? (
                      <>
                        {adjAnswers[0]}
                        {row.adjectiveNote ? (
                          <span className="cv-muted-hint"> ({row.adjectiveNote})</span>
                        ) : null}
                      </>
                    ) : (
                      <>
                        <GapCell
                          id={aKey}
                          answers={adjAnswers}
                          value={answers[aKey] ?? ""}
                          checked={checked}
                          onChange={(value) => set(aKey, value)}
                        />
                        {row.adjectiveNote ? (
                          <span className="cv-muted-hint"> ({row.adjectiveNote})</span>
                        ) : null}
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {show && (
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
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}
