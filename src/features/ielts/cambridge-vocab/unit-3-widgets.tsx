"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";
import {
  UNIT_3_DIET_BANK,
  UNIT_3_EX_1_2,
  UNIT_3_EX_2_1,
  UNIT_3_EX_2_2_AEROBIC,
  UNIT_3_EX_2_2_SYNONYMS,
  UNIT_3_EX_4_1_BANK,
  UNIT_3_EX_4_1_BANK_USED,
  UNIT_3_EX_4_1_SEEDED,
  UNIT_3_EX_4_1_UNVOICED,
  UNIT_3_EX_4_1_VOICED,
  UNIT_3_EX_5,
  UNIT_3_EX_5_ESSAY,
  UNIT_3_EX_5_LEAD,
  UNIT_3_EX_6,
  UNIT_3_WORD_BUILDING_LEFT,
  UNIT_3_WORD_BUILDING_RIGHT,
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

function WordBuildingHalf({
  rows,
  keyPrefix,
  answers,
  checked,
  onChange,
}: {
  rows: readonly Unit3WordRow[];
  keyPrefix: string;
  answers: Record<string, string>;
  checked: boolean;
  onChange: (id: string, value: string) => void;
}) {
  return (
    <table className="cv-table cv-word-table">
      <thead>
        <tr>
          <th scope="col">Noun</th>
          <th scope="col">Verb</th>
          <th scope="col">Adjective</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => {
          const nounKey = `${keyPrefix}n${index}`;
          const verbKey = `${keyPrefix}v${index}`;
          const adjKey = `${keyPrefix}a${index}`;
          const verbOppKey = `${keyPrefix}vo${index}`;
          const adjOppKey = `${keyPrefix}ao${index}`;
          const nounAnswers = asList(row.noun);
          const verbAnswers = row.verb === "shaded" ? [] : asList(row.verb);
          const adjAnswers = asList(row.adjective);

          return (
            <tr key={`${keyPrefix}${rowAnswerKey(row, index)}`}>
              <td>
                {row.nounFixed ? (
                  nounAnswers[0]
                ) : (
                  <GapCell
                    id={nounKey}
                    answers={nounAnswers}
                    value={answers[nounKey] ?? ""}
                    checked={checked}
                    onChange={(value) => onChange(nounKey, value)}
                  />
                )}
              </td>
              <td className={row.verb === "shaded" ? "cv-cell-shade" : undefined}>
                {row.verb === "shaded" ? (
                  <span className="cv-muted-hint" aria-hidden>
                    {"\u00a0"}
                  </span>
                ) : row.verbFixed ? (
                  verbAnswers[0]
                ) : row.verbOpp ? (
                  <span className="cv-gap-pair">
                    <GapCell
                      id={verbKey}
                      answers={verbAnswers}
                      value={answers[verbKey] ?? ""}
                      checked={checked}
                      onChange={(value) => onChange(verbKey, value)}
                    />
                    <span className="cv-muted-hint">opp.=</span>
                    <GapCell
                      id={verbOppKey}
                      answers={row.verbOpp}
                      value={answers[verbOppKey] ?? ""}
                      checked={checked}
                      onChange={(value) => onChange(verbOppKey, value)}
                    />
                  </span>
                ) : (
                  <GapCell
                    id={verbKey}
                    answers={verbAnswers}
                    value={answers[verbKey] ?? ""}
                    checked={checked}
                    onChange={(value) => onChange(verbKey, value)}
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
                        onChange={(value) => onChange(adjOppKey, value)}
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
                      onChange={(value) => onChange(adjKey, value)}
                    />
                    <span className="cv-muted-hint">opp.=</span>
                    <GapCell
                      id={adjOppKey}
                      answers={row.adjOpp}
                      value={answers[adjOppKey] ?? ""}
                      checked={checked}
                      onChange={(value) => onChange(adjOppKey, value)}
                    />
                  </span>
                ) : (
                  <GapCell
                    id={adjKey}
                    answers={adjAnswers}
                    value={answers[adjKey] ?? ""}
                    checked={checked}
                    onChange={(value) => onChange(adjKey, value)}
                  />
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/**
 * Unit 3 · 2.2–3 as on the book page: Q1–2 + Error warning, then WORD BUILDING
 * (two side-by-side tables) + Vocabulary note in the same margin column.
 */
export function HealthTalkPart2() {
  const [picked, setPicked] = useState(["", "", ""]);
  const [synonyms, setSynonyms] = useCvPersistedState<Record<string, string>>(
    "unit-3:health-talk-synonyms",
    {},
  );
  const [wbAnswers, setWbAnswers] = useCvPersistedState<Record<string, string>>(
    "unit-3:health-talk-wb",
    {},
  );
  const [checked22, setChecked22] = useState(false);
  const [show22, setShow22] = useState(false);
  const [checked3, setChecked3] = useState(false);
  const [show3, setShow3] = useState(false);
  const allowed = new Set(UNIT_3_EX_2_2_AEROBIC.map((word) => word.toLowerCase()));

  const setWb = (id: string, value: string) => {
    setChecked3(false);
    setWbAnswers((current) => ({ ...current, [id]: value }));
  };

  return (
    <>
      {/* Book page: Q1–2 + 3 head with Error warning + Vocabulary note stacked in the margin. */}
      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.2</span>
              <TrackAudio track="3b" />
              <span className="cv-instruction">
                Now listen to part 2 of the talk and answer the questions.
              </span>
            </h2>

            <p className="cv-body cv-q-line">
              <strong>1</strong> Write down three types of aerobic exercise that are mentioned:{" "}
              {picked.map((value, index) => {
                const ok = allowed.has(norm(value)) && value.trim().length > 0;
                const dup =
                  value.trim() !== "" &&
                  picked.some((entry, i) => i !== index && norm(entry) === norm(value));
                return (
                  <input
                    key={`aero-${index}`}
                    className="cv-gap"
                    aria-label={`Aerobic exercise ${index + 1}`}
                    value={value}
                    data-result={checked22 ? (ok && !dup ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setChecked22(false);
                      const next = [...picked];
                      next[index] = event.target.value;
                      setPicked(next);
                    }}
                  />
                );
              })}
            </p>

            <p className="cv-body">
              <strong>2</strong> Listen again and find words that mean the same as the following:
            </p>
            <ol className="cv-list cv-defs" type="A">
              {UNIT_3_EX_2_2_SYNONYMS.map((item) => {
                const isExample = "example" in item && item.example;
                const value = isExample ? item.answers[0] : (synonyms[item.letter] ?? "");
                const ok = matches(value, item.answers);
                return (
                  <li key={item.letter}>
                    <span className="cv-body">
                      {item.prompt}{" "}
                      {isExample ? (
                        <span className="cv-exam-example">{item.answers[0]}</span>
                      ) : (
                        <input
                          className="cv-gap"
                          aria-label={`Synonym ${item.letter}`}
                          value={value}
                          data-result={checked22 ? (ok ? "correct" : "wrong") : undefined}
                          onChange={(event) => {
                            setChecked22(false);
                            setSynonyms((current) => ({
                              ...current,
                              [item.letter]: event.target.value,
                            }));
                          }}
                        />
                      )}
                    </span>
                    {show22 && !isExample && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers[0]}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>

            {show22 && (
              <p className="cv-feedback" data-tone="ok">
                1 Any three of: {UNIT_3_EX_2_2_AEROBIC.join(", ")}
              </p>
            )}
            <ExerciseActions
              letter="2.2"
              checked={checked22}
              show={show22}
              onToggleCheck={() => setChecked22((value) => !value)}
              onToggleShow={() => setShow22((value) => !value)}
            />
          </div>

          <div className="cv-exercise cv-exercise-tight">
            <h2>
              <span className="cv-exercise-letter">3</span>
              <span className="cv-instruction">
                WORD BUILDING Complete the table below. You do not need to write anything in the
                shaded areas. Write the opposites where indicated (opp.).
              </span>
            </h2>
          </div>
        </div>

        <aside className="cv-spread-margin" aria-label="Error warning and vocabulary note">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              Note that <em>health</em> is a noun and <em>healthy</em> is the adjective. We write or
              talk about{" "}
              <em>
                education and <strong>health</strong>
              </em>{" "}
              or{" "}
              <em>
                mental <strong>health</strong>
              </em>
              . NOT{" "}
              <s className="cv-strike">
                education and <em>healthy</em>
              </s>{" "}
              or{" "}
              <s className="cv-strike">
                mental <em>healthy</em>
              </s>
              . We say someone is{" "}
              <em>
                strong and <strong>healthy</strong>
              </em>{" "}
              NOT{" "}
              <s className="cv-strike">
                strong and <em>health</em>
              </s>
              .
            </p>
          </div>
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              <em>-tion</em> at the end of a word usually indicates that the word is a noun:{" "}
              <em>
                ac
                <strong>
                  <u>tion</u>
                </strong>
              </em>
              ,{" "}
              <em>
                repeti
                <strong>
                  <u>tion</u>
                </strong>
              </em>
              .
            </p>
            <p className="cv-body">
              <em>-tious</em> indicates an adjective:{" "}
              <em>
                repeti
                <strong>
                  <u>tious</u>
                </strong>
              </em>
              .
            </p>
          </div>
        </aside>
      </div>

      {/* Full sheet width — book’s two tables sit under the margin notes. */}
      <div className="cv-exercise">
        <div className="cv-word-pair">
          <WordBuildingHalf
            rows={UNIT_3_WORD_BUILDING_LEFT}
            keyPrefix="L"
            answers={wbAnswers}
            checked={checked3}
            onChange={setWb}
          />
          <WordBuildingHalf
            rows={UNIT_3_WORD_BUILDING_RIGHT}
            keyPrefix="R"
            answers={wbAnswers}
            checked={checked3}
            onChange={setWb}
          />
        </div>
        {show3 && (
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
          letter="3"
          checked={checked3}
          show={show3}
          onToggleCheck={() => setChecked3((value) => !value)}
          onToggleShow={() => setShow3((value) => !value)}
        />
      </div>
    </>
  );
}

/** θ / ð pronunciation boxes (Unit 3 · 4.1) — book seeds bath / bathe. */
export function PronunciationSort() {
  const unvoicedSlots = UNIT_3_EX_4_1_UNVOICED.length;
  const voicedSlots = UNIT_3_EX_4_1_VOICED.length;
  const [unvoiced, setUnvoiced] = useState<string[]>(() => Array(unvoicedSlots).fill(""));
  const [voiced, setVoiced] = useState<string[]>(() => Array(voicedSlots).fill(""));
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

  const unvoicedResults = columnResults(unvoiced, UNIT_3_EX_4_1_UNVOICED);
  const voicedResults = columnResults(voiced, UNIT_3_EX_4_1_VOICED);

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

      <div className="cv-pron-41">
        <p className="cv-body cv-bank cv-pron-41-bank" aria-label="Words to sort">
          {UNIT_3_EX_4_1_BANK.map((word, index) => (
            <span key={word}>
              {index > 0 ? ", " : null}
              {UNIT_3_EX_4_1_BANK_USED.has(word) ? <s className="cv-strike">{word}</s> : word}
            </span>
          ))}
        </p>

        <div className="cv-sort-grid">
          <div className="cv-sort-col">
            <p className="cv-sort-title">
              <span className="cv-ipa" aria-label="theta">
                θ
              </span>{" "}
              <span className="cv-sort-sub">
                (an unvoiced sound as in <strong>th</strong>ink)
              </span>
            </p>
            <ul className="cv-sort-list">
              {UNIT_3_EX_4_1_SEEDED.unvoiced.map((word) => (
                <li key={`seed-u-${word}`} className="cv-sort-seed">
                  <em>{word}</em>
                </li>
              ))}
              {unvoiced.map((value, index) => (
                <li key={`u-${index}`}>
                  <input
                    className="cv-gap"
                    aria-label={`Unvoiced word ${index + 1}`}
                    value={value}
                    data-result={unvoicedResults[index]}
                    onChange={(event) => {
                      setChecked(false);
                      const next = event.target.value;
                      setUnvoiced((current) =>
                        current.map((entry, i) => (i === index ? next : entry)),
                      );
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
          <div className="cv-sort-col">
            <p className="cv-sort-title">
              <span className="cv-ipa" aria-label="eth">
                ð
              </span>{" "}
              <span className="cv-sort-sub">
                (a voiced sound as in <strong>th</strong>is)
              </span>
            </p>
            <ul className="cv-sort-list">
              {UNIT_3_EX_4_1_SEEDED.voiced.map((word) => (
                <li key={`seed-v-${word}`} className="cv-sort-seed">
                  <em>{word}</em>
                </li>
              ))}
              {voiced.map((value, index) => (
                <li key={`v-${index}`}>
                  <input
                    className="cv-gap"
                    aria-label={`Voiced word ${index + 1}`}
                    value={value}
                    data-result={voicedResults[index]}
                    onChange={(event) => {
                      setChecked(false);
                      const next = event.target.value;
                      setVoiced((current) =>
                        current.map((entry, i) => (i === index ? next : entry)),
                      );
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {show && (
        <div className="cv-sort-grid">
          <div className="cv-sort-col">
            <p className="cv-sort-title">θ unvoiced</p>
            <ul className="cv-sort-list">
              {[...UNIT_3_EX_4_1_SEEDED.unvoiced, ...UNIT_3_EX_4_1_UNVOICED].map((word) => (
                <li key={`ans-u-${word}`} className="cv-feedback" data-tone="ok">
                  {word}
                </li>
              ))}
            </ul>
          </div>
          <div className="cv-sort-col">
            <p className="cv-sort-title">ð voiced</p>
            <ul className="cv-sort-list">
              {[...UNIT_3_EX_4_1_SEEDED.voiced, ...UNIT_3_EX_4_1_VOICED].map((word) => (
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

const WRITE_Q_LINES = 4;
/** One or two sentences — keep answers short. */
const WRITE_Q_MAX = 180;

/** Unit 3 · 6 — book writing lines (not a speaking recorder). */
export function WritingQuestions() {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>("unit-3:writing-questions", {});

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">6</span>
        <span className="cv-instruction">Answer the questions. Write one or two sentences.</span>
      </h2>
      <ol className="cv-list cv-write-qs">
        {UNIT_3_EX_6.map((prompt, index) => {
          const value = answers[index] ?? "";
          return (
            <li key={prompt}>
              <p className="cv-body">{prompt}</p>
              <textarea
                className="cv-write-lines"
                rows={WRITE_Q_LINES}
                maxLength={WRITE_Q_MAX}
                aria-label={`Answer ${index + 1}`}
                value={value}
                onChange={(event) =>
                  setAnswers((current) => ({
                    ...current,
                    [index]: event.target.value.slice(0, WRITE_Q_MAX),
                  }))
                }
              />
              <p className="cv-write-limit" aria-live="polite">
                {value.length}/{WRITE_Q_MAX}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Unit 3 · 5 — essay with numbered italics + answer lines (1 = nutritious example). */
export function EssayImproveExercise() {
  const byId = Object.fromEntries(UNIT_3_EX_5.map((item) => [item.id, item]));
  const [answers, setAnswers] = useCvPersistedState<Record<string, string>>("unit-3:essay-improve", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  const paragraphs = UNIT_3_EX_5_ESSAY.split("\n\n").map((paragraph, paragraphIndex) => {
    const chunks = paragraph.split(/(\{\{\d+\}\})/g);
    return (
      <p key={`u3-5-p-${paragraphIndex}`} className="cv-body cv-essay-p">
        {chunks.map((chunk, index) => {
          const mark = chunk.match(/^\{\{(\d+)\}\}$/);
          if (!mark) return <span key={`t-${paragraphIndex}-${index}`}>{chunk}</span>;
          const item = byId[mark[1]];
          if (!item) return null;
          return (
            <span key={`m-${item.id}`} className="cv-essay-mark">
              <sup>{item.id}</sup>
              <em>{item.italic}</em>
            </span>
          );
        })}
      </p>
    );
  });

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">5</span>
        <span className="cv-instruction">
          Improve this essay by replacing the words in italics with <strong>ONE OR TWO</strong>{" "}
          words from this unit.
        </span>
      </h2>

      <p className="cv-body cv-essay-lead">{UNIT_3_EX_5_LEAD}</p>
      <div className="cv-essay">{paragraphs}</div>

      <ol className="cv-essay-answers">
        {UNIT_3_EX_5.map((item) => {
          const isExample = "example" in item && item.example;
          const value = isExample ? item.answers[0] : (answers[item.id] ?? "");
          const ok = matches(value, item.answers);
          return (
            <li key={`ans-${item.id}`}>
              <span className="cv-essay-ans-num">{item.id}</span>
              {isExample ? (
                <span className="cv-exam-example">{item.answers[0]}</span>
              ) : (
                <input
                  className="cv-gap"
                  aria-label={`Replacement ${item.id}`}
                  value={value}
                  data-result={checked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(event) => {
                    setChecked(false);
                    setAnswers((current) => ({ ...current, [item.id]: event.target.value }));
                  }}
                />
              )}
              {show && !isExample && (
                <p className="cv-feedback" data-tone="ok">
                  Answer: {item.answers[0]}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <ExerciseActions
        letter="5"
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}

function NumberedGap({
  n,
  value,
  result,
  width = "md",
  onChange,
}: {
  n: string;
  value: string;
  result?: "correct" | "wrong";
  width?: "sm" | "md" | "lg";
  onChange: (next: string) => void;
}) {
  return (
    <span className="cv-exam-slot">
      <span className="cv-exam-num">({n})</span>
      <input
        className={`cv-exam-gap cv-exam-gap-${width}`}
        value={value}
        data-result={result}
        autoComplete="off"
        spellCheck={false}
        aria-label={`Gap ${n}`}
        onChange={(event) => onChange(event.target.value)}
      />
    </span>
  );
}

const DietGap = NumberedGap;

/** Unit 3 · 1.2 — advice text with word box (book layout). */
export function DietAdviceExercise() {
  const [answers, setAnswers] = useCvPersistedState<Record<string, string>>("unit-3:diet-advice", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  const set = (id: string, value: string) => {
    setChecked(false);
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  const resultFor = (id: string) => {
    if (!checked) return undefined;
    const item = UNIT_3_EX_1_2.find((entry) => entry.id === id);
    if (!item) return undefined;
    return matches(answers[id] ?? "", item.answers) ? "correct" : "wrong";
  };

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">1.2</span>
        <span className="cv-instruction">
          Complete the gaps in the text below using words from the box.
        </span>
      </h2>
      <div className="cv-word-box" role="list" aria-label="Word box">
        {UNIT_3_DIET_BANK.map((word) => (
          <span key={word} className="cv-word-box-item" role="listitem">
            {word}
          </span>
        ))}
      </div>
      <p className="cv-advice-title">How to improve your diet</p>
      <ul className="cv-exam-bullets cv-advice-list">
        <li>
          Make sure that you eat a{" "}
          <DietGap
            n="1"
            value={answers["1"] ?? ""}
            result={resultFor("1")}
            onChange={(v) => set("1", v)}
          />{" "}
          of foods. It is important to eat from all five food groups.
        </li>
        <li>
          Eat plenty of fruit and vegetables. These contain vital{" "}
          <DietGap
            n="2"
            value={answers["2"] ?? ""}
            result={resultFor("2")}
            onChange={(v) => set("2", v)}
          />{" "}
          and leading dietitians recommend eating at least two{" "}
          <DietGap
            n="3"
            value={answers["3"] ?? ""}
            result={resultFor("3")}
            onChange={(v) => set("3", v)}
          />{" "}
          of fruit and three of vegetables every day.
        </li>
        <li>
          Try to{" "}
          <DietGap
            n="4"
            value={answers["4"] ?? ""}
            result={resultFor("4")}
            onChange={(v) => set("4", v)}
          />{" "}
          a healthy weight. Being too thin can cause as many health problems as being{" "}
          <DietGap
            n="5"
            value={answers["5"] ?? ""}
            result={resultFor("5")}
            onChange={(v) => set("5", v)}
          />
          . Remember, the correct weight for you depends on many different{" "}
          <DietGap
            n="6"
            value={answers["6"] ?? ""}
            result={resultFor("6")}
            onChange={(v) => set("6", v)}
          />{" "}
          including your age, height and sex.
        </li>
        <li>
          Eat moderate portions and don&apos;t be tempted to order a larger size when eating out.
          Skipping meals can lead to{" "}
          <DietGap
            n="7"
            value={answers["7"] ?? ""}
            result={resultFor("7")}
            onChange={(v) => set("7", v)}
          />{" "}
          as you will be much hungrier later, so be sure to eat regularly if you want to curb your
          appetite.
        </li>
        <li>
          You don&apos;t need to eliminate all of your favourite foods but do check the{" "}
          <DietGap
            n="8"
            value={answers["8"] ?? ""}
            result={resultFor("8")}
            onChange={(v) => set("8", v)}
          />{" "}
          on food labels and make sure that you reduce your intake of foods that are high in fats,
          sugar and salt.
        </li>
        <li>
          If you have a food allergy, make sure you avoid any of the ingredients that can trigger an
          attack.
        </li>
      </ul>
      {show && (
        <ul className="cv-list">
          {UNIT_3_EX_1_2.map((item) => (
            <li key={item.id} className="cv-feedback" data-tone="ok">
              ({item.id}) {item.answers[0]}
            </li>
          ))}
        </ul>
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

/** Unit 3 · 2.1 — listening summary with Vocabulary note in the margin. */
export function HealthSummaryExercise() {
  const [answers, setAnswers] = useCvPersistedState<Record<string, string>>("unit-3:health-summary", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  const set = (id: string, value: string) => {
    setChecked(false);
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  const resultFor = (id: string) => {
    if (!checked) return undefined;
    const item = UNIT_3_EX_2_1.find((entry) => entry.id === id);
    if (!item) return undefined;
    return matches(answers[id] ?? "", item.answers) ? "correct" : "wrong";
  };

  const gap = (id: string, width: "sm" | "md" | "lg" = "md") => (
    <NumberedGap
      n={id}
      width={width}
      value={answers[id] ?? ""}
      result={resultFor(id)}
      onChange={(value) => set(id, value)}
    />
  );

  return (
    <div className="cv-spread cv-spread-note">
      <div className="cv-spread-main">
        <div className="cv-exercise">
          <h2>
            <span className="cv-exercise-letter">2.1</span>
            <TrackAudio track="3a" />
            <span className="cv-instruction">
              You will hear part of a health talk. Listen and complete the summary below. Write{" "}
              <strong>NO MORE THAN TWO WORDS</strong>.
            </span>
          </h2>
          <p className="cv-body cv-summary">
            The heart is a {gap("1")}. A diet high in {gap("2")} can slow down the {gap("3", "lg")}{" "}
            and lead to heart problems. A heart attack is caused when an artery that{" "}
            {gap("4", "lg")} to the heart becomes {gap("5")}. Patients must be given {gap("6")}{" "}
            immediately. A stroke is caused when there is a blockage in an artery that leads to the{" "}
            {gap("7")}. A stroke can have a major effect on your body and as yet there is no{" "}
            {gap("8")}. A healthy diet will keep your arteries {gap("9")} and can lower the{" "}
            {gap("10")} of a stroke or heart attack.
          </p>
          {show && (
            <ul className="cv-list">
              {UNIT_3_EX_2_1.map((item) => (
                <li key={item.id} className="cv-feedback" data-tone="ok">
                  ({item.id}) {item.answers[0]}
                </li>
              ))}
            </ul>
          )}
          <ExerciseActions
            letter="2.1"
            checked={checked}
            show={show}
            onToggleCheck={() => setChecked((value) => !value)}
            onToggleShow={() => setShow((value) => !value)}
          />
        </div>
      </div>
      <aside className="cv-spread-margin" aria-label="Vocabulary note">
        <div className="cv-note">
          <p className="cv-note-title">Vocabulary note</p>
          <p className="cv-body">
            The following words are often used with the word <em>health</em>.
          </p>
          <p className="cv-body">
            <strong>Nouns:</strong> health benefits, health risks, health problems, health care,
            health education, health system
          </p>
          <p className="cv-body">
            <strong>Adjectives:</strong> in <strong>good</strong> health, in <strong>poor</strong>{" "}
            health, in <strong>excellent</strong> health
          </p>
          <p className="cv-body">
            We can use <em>healthy</em> to describe things other than your body: a healthy{" "}
            <strong>appetite</strong>, a healthy <strong>diet</strong>, a healthy{" "}
            <strong>economy</strong>, a healthy <strong>disrespect for authority</strong>
          </p>
        </div>
      </aside>
    </div>
  );
}
