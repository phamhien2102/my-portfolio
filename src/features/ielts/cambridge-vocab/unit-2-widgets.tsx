"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";
import { UNIT_2_EX_1_2, UNIT_2_EX_1_4, UNIT_2_EX_2_2, UNIT_2_EX_2_2_BANK } from "./unit-2-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

function GapCell({
  id,
  answers,
  value,
  checked,
  onChange,
  wide,
}: {
  id: string;
  answers: readonly string[];
  value: string;
  checked: boolean;
  onChange: (next: string) => void;
  wide?: boolean;
}) {
  const ok = matches(value, answers);
  return (
    <input
      className="cv-gap"
      style={wide ? { minWidth: "7rem" } : undefined}
      aria-label={`Gap ${id}`}
      value={value}
      data-result={checked ? (ok ? "correct" : "wrong") : undefined}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

/** Book listening table for Unit 2 · 1.2 (track 2a). */
export function DevelopmentTable() {
  const [answers, setAnswers] = useCvPersistedState<Record<string, string>>("unit-2:development-table", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);
  const byId = Object.fromEntries(UNIT_2_EX_1_2.map((item) => [item.id, item.answers]));

  const set = (id: string, value: string) => {
    setChecked(false);
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  const cell = (id: string, wide?: boolean) => (
    <GapCell
      id={id}
      answers={byId[id] ?? []}
      value={answers[id] ?? ""}
      checked={checked}
      wide={wide}
      onChange={(value) => set(id, value)}
    />
  );

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">1.2</span>
        <TrackAudio track="2a" />
        <span className="cv-instruction">
          You will hear a talk about early development in children. Listen and complete the table
          below. Write <strong>NO MORE THAN TWO WORDS</strong> for each answer.
        </span>
      </h2>
      <div style={{ overflowX: "auto" }}>
        <table className="cv-table cv-dev-table">
          <thead>
            <tr>
              <th scope="col">Stage</th>
              <th scope="col">Social and emotional milestones</th>
              <th scope="col">Physical milestones</th>
              <th scope="col">Cognitive and communicative milestones</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Infant</th>
              <td>
                <ul className="cv-table-bullets">
                  <li>likes to mimic</li>
                  <li>
                    tries to see how parents react to their ({"1"}) {cell("1")}
                  </li>
                </ul>
              </td>
              <td>
                <ul className="cv-table-bullets">
                  <li>can sit and stand without help</li>
                </ul>
              </td>
              <td>
                <ul className="cv-table-bullets">
                  <li>
                    can use basic words and ({"2"}) {cell("2")}
                  </li>
                  <li>uses objects for their intended purpose</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                ({"3"}) {cell("3")}
              </th>
              <td>
                <ul className="cv-table-bullets">
                  <li>
                    is more ({"4"}) {cell("4")}
                  </li>
                  <li>takes turns</li>
                </ul>
              </td>
              <td>
                <ul className="cv-table-bullets">
                  <li>is able to</li>
                  <li>run</li>
                  <li>
                    ({"5"}) {cell("5")} things
                  </li>
                  <li>ride a tricycle</li>
                </ul>
              </td>
              <td>
                <ul className="cv-table-bullets">
                  <li>greater understanding of language</li>
                  <li>
                    uses ({"6"}) {cell("6", true)} in play
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">Middle childhood</th>
              <td>
                <ul className="cv-table-bullets">
                  <li>
                    the ({"7"}) {cell("7", true)} has a greater impact on development
                  </li>
                  <li>
                    some children appear grown up, others are ({"8"}) {cell("8")}
                  </li>
                </ul>
              </td>
              <td>
                <ul className="cv-table-bullets">
                  <li>
                    growth is not as ({"9"}) {cell("9")} as in earlier stages
                  </li>
                  <li>
                    ({"10"}) {cell("10")} and ({"11"}) {cell("11")} are the same size as in
                    adulthood
                  </li>
                </ul>
              </td>
              <td>
                <ul className="cv-table-bullets">
                  <li>
                    good reading and writing ({"12"}) {cell("12")}
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {show && (
        <ol className="cv-list">
          {UNIT_2_EX_1_2.map((item) => (
            <li key={item.id} className="cv-feedback" data-tone="ok">
              {item.answers[0]}
              {item.answers.length > 1 ? ` (also: ${item.answers.slice(1).join(", ")})` : ""}
            </li>
          ))}
        </ol>
      )}
      <ExerciseActions
        letter="1.2"
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}

/** Word-building grid for Unit 2 · 1.4. */
export function WordBuildingTable() {
  const [answers, setAnswers] = useCvPersistedState<Record<string, string>>("unit-2:word-building-table", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  const rows = UNIT_2_EX_1_4.map((row, index) => {
    const verbFixed = typeof row.verb === "string";
    const adjFixed = typeof row.adjective === "string";
    return {
      index,
      verbAnswers: verbFixed ? [row.verb] : [...row.verb],
      nounAnswers: [...row.noun],
      adjAnswers: adjFixed ? [row.adjective] : [...row.adjective],
      verbFixed,
      adjFixed,
      adjHint: "adjectiveHint" in row ? row.adjectiveHint : undefined,
      verbKey: `v${index}`,
      nounKey: `n${index}`,
      adjKey: `a${index}`,
    };
  });

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">1.4</span>
        <span className="cv-instruction">WORD BUILDING Complete the table.</span>
      </h2>
      <div style={{ overflowX: "auto" }}>
        <table className="cv-table">
          <thead>
            <tr>
              <th scope="col">Verb</th>
              <th scope="col">Noun</th>
              <th scope="col">Adjective</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.index}>
                <td>
                  {row.verbFixed ? (
                    row.verbAnswers[0]
                  ) : (
                    <GapCell
                      id={row.verbKey}
                      answers={row.verbAnswers}
                      value={answers[row.verbKey] ?? ""}
                      checked={checked}
                      onChange={(value) => {
                        setChecked(false);
                        setAnswers((current) => ({ ...current, [row.verbKey]: value }));
                      }}
                    />
                  )}
                </td>
                <td>
                  <GapCell
                    id={row.nounKey}
                    answers={row.nounAnswers}
                    value={answers[row.nounKey] ?? ""}
                    checked={checked}
                    onChange={(value) => {
                      setChecked(false);
                      setAnswers((current) => ({ ...current, [row.nounKey]: value }));
                    }}
                  />
                </td>
                <td>
                  {row.adjFixed ? (
                    row.adjAnswers[0]
                  ) : (
                    <>
                      {row.adjHint ? <span className="cv-muted-hint">{row.adjHint} </span> : null}
                      <GapCell
                        id={row.adjKey}
                        answers={row.adjAnswers}
                        value={answers[row.adjKey] ?? ""}
                        checked={checked}
                        onChange={(value) => {
                          setChecked(false);
                          setAnswers((current) => ({ ...current, [row.adjKey]: value }));
                        }}
                      />
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {show && (
        <ul className="cv-list">
          <li className="cv-feedback" data-tone="ok">
            develop → development → developed / developing / overdeveloped
          </li>
          <li className="cv-feedback" data-tone="ok">
            grow → growth → fully-grown / overgrown
          </li>
          <li className="cv-feedback" data-tone="ok">
            mature / reach maturity → maturity → mature
          </li>
        </ul>
      )}
      <ExerciseActions
        letter="1.4"
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}

/** Sort words into Childhood / Parenthood columns (Unit 2 · 2.2). */
export function StageSort() {
  const childhoodSlots = UNIT_2_EX_2_2.childhood.length;
  const parenthoodSlots = UNIT_2_EX_2_2.parenthood.length;
  const [childhood, setChildhood] = useState<string[]>(() => Array(childhoodSlots).fill(""));
  const [parenthood, setParenthood] = useState<string[]>(() => Array(parenthoodSlots).fill(""));
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  function columnResults(values: readonly string[], expected: readonly string[]) {
    if (!checked) return values.map(() => undefined as "correct" | "wrong" | undefined);
    const remaining = expected.map((word) => norm(word));
    return values.map((value) => {
      const n = norm(value);
      if (!n) return "wrong" as const;
      const hit = remaining.indexOf(n);
      if (hit >= 0) {
        remaining.splice(hit, 1);
        return "correct" as const;
      }
      return "wrong" as const;
    });
  }

  const childhoodResults = columnResults(childhood, UNIT_2_EX_2_2.childhood);
  const parenthoodResults = columnResults(parenthood, UNIT_2_EX_2_2.parenthood);

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">2.2</span>
        <span className="cv-instruction">
          What stage would you associate the following words and phrases with? Write the words in
          the correct column below.
        </span>
      </h2>
      <div className="cv-word-box" role="list" aria-label="Words and phrases">
        {UNIT_2_EX_2_2_BANK.map((word) => (
          <span key={word} className="cv-word-box-item" role="listitem">
            {word}
          </span>
        ))}
      </div>
      <div className="cv-sort-grid">
        <div className="cv-sort-col">
          <p className="cv-sort-title">Childhood</p>
          <ul className="cv-sort-list">
            {UNIT_2_EX_2_2.seeded.childhood.map((word) => (
              <li key={`seed-c-${word}`} className="cv-sort-seed">
                {word}
              </li>
            ))}
            {childhood.map((value, index) => (
              <li key={`c-${index}`}>
                <input
                  className="cv-gap"
                  aria-label={`Childhood word ${index + 1}`}
                  value={value}
                  data-result={childhoodResults[index]}
                  onChange={(event) => {
                    setChecked(false);
                    const next = event.target.value;
                    setChildhood((current) =>
                      current.map((entry, i) => (i === index ? next : entry)),
                    );
                  }}
                />
              </li>
            ))}
          </ul>
        </div>
        <div className="cv-sort-col">
          <p className="cv-sort-title">Parenthood</p>
          <ul className="cv-sort-list">
            {UNIT_2_EX_2_2.seeded.parenthood.map((word) => (
              <li key={`seed-p-${word}`} className="cv-sort-seed">
                {word}
              </li>
            ))}
            {parenthood.map((value, index) => (
              <li key={`p-${index}`}>
                <input
                  className="cv-gap"
                  aria-label={`Parenthood word ${index + 1}`}
                  value={value}
                  data-result={parenthoodResults[index]}
                  onChange={(event) => {
                    setChecked(false);
                    const next = event.target.value;
                    setParenthood((current) =>
                      current.map((entry, i) => (i === index ? next : entry)),
                    );
                  }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {show && (
        <div className="cv-sort-grid">
          <div className="cv-sort-col">
            <p className="cv-sort-title">Childhood</p>
            <ul className="cv-sort-list">
              {[...UNIT_2_EX_2_2.seeded.childhood, ...UNIT_2_EX_2_2.childhood].map((word) => (
                <li key={`ans-c-${word}`} className="cv-feedback" data-tone="ok">
                  {word}
                </li>
              ))}
            </ul>
          </div>
          <div className="cv-sort-col">
            <p className="cv-sort-title">Parenthood</p>
            <ul className="cv-sort-list">
              {[...UNIT_2_EX_2_2.seeded.parenthood, ...UNIT_2_EX_2_2.parenthood].map((word) => (
                <li key={`ans-p-${word}`} className="cv-feedback" data-tone="ok">
                  {word}
                </li>
              ))}
            </ul>
          </div>
        </div>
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

/** Free-note listening for memory vocabulary (Unit 2 · 4.2). */
export function MemoryNotes() {
  const [notes, setNotes] = useState("remember, memories,");
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">4.2</span>
        <TrackAudio track="2b" />
        <span className="cv-instruction">
          Now listen to a student answering the questions in 4.1 and make a note of all of the words
          and phrases connected with memory.
        </span>
      </h2>
      <textarea
        className="cv-notes"
        rows={4}
        value={notes}
        aria-label="Memory vocabulary notes"
        onChange={(event) => setNotes(event.target.value)}
      />
      {show && (
        <p className="cv-feedback" data-tone="ok">
          Answer: remember, memories, reminisce, look back, remind(s), memory, memorise, forget,
          reminder, visualising
        </p>
      )}
      <ExerciseActions
        letter="4.2"
        checked={false}
        show={show}
        hideCheck
        onToggleCheck={() => undefined}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}
