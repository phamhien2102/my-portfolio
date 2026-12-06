"use client";

import { useState } from "react";

import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";
import {
  UNIT_3_EX_2_2_AEROBIC,
  UNIT_3_EX_4_1_BANK,
  UNIT_3_EX_4_1_UNVOICED,
  UNIT_3_EX_4_1_VOICED,
  UNIT_3_WORD_BUILDING,
  type Unit3WordRow,
} from "./unit-3-content";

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
  placeholder,
}: {
  id: string;
  answers: readonly string[];
  value: string;
  checked: boolean;
  onChange: (next: string) => void;
  placeholder?: string;
}) {
  const ok = matches(value, answers);
  return (
    <input
      className="cv-gap"
      aria-label={`Gap ${id}`}
      placeholder={placeholder}
      value={value}
      data-result={checked ? (ok ? "correct" : "wrong") : undefined}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

function rowAnswerKey(row: Unit3WordRow, index: number) {
  const noun = row.nounFixed ? asList(row.noun)[0] : `n${index}`;
  return noun;
}

/** Word-building table for Unit 3 · 2.2.3. */
export function Unit3WordBuilding() {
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
        <span className="cv-exercise-letter">2.2 · 3</span>
        <span className="cv-instruction">
          WORD BUILDING Complete the table below. You do not need to write anything in the shaded
          areas. Write the opposites where indicated (opp.).
        </span>
      </h2>
      <div className="cv-table-scroll">
        <table className="cv-table cv-word-table">
          <thead>
            <tr>
              <th scope="col">Noun</th>
              <th scope="col">Verb</th>
              <th scope="col">Adjective</th>
            </tr>
          </thead>
          <tbody>
            {UNIT_3_WORD_BUILDING.map((row, index) => {
              const nounKey = `n${index}`;
              const verbKey = `v${index}`;
              const adjKey = `a${index}`;
              const verbOppKey = `vo${index}`;
              const adjOppKey = `ao${index}`;
              const nounAnswers = asList(row.noun);
              const verbAnswers = row.verb === "shaded" ? [] : asList(row.verb);
              const adjAnswers = asList(row.adjective);

              return (
                <tr key={rowAnswerKey(row, index)}>
                  <td>
                    {row.nounFixed ? (
                      nounAnswers[0]
                    ) : (
                      <GapCell
                        id={nounKey}
                        answers={nounAnswers}
                        value={answers[nounKey] ?? ""}
                        checked={checked}
                        onChange={(value) => set(nounKey, value)}
                      />
                    )}
                  </td>
                  <td>
                    {row.verb === "shaded" ? (
                      <span className="cv-muted-hint">—</span>
                    ) : row.verbFixed ? (
                      verbAnswers[0]
                    ) : row.verbOpp ? (
                      <span className="cv-gap-pair">
                        <GapCell
                          id={verbKey}
                          answers={verbAnswers}
                          value={answers[verbKey] ?? ""}
                          checked={checked}
                          onChange={(value) => set(verbKey, value)}
                        />
                        <span className="cv-muted-hint">opp.=</span>
                        <GapCell
                          id={verbOppKey}
                          answers={row.verbOpp}
                          value={answers[verbOppKey] ?? ""}
                          checked={checked}
                          onChange={(value) => set(verbOppKey, value)}
                          placeholder="opp."
                        />
                      </span>
                    ) : (
                      <GapCell
                        id={verbKey}
                        answers={verbAnswers}
                        value={answers[verbKey] ?? ""}
                        checked={checked}
                        onChange={(value) => set(verbKey, value)}
                      />
                    )}
                  </td>
                  <td>
                    {row.adjFixed ? (
                      row.adjOpp ? (
                        <span className="cv-gap-pair">
                          {adjAnswers[0]}
                          <span className="cv-muted-hint">opp.=</span>
                          <GapCell
                            id={adjOppKey}
                            answers={row.adjOpp}
                            value={answers[adjOppKey] ?? ""}
                            checked={checked}
                            onChange={(value) => set(adjOppKey, value)}
                          />
                        </span>
                      ) : (
                        adjAnswers[0]
                      )
                    ) : row.adjOpp ? (
                      <span className="cv-gap-pair">
                        <GapCell
                          id={adjKey}
                          answers={adjAnswers}
                          value={answers[adjKey] ?? ""}
                          checked={checked}
                          onChange={(value) => set(adjKey, value)}
                        />
                        <span className="cv-muted-hint">opp.=</span>
                        <GapCell
                          id={adjOppKey}
                          answers={row.adjOpp}
                          value={answers[adjOppKey] ?? ""}
                          checked={checked}
                          onChange={(value) => set(adjOppKey, value)}
                        />
                      </span>
                    ) : (
                      <GapCell
                        id={adjKey}
                        answers={adjAnswers}
                        value={answers[adjKey] ?? ""}
                        checked={checked}
                        onChange={(value) => set(adjKey, value)}
                      />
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
            allergy → — → allergic
          </li>
          <li className="cv-feedback" data-tone="ok">
            benefit → benefit → beneficial
          </li>
          <li className="cv-feedback" data-tone="ok">
            harm → harm → harmful (opp. harmless)
          </li>
          <li className="cv-feedback" data-tone="ok">
            health → — → healthy (opp. unhealthy)
          </li>
          <li className="cv-feedback" data-tone="ok">
            infection → infect (opp. disinfect) → infectious
          </li>
          <li className="cv-feedback" data-tone="ok">
            nutrition → nourish → nutritious
          </li>
          <li className="cv-feedback" data-tone="ok">
            obesity → — → obese
          </li>
          <li className="cv-feedback" data-tone="ok">
            prevention → prevent → preventable
          </li>
          <li className="cv-feedback" data-tone="ok">
            recommendation → recommend → recommended
          </li>
          <li className="cv-feedback" data-tone="ok">
            variety → vary → various / varied
          </li>
        </ul>
      )}
      <ExerciseActions
        letter="2.2 · 3"
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}

/** Aerobic exercise list + synonym match (Unit 3 · 2.2). */
export function AerobicExercise() {
  const [picked, setPicked] = useState(["", "", ""]);
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);
  const allowed = new Set(UNIT_3_EX_2_2_AEROBIC.map((w) => w.toLowerCase()));

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">2.2 · 1</span>
        <TrackAudio track="3b" />
        <span className="cv-instruction">
          Write down three types of aerobic exercise that are mentioned.
        </span>
      </h2>
      <ol className="cv-list">
        {picked.map((value, index) => {
          const ok = allowed.has(norm(value)) && value.trim().length > 0;
          const dup =
            value.trim() &&
            picked.filter((p, i) => i !== index && norm(p) === norm(value)).length > 0;
          return (
            <li key={`aero-${index}`}>
              <input
                className="cv-gap"
                aria-label={`Aerobic exercise ${index + 1}`}
                value={value}
                data-result={checked ? (ok && !dup ? "correct" : "wrong") : undefined}
                onChange={(event) => {
                  setChecked(false);
                  const next = [...picked];
                  next[index] = event.target.value;
                  setPicked(next);
                }}
              />
            </li>
          );
        })}
      </ol>
      {show && (
        <p className="cv-feedback" data-tone="ok">
          Any three of: {UNIT_3_EX_2_2_AEROBIC.join(", ")}
        </p>
      )}
      <ExerciseActions
        letter="2.2 · 1"
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}

/** θ / ð pronunciation sort (Unit 3 · 4.1). */
export function PronunciationSort() {
  const [placement, setPlacement] = useState<Record<string, "unvoiced" | "voiced" | "">>(() =>
    Object.fromEntries(UNIT_3_EX_4_1_BANK.map((word) => [word, "" as const])),
  );
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  const unvoiced = new Set<string>(UNIT_3_EX_4_1_UNVOICED);
  const voiced = new Set<string>(UNIT_3_EX_4_1_VOICED);

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">4.1</span>
        <TrackAudio track="3c" />
        <span className="cv-instruction">
          PRONUNCIATION Put the words into the correct box according to their sound, then practise
          saying the words. Listen and check your answers.
        </span>
      </h2>
      <p className="cv-body cv-bank">{UNIT_3_EX_4_1_BANK.join(" · ")}</p>
      <div className="cv-sort-grid">
        <div>
          <p className="cv-sort-title">/θ/ unvoiced (as in think)</p>
        </div>
        <div>
          <p className="cv-sort-title">/ð/ voiced (as in this)</p>
        </div>
      </div>
      <ol className="cv-list">
        {UNIT_3_EX_4_1_BANK.map((word) => {
          const value = placement[word] ?? "";
          const expected = unvoiced.has(word) ? "unvoiced" : voiced.has(word) ? "voiced" : "";
          const ok = value === expected;
          return (
            <li key={word}>
              <span className="cv-body">
                {word}{" "}
                <select
                  className="cv-gap"
                  aria-label={`Sound for ${word}`}
                  value={value}
                  data-result={checked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(event) => {
                    setChecked(false);
                    const next = event.target.value as "unvoiced" | "voiced" | "";
                    setPlacement((current) => ({ ...current, [word]: next }));
                  }}
                >
                  <option value="">—</option>
                  <option value="unvoiced">/θ/ unvoiced</option>
                  <option value="voiced">/ð/ voiced</option>
                </select>
              </span>
            </li>
          );
        })}
      </ol>
      {show && (
        <div className="cv-sort-grid">
          <div>
            <p className="cv-sort-title">/θ/ unvoiced</p>
            <ul className="cv-list">
              {UNIT_3_EX_4_1_UNVOICED.map((word) => (
                <li key={`ans-u-${word}`} className="cv-feedback" data-tone="ok">
                  {word}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="cv-sort-title">/ð/ voiced</p>
            <ul className="cv-list">
              {UNIT_3_EX_4_1_VOICED.map((word) => (
                <li key={`ans-v-${word}`} className="cv-feedback" data-tone="ok">
                  {word}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      <ExerciseActions
        letter="4.1"
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}
