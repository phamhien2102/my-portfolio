"use client";

import { Fragment, useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U4 } from "./data";
import { LeisureArticleFigure } from "./exercise-figure";
import { ExerciseActions } from "./exercise-actions";
import { ChoiceGap, MatchExercise, TRUE_FALSE_CHOICES } from "./unit-1-widgets";
import {
  UNIT_4_EX_3_1,
  UNIT_4_EX_3_2,
  UNIT_4_EX_4_1,
  UNIT_4_EX_4_1_BANK,
  UNIT_4_EX_4_1_LEFT,
  UNIT_4_EX_4_1_RIGHT,
  UNIT_4_EX_4_2,
  UNIT_4_EX_4_2_LEAD,
  UNIT_4_EX_4_2_TEXT,
  UNIT_4_READING,
} from "./unit-4-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Collapse "a/an/the" and optional "(on)" so "goal" ≈ "a goal". */
function collocCanon(value: string) {
  return norm(value)
    .replace(/^\s*(an?|the)\s+/i, "")
    .replace(/\s*\(on\)\s*$/i, "")
    .replace(/\s+on\s*$/i, "")
    .trim();
}

function collocMatches(value: string, answers: readonly string[]) {
  const n = collocCanon(value);
  if (!n) return false;
  return answers.some((answer) => collocCanon(answer) === n);
}

function slotResult(
  value: string,
  answers: readonly string[],
  siblingValues: readonly string[],
  checked: boolean,
): "correct" | "wrong" | undefined {
  if (!checked) return undefined;
  if (!collocMatches(value, answers)) return "wrong";
  const mine = collocCanon(value);
  const dup = siblingValues.some((other) => other !== value && collocCanon(other) === mine);
  return dup ? "wrong" : "correct";
}

/** Render book underlines marked as [[phrase]] in the reading. */
function renderUnderlined(text: string): ReactNode[] {
  const parts = text.split(/(\[\[.+?\]\])/g);
  return parts.map((part, index) => {
    const match = /^\[\[(.+?)\]\]$/.exec(part);
    if (match) {
      return (
        <u key={index} className="cv-ul">
          {match[1]}
        </u>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

/** Strike mistake markers [[word]] (Unit 4 · 4.2 worked example). */
function renderStruck(text: string): ReactNode[] {
  const parts = text.split(/(\[\[.+?\]\])/g);
  return parts.map((part, index) => {
    const match = /^\[\[(.+?)\]\]$/.exec(part);
    if (match) {
      return (
        <s key={index} className="cv-strike">
          {match[1]}
        </s>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

/** Unit 4 · Leisure (book §3.1–4.2). */
export function Unit4Leisure() {
  const [tf, setTf] = useCvPersistedState<Record<string, string>>("unit-4-leisure:tf", {});
  const [tfChecked, setTfChecked] = useState(false);
  const [tfShow, setTfShow] = useState(false);

  const [colloc, setColloc] = useCvPersistedState<Record<string, string>>("unit-4-leisure:colloc", {});
  const [collocChecked, setCollocChecked] = useState(false);
  const [collocShow, setCollocShow] = useState(false);

  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-4-leisure:fix", {});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);

  return (
    <section id={CV_U4.leisure} className="chapter">
      <p className="lead">
        <span className="cv-wash">Leisure</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.1</span>
          <span className="cv-instruction">
            Read the text and decide whether the sentences below are true or false. Match the words
            in <strong>bold</strong> in the sentences with one of the{" "}
            <u className="cv-ul">underlined</u> words or phrases in the text.
          </span>
        </h2>
        <LeisureArticleFigure />
        {UNIT_4_READING.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="cv-body cv-article-body">
            {renderUnderlined(paragraph)}
          </p>
        ))}
        <ol className="cv-list">
          {UNIT_4_EX_3_1.map((item, index) => {
            const id = `u4-31-${index + 1}`;
            const isExample = "example" in item && Boolean(item.example);
            const value = tf[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.parts.map((part, partIndex) =>
                    "bold" in part && part.bold ? (
                      <strong key={partIndex}>{part.text}</strong>
                    ) : (
                      <Fragment key={partIndex}>{part.text}</Fragment>
                    ),
                  )}{" "}
                  {isExample ? (
                    <span className="cv-exam-example">{item.example}</span>
                  ) : (
                    <ChoiceGap
                      aria-label={`True/False ${index + 1}`}
                      value={value}
                      choices={TRUE_FALSE_CHOICES}
                      result={tfChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setTfChecked(false);
                        setTf((current) => ({ ...current, [id]: next }));
                      }}
                    />
                  )}
                </span>
                {tfShow && !isExample && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]} — {item.match}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="3.1"
          checked={tfChecked}
          show={tfShow}
          onToggleCheck={() => setTfChecked((value) => !value)}
          onToggleShow={() => setTfShow((value) => !value)}
        />
      </div>

      <MatchExercise
        letter="3.2"
        instruction="Now look at the remaining words and phrases that have been underlined in the text and match them to these definitions."
        items={UNIT_4_EX_3_2.map((item, index) => ({
          id: `u4-32-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.1</span>
          <span className="cv-instruction">
            COLLOCATION Match the verbs with nouns from the box. You may use the words more than
            once.
          </span>
        </h2>
        <div className="cv-colloc">
          <div className="cv-colloc-cols">
            {[UNIT_4_EX_4_1_LEFT, UNIT_4_EX_4_1_RIGHT].map((column, colIndex) => (
              <div key={colIndex === 0 ? "left" : "right"} className="cv-colloc-col">
                {column.map((item) => {
                  const examples = item.example ?? [];
                  const exampleCount = examples.length;
                  const editableSlots = item.slots - exampleCount;
                  const slotIds = Array.from(
                    { length: editableSlots },
                    (_, index) => `${item.verb}-${index}`,
                  );
                  const remainingAnswers = item.answers.filter(
                    (answer) => !examples.some((ex) => collocCanon(ex) === collocCanon(answer)),
                  );
                  const slotAnswers = remainingAnswers.length > 0 ? remainingAnswers : item.answers;
                  const siblingValues = [...examples, ...slotIds.map((id) => colloc[id] ?? "")];
                  return (
                    <div
                      key={item.verb}
                      className="cv-colloc-row"
                      data-branches={item.slots > 1 ? "yes" : "no"}
                    >
                      <span className="cv-colloc-verb">{item.verb}</span>
                      {item.slots > 1 ? <span className="cv-colloc-brace" aria-hidden /> : null}
                      <div className="cv-colloc-lines">
                        {examples.map((answer) => (
                          <span key={answer} className="cv-colloc-example">
                            {answer}
                          </span>
                        ))}
                        {slotIds.map((id, index) => {
                          const value = colloc[id] ?? "";
                          return (
                            <input
                              key={id}
                              className="cv-gap cv-colloc-gap"
                              aria-label={`${item.verb} collocation ${index + 1}`}
                              value={value}
                              data-result={slotResult(
                                value,
                                slotAnswers,
                                siblingValues,
                                collocChecked,
                              )}
                              onChange={(event) => {
                                setCollocChecked(false);
                                setColloc((current) => ({
                                  ...current,
                                  [id]: event.target.value,
                                }));
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <aside className="cv-colloc-box" aria-label="Noun box">
            {UNIT_4_EX_4_1_BANK.map((column, index) => (
              <div key={index} className="cv-colloc-box-col">
                {column.map((noun) => (
                  <p key={noun} className="cv-colloc-box-item">
                    {noun}
                  </p>
                ))}
              </div>
            ))}
          </aside>
        </div>
        {collocShow && (
          <div className="cv-feedback cv-colloc-key" data-tone="ok">
            {UNIT_4_EX_4_1.map((item) => (
              <p key={item.verb}>
                <strong>{item.verb}</strong> {item.answers.join(" / ")}
              </p>
            ))}
          </div>
        )}
        <ExerciseActions
          letter="4.1"
          checked={collocChecked}
          show={collocShow}
          onToggleCheck={() => setCollocChecked((value) => !value)}
          onToggleShow={() => setCollocShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.2</span>
          <span className="cv-instruction">Correct the 14 vocabulary mistakes in the text.</span>
        </h2>
        <p className="cv-body cv-fix-lead">{UNIT_4_EX_4_2_LEAD}</p>
        {UNIT_4_EX_4_2_TEXT.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="cv-body cv-fix-body">
            {renderStruck(paragraph)}
          </p>
        ))}
        <div className="cv-fix-grid" role="list">
          {UNIT_4_EX_4_2.map((item) => {
            const id = `u4-42-${item.n}`;
            if ("example" in item && item.example) {
              return (
                <div key={id} className="cv-fix-slot" role="listitem">
                  <span className="cv-fix-num">{item.n}</span>
                  <span className="cv-fix-example">{item.answers[0]}</span>
                </div>
              );
            }
            const value = fix[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <div key={id} className="cv-fix-slot" role="listitem">
                <span className="cv-fix-num">{item.n}</span>
                <input
                  className="cv-gap cv-fix-gap"
                  aria-label={`Correction ${item.n}`}
                  value={value}
                  data-result={fixChecked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(event) => {
                    setFixChecked(false);
                    setFix((current) => ({ ...current, [id]: event.target.value }));
                  }}
                />
              </div>
            );
          })}
        </div>
        {fixShow && (
          <div className="cv-feedback cv-fix-key" data-tone="ok">
            {UNIT_4_EX_4_2.map((item) => (
              <p key={item.n}>
                <strong>
                  {item.n}. {item.wrong}
                </strong>{" "}
                → {item.answers[0]}
                {"example" in item && item.example ? " (example)" : ""}
              </p>
            ))}
          </div>
        )}
        <ExerciseActions
          letter="4.2"
          checked={fixChecked}
          show={fixShow}
          onToggleCheck={() => setFixChecked((value) => !value)}
          onToggleShow={() => setFixShow((value) => !value)}
        />
      </div>
    </section>
  );
}
