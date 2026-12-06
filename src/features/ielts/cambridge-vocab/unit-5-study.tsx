"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U5 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { StudyScenesFigure } from "./exercise-figure";
import { UNIT_5_EX_1_2, UNIT_5_EX_1_2_BANK, UNIT_5_EX_1_3, UNIT_5_EX_1_4 } from "./unit-5-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

function ClozeGap({
  n,
  value,
  result,
  onChange,
}: {
  n: string;
  value: string;
  result?: "correct" | "wrong";
  onChange: (next: string) => void;
}) {
  return (
    <span className="cv-exam-slot">
      <span className="cv-exam-num">({n})</span>
      <input
        className="cv-exam-gap cv-exam-gap-verb"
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

/** Unit 5 · Study (book §1.1–1.4). */
export function Unit5Study() {
  const [prefs, setPrefs] = useState({ place: "", time: "", company: "" });
  const [cloze, setCloze] = useCvPersistedState<Record<string, string>>("unit-5-study:cloze", {});
  const [clozeChecked, setClozeChecked] = useState(false);
  const [clozeShow, setClozeShow] = useState(false);
  const [defs, setDefs] = useCvPersistedState<Record<string, string>>("unit-5-study:defs", {});
  const [defChecked, setDefChecked] = useState(false);
  const [defShow, setDefShow] = useState(false);
  const [choice, setChoice] = useCvPersistedState<Record<string, string>>("unit-5-study:choice", {});
  const [choiceChecked, setChoiceChecked] = useState(false);
  const [choiceShow, setChoiceShow] = useState(false);

  const setClozeGap = (id: string, value: string) => {
    setClozeChecked(false);
    setCloze((current) => ({ ...current, [id]: value }));
  };

  const clozeResult = (id: string) => {
    if (!clozeChecked) return undefined;
    const item = UNIT_5_EX_1_2.find((entry) => entry.id === id);
    if (!item) return undefined;
    return matches(cloze[id] ?? "", item.answers) ? "correct" : "wrong";
  };

  const gap = (id: string) => (
    <ClozeGap
      n={id}
      value={cloze[id] ?? ""}
      result={clozeResult(id)}
      onChange={(value) => setClozeGap(id, value)}
    />
  );

  return (
    <section id={CV_U5.study} className="chapter">
      <p className="lead">
        <span className="cv-wash">Study</span>
      </p>

      {/* Book: study scenes sit in the right margin beside 1.1. */}
      <div className="cv-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">
                Before you read the text, answer these questions.
              </span>
            </h2>
            <ol className="cv-list">
              <li>
                <span className="cv-body">
                  Do you prefer to study{" "}
                  <select
                    className="cv-gap"
                    aria-label="Prefer to study where"
                    value={prefs.place}
                    onChange={(event) =>
                      setPrefs((current) => ({ ...current, place: event.target.value }))
                    }
                  >
                    <option value="">—</option>
                    <option value="A">at school or college</option>
                    <option value="B">in a library</option>
                    <option value="C">at home</option>
                  </select>
                </span>
              </li>
              <li>
                <span className="cv-body">
                  Do you study best{" "}
                  <select
                    className="cv-gap"
                    aria-label="Study best when"
                    value={prefs.time}
                    onChange={(event) =>
                      setPrefs((current) => ({ ...current, time: event.target.value }))
                    }
                  >
                    <option value="">—</option>
                    <option value="A">early in the morning</option>
                    <option value="B">during the day</option>
                    <option value="C">at night</option>
                  </select>
                </span>
              </li>
              <li>
                <span className="cv-body">
                  Do you prefer to work{" "}
                  <select
                    className="cv-gap"
                    aria-label="Prefer to work how"
                    value={prefs.company}
                    onChange={(event) =>
                      setPrefs((current) => ({ ...current, company: event.target.value }))
                    }
                  >
                    <option value="">—</option>
                    <option value="A">with friends</option>
                    <option value="B">with background music</option>
                    <option value="C">in silence</option>
                  </select>
                </span>
              </li>
            </ol>
            <p className="cv-feedback" style={{ color: "var(--cv-muted)" }}>
              Self-check — answers vary.
            </p>
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Study illustration">
          <StudyScenesFigure />
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <span className="cv-instruction">
            Now complete the text with the correct form of the verbs in the box. There may be more
            than one possible answer so try to use each verb once only.
          </span>
        </h2>
        <div className="cv-word-box" role="list" aria-label="Verbs">
          {UNIT_5_EX_1_2_BANK.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>
        <p className="cv-body cv-summary">
          Even the most studious among you will probably have difficulty studying at some stage in
          your academic career. If or when this happens, the only way to {gap("1")} this problem is
          to go back to basics. First, make sure you have a comfortable environment to {gap("2")}{" "}
          in. Some students need to have a quiet space to themselves and can’t {gap("3")} if there
          are too many distractions. Others need some sort of background noise, such as music or the
          company of friends. Whatever your personal preference is, you need to {gap("4")} this
          first of all. Next, make sure you have all of the equipment or tools that you need. For
          example, if you are {gap("5")} a geography course and you have to {gap("6")} about
          countries and their capital cities then you will need to have your atlas to hand. If
          you’re {gap("7")} your maths homework then be sure to find your calculator, ruler,
          protractor and compass before you start. Perhaps you’re not preparing a homework
          assignment or project, but are trying to {gap("8")} for an exam. If so, you need to know
          exactly what is on your curriculum. You should also {gap("9")} your notes and make sure
          that you have a clear understanding of what your lecturers have {gap("10")} you. Of
          course, people with a learning disorder such as dyslexia may need to work harder than
          others at their studies as they often struggle to read even relatively simple texts.
        </p>
        {clozeShow && (
          <ol className="cv-exam-key">
            {UNIT_5_EX_1_2.map((item) => (
              <li key={item.id}>
                {item.answers[0]}
                {item.answers.length > 1 ? (
                  <span className="cv-exam-alt"> (also: {item.answers.slice(1).join(", ")})</span>
                ) : null}
              </li>
            ))}
          </ol>
        )}
        <ExerciseActions
          letter="1.2"
          checked={clozeChecked}
          show={clozeShow}
          onToggleCheck={() => setClozeChecked((value) => !value)}
          onToggleShow={() => setClozeShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <span className="cv-instruction">
            Now read the text again and find a word or phrase to match these definitions.
          </span>
        </h2>
        <ol className="cv-list cv-def-list">
          {UNIT_5_EX_1_3.map((item, index) => {
            const n = index + 1;
            const isDual = "dual" in item && item.dual;
            const idA = `u5-13-${n}a`;
            const idB = `u5-13-${n}b`;
            const valueA = defs[idA] ?? "";
            const valueB = defs[idB] ?? "";

            let ok = false;
            if (isDual) {
              const pair = [norm(valueA), norm(valueB)];
              const primary = item.answers.map((a) => norm(a));
              const alt =
                "altPair" in item && item.altPair ? item.altPair.map((a) => norm(a)) : primary;
              ok =
                (pair[0] === primary[0] && pair[1] === primary[1]) ||
                (pair[0] === alt[0] && pair[1] === alt[1]);
            } else {
              ok = matches(valueA, item.answers);
            }

            return (
              <li key={n}>
                <span className="cv-body">
                  {item.lead}
                  {"em" in item && item.em ? <em>{item.em}</em> : null}{" "}
                  <input
                    className="cv-gap"
                    aria-label={`1.3 question ${n}${isDual ? " first word" : ""}`}
                    value={valueA}
                    data-result={defChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setDefChecked(false);
                      setDefs((current) => ({ ...current, [idA]: event.target.value }));
                    }}
                  />
                  {isDual ? (
                    <>
                      {" "}
                      and{" "}
                      <input
                        className="cv-gap"
                        aria-label={`1.3 question ${n} second word`}
                        value={valueB}
                        data-result={defChecked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setDefChecked(false);
                          setDefs((current) => ({ ...current, [idB]: event.target.value }));
                        }}
                      />
                    </>
                  ) : null}
                </span>
                {defShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {isDual ? `${item.answers[0]} · ${item.answers[1]}` : item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.3"
          checked={defChecked}
          show={defShow}
          onToggleCheck={() => setDefChecked((value) => !value)}
          onToggleShow={() => setDefShow((value) => !value)}
        />
      </div>

      {/* Book: 1.4 sentences left; Error warning in the right margin. */}
      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.4</span>
              <span className="cv-instruction">Underline the correct words in each sentence.</span>
            </h2>
            <ol className="cv-list">
              {UNIT_5_EX_1_4.map((item, index) => {
                const id = `u5-14-${index + 1}`;
                const value = choice[id] ?? "";
                const ok = matches(value, item.answers);
                const pick = (next: string) => {
                  setChoiceChecked(false);
                  setChoice((current) => ({ ...current, [id]: next }));
                };
                const resultFor = (option: string) => {
                  if (choiceShow && matches(option, item.answers)) return "correct" as const;
                  if (!choiceChecked || value !== option) return undefined;
                  return ok ? ("correct" as const) : ("wrong" as const);
                };
                const opt = (option: string) => {
                  const picked = value === option || (choiceShow && matches(option, item.answers));
                  return (
                    <button
                      type="button"
                      className="cv-slash-opt"
                      aria-pressed={value === option}
                      data-picked={picked ? "true" : undefined}
                      data-result={resultFor(option)}
                      onClick={() => pick(option)}
                    >
                      {option}
                    </button>
                  );
                };
                return (
                  <li key={id}>
                    <span className="cv-body">
                      {item.lead}
                      <span className="cv-slash">
                        {opt(item.left)}
                        <span className="cv-slash-sep"> / </span>
                        {opt(item.right)}
                      </span>
                      {item.trail}
                    </span>
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="1.4"
              checked={choiceChecked}
              show={choiceShow}
              onToggleCheck={() => setChoiceChecked((value) => !value)}
              onToggleShow={() => setChoiceShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Error warning">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              <strong>Know</strong> = already have the information; <strong>find out</strong> = get
              the information.
            </p>
            <p className="cv-body">
              <strong>Study</strong> = learn about a subject through books / a course:{" "}
              <em>I’m studying law.</em> We don’t use any other prepositions after <em>study</em>.
              NOT{" "}
              <em>
                <s className="cv-strike">I am studying about law.</s>
              </em>
            </p>
            <p className="cv-body">
              <strong>Learn</strong> = get new knowledge or skills:{" "}
              <em>I’m learning English; I’m learning to knit.</em> Note that we say you are{" "}
              <em>taking a course</em>, NOT{" "}
              <em>
                <s className="cv-strike">learning a course</s>
              </em>
              .
            </p>
            <p className="cv-body">
              <strong>NB</strong> Prepositions after <em>learn</em>: <em>learn about</em>,{" "}
              <em>learn from</em>, <em>learn to</em>: <em>I learned a lot from this course.</em> NOT{" "}
              <em>
                <s className="cv-strike">I learned a lot with this course.</s>
              </em>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
