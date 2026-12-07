"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U18 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { CourtFigure } from "./exercise-figure";
import { TrackAudio } from "./track-audio";
import { ChoiceGap, MatchExercise } from "./unit-1-widgets";
import {
  UNIT_18_EX_2_1,
  UNIT_18_EX_2_1_NOUNS,
  UNIT_18_EX_2_2,
  UNIT_18_EX_2_2_ROLES,
  UNIT_18_EX_2_3_CELLS,
  UNIT_18_EX_2_3_NOTE,
  UNIT_18_EX_2_5,
  UNIT_18_EX_3_1,
  UNIT_18_EX_3_1_PARAS,
  UNIT_18_EX_3_1_TITLE,
} from "./unit-18-content";

const UNIT_18_2_2_LETTERS = UNIT_18_EX_2_2_ROLES.map((role) => role.letter);

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Accept full answer or the remainder after a printed seed letter. */
function matchesSeeded(value: string, seed: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  if (answers.some((answer) => norm(answer) === n)) return true;
  const s = norm(seed);
  return answers.some((answer) => {
    const a = norm(answer);
    return a.startsWith(s) && a.slice(s.length) === n;
  });
}

/** Unit 18 · Punishment (book pp. 95–96). */
export function Unit18Punishment() {
  const [match22, setMatch22] = useCvPersistedState<Record<string, string>>(
    "unit-18-punishment:2.2",
    {},
  );
  const [match22Checked, setMatch22Checked] = useState(false);
  const [match22Show, setMatch22Show] = useState(false);

  const [colloc, setColloc] = useCvPersistedState<Record<string, string>>(
    "unit-18-punishment:2.3",
    {},
  );
  const [collocShow, setCollocShow] = useState(false);

  const [g25, setG25] = useCvPersistedState<Record<string, string>>("unit-18-punishment:2.5", {});
  const [g25Checked, setG25Checked] = useState(false);
  const [g25Show, setG25Show] = useState(false);

  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-18-punishment:3.1", {});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);

  const matchNouns = UNIT_18_EX_2_1_NOUNS.filter((noun) => noun !== "the consequences");

  return (
    <section id={CV_U18.punishment} className="chapter">
      <p className="lead">
        <span className="cv-wash">Punishment</span>
      </p>

      <div className="cv-spread cv-u18-21-spread">
        <div className="cv-spread-main">
          <MatchExercise
            letter="2.1"
            instruction="Match the verbs in column A with the nouns in column B."
            choices={matchNouns}
            items={UNIT_18_EX_2_1.map((item) => ({
              id: item.id,
              prompt: item.prompt,
              answers: item.answers,
              example: "example" in item && item.example ? true : undefined,
            }))}
            persistKey="unit-18-punishment:2.1"
            lead={
              <div className="cv-word-box cv-u18-21-bank" role="list" aria-label="Column B nouns">
                {UNIT_18_EX_2_1_NOUNS.map((noun) => (
                  <span key={noun} className="cv-word-box-item" role="listitem">
                    {noun}
                  </span>
                ))}
              </div>
            }
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Courtroom illustration">
          <CourtFigure />
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <span className="cv-instruction">Match the people with the things they do.</span>
        </h2>
        <div className="cv-u18-22-grid">
          <ol className="cv-list cv-u18-22-people">
            {UNIT_18_EX_2_2.map((item) => {
              const isExample = "example" in item && item.example;
              const typed = match22[item.id] ?? "";
              const ok = matches(typed, item.answers);
              return (
                <li key={item.id}>
                  <span className="cv-body">
                    {item.prompt}{" "}
                    {isExample ? (
                      <span className="cv-exam-example">{item.answers[0]}</span>
                    ) : (
                      <ChoiceGap
                        aria-label={`2.2 ${item.prompt}`}
                        value={match22Show ? item.answers[0]! : typed}
                        choices={[...UNIT_18_2_2_LETTERS]}
                        result={
                          match22Show
                            ? "correct"
                            : match22Checked
                              ? ok
                                ? "correct"
                                : "wrong"
                              : undefined
                        }
                        onChange={(next) => {
                          setMatch22Checked(false);
                          setMatch22((current) => ({ ...current, [item.id]: next }));
                        }}
                      />
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
          <aside className="cv-u18-22-roles" aria-label="List of things they do">
            <p className="cv-u18-22-roles-title">List of things they do</p>
            <ul className="cv-list cv-u18-roles">
              {UNIT_18_EX_2_2_ROLES.map((role) => (
                <li key={role.letter} className="cv-u18-role-def">
                  <span className="cv-body">
                    <strong>{role.letter}</strong> {role.text}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
        <ExerciseActions
          letter="2.2"
          checked={match22Checked}
          show={match22Show}
          onToggleCheck={() => setMatch22Checked((value) => !value)}
          onToggleShow={() => setMatch22Show((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.3</span>
          <span className="cv-skill">COLLOCATION</span>
          <span className="cv-instruction">
            What words can you use with <em>crime</em> and <em>law</em>? Write in the boxes below.
          </span>
        </h2>
        <div className="cv-table-scroll">
          <table className="cv-table cv-u18-colloc-table" aria-label="Crime and law collocations">
            <thead>
              <tr>
                <th scope="col" className="cv-u18-colloc-corner" />
                <th scope="col">
                  <em>Crime</em>
                </th>
                <th scope="col">
                  <em>Law</em>
                </th>
              </tr>
            </thead>
            <tbody>
              {(
                [
                  { row: "Adjectives", kind: "adj" },
                  { row: "Verbs", kind: "verbs" },
                ] as const
              ).map(({ row, kind }) => (
                <tr key={kind}>
                  <th scope="row">
                    <em>{row}</em>
                  </th>
                  {UNIT_18_EX_2_3_CELLS.filter((cell) => cell.id.endsWith(kind)).map((cell) => {
                    const typed = colloc[cell.id] ?? "";
                    return (
                      <td key={cell.id}>
                        <div className="cv-u18-colloc-cell">
                          {cell.seed.length > 0 ? (
                            <span className="cv-u18-colloc-seed">{cell.seed.join(", ")}</span>
                          ) : null}
                          <textarea
                            className="cv-u18-colloc-input"
                            rows={3}
                            aria-label={cell.label}
                            placeholder="…"
                            value={collocShow ? cell.answers.join(", ") : typed}
                            data-result={collocShow ? "correct" : undefined}
                            readOnly={collocShow}
                            onChange={(event) => {
                              setColloc((current) => ({
                                ...current,
                                [cell.id]: event.target.value,
                              }));
                            }}
                          />
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {collocShow ? <p className="cv-muted-hint">{UNIT_18_EX_2_3_NOTE}</p> : null}
        <ExerciseActions
          letter="2.3"
          checked={false}
          show={collocShow}
          hideCheck
          onToggleCheck={() => undefined}
          onToggleShow={() => setCollocShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.4</span>
          <TrackAudio track="18" />
          <span className="cv-instruction">
            Now listen and fill in any blanks you have in the table.
          </span>
        </h2>
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.5</span>
              <TrackAudio track="18" />
              <span className="cv-instruction">
                Complete the sentences with suitable words from the recording. You may need to
                change the grammatical form of the word. Listen and check your answers.
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_18_EX_2_5.map((item) => {
                const typed = g25[item.id] ?? "";
                const primary = item.answers[0]!;
                const remainder = primary.toLowerCase().startsWith(item.seed.toLowerCase())
                  ? primary.slice(item.seed.length)
                  : primary;
                const value = g25Show ? remainder : typed;
                const ok = matchesSeeded(typed, item.seed, item.answers);
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {item.before}
                      <span className="cv-cloze-blank cv-u18-25-blank">
                        <span className="cv-cloze-seed" aria-hidden>
                          {item.seed}
                        </span>
                        <input
                          className="cv-cloze-input"
                          aria-label={`2.5 gap ${item.id}`}
                          value={value}
                          data-result={
                            g25Show
                              ? "correct"
                              : g25Checked
                                ? ok
                                  ? "correct"
                                  : "wrong"
                                : undefined
                          }
                          readOnly={g25Show}
                          autoComplete="off"
                          spellCheck={false}
                          onChange={(event) => {
                            setG25Checked(false);
                            setG25((current) => ({
                              ...current,
                              [item.id]: event.target.value,
                            }));
                          }}
                        />
                      </span>
                      {item.after}
                    </span>
                    {g25Show && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers.join(" / ")}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="2.5"
              checked={g25Checked}
              show={g25Show}
              onToggleCheck={() => setG25Checked((value) => !value)}
              onToggleShow={() => setG25Show((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              <strong>Prevent</strong> = to stop something from happening or someone from doing
              something:{" "}
              <em>
                I stayed away from the bully to prevent any trouble. This will prevent crimes from
                happening.
              </em>{" "}
              NOT <s className="cv-strike">This will avoid crimes</s>.
            </p>
            <p className="cv-body">
              <strong>Avoid</strong> = to stay away from someone or something:{" "}
              <em>You should try to avoid dangerous situations.</em>
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.1</span>
          <span className="cv-instruction">Correct the mistakes in the text.</span>
        </h2>
        <p className="cv-body cv-fix-lead">{UNIT_18_EX_3_1_TITLE}</p>
        <div className="cv-u18-essay">
          {UNIT_18_EX_3_1_PARAS.map((paragraph, pIndex) => (
            <p key={`p-${pIndex}`} className="cv-body cv-u18-essay-p">
              {paragraph.parts.map((part, partIndex) => {
                if (!part.errorId) {
                  return <span key={`t-${pIndex}-${partIndex}`}>{part.text}</span>;
                }
                return (
                  <span key={`e-${part.errorId}`} className="cv-u18-error">
                    <sup className="cv-u18-error-num">{part.errorId}</sup>
                    <u className="cv-ul">
                      <em>{part.text}</em>
                    </u>
                  </span>
                );
              })}
            </p>
          ))}
        </div>
        <div className="cv-fix-grid cv-u18-fix-grid" role="list" aria-label="Corrections 1–16">
          {UNIT_18_EX_3_1.map((item) => {
            const isExample = "example" in item && item.example;
            if (isExample) {
              return (
                <div key={item.id} className="cv-fix-slot" role="listitem">
                  <span className="cv-fix-num">{item.id}</span>
                  <span className="cv-fix-example">{item.answers[0]}</span>
                </div>
              );
            }
            const value = fix[item.id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <div key={item.id} className="cv-fix-slot" role="listitem">
                <span className="cv-fix-num">{item.id}</span>
                <input
                  className="cv-gap cv-fix-gap"
                  aria-label={`Correction ${item.id}`}
                  value={value}
                  data-result={fixChecked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(event) => {
                    setFixChecked(false);
                    setFix((current) => ({ ...current, [item.id]: event.target.value }));
                  }}
                />
              </div>
            );
          })}
        </div>
        {fixShow ? (
          <div className="cv-feedback cv-fix-key" data-tone="ok">
            {UNIT_18_EX_3_1.map((item) => (
              <p key={item.id}>
                <strong>{item.id}.</strong> {item.answers.join(" / ")}
                {"example" in item && item.example ? " (example)" : ""}
              </p>
            ))}
          </div>
        ) : null}
        <ExerciseActions
          letter="3.1"
          checked={fixChecked}
          show={fixShow}
          onToggleCheck={() => setFixChecked((value) => !value)}
          onToggleShow={() => setFixShow((value) => !value)}
        />
      </div>
    </section>
  );
}
