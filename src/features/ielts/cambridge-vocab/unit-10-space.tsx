"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U10 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { EarthFigure } from "./exercise-figure";
import { SpeakingPromptList } from "./speaking-recorder";
import {
  UNIT_10_EX_1_1,
  UNIT_10_EX_1_2,
  UNIT_10_EX_1_2_BANK,
  UNIT_10_EX_1_2_TEXT,
  UNIT_10_EX_1_3,
  UNIT_10_EX_1_4,
} from "./unit-10-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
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
        className="cv-exam-gap"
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

/** Unit 10 · Space (book §1.1–1.4). */
export function Unit10Space() {
  const [cloze, setCloze] = useCvPersistedState<Record<string, string>>("unit-10-space:cloze", {});
  const [clozeChecked, setClozeChecked] = useState(false);
  const [clozeShow, setClozeShow] = useState(false);
  const [defs, setDefs] = useCvPersistedState<Record<string, string>>("unit-10-space:defs", {});
  const [defsChecked, setDefsChecked] = useState(false);
  const [defsShow, setDefsShow] = useState(false);
  const [form, setForm] = useCvPersistedState<Record<string, string>>("unit-10-space:form", {});
  const [formChecked, setFormChecked] = useState(false);
  const [formShow, setFormShow] = useState(false);

  const byId = Object.fromEntries(UNIT_10_EX_1_2.map((item) => [item.id, item]));

  const clozeParagraph = UNIT_10_EX_1_2_TEXT.split(/(\{\{\d+\}\})/g).map((chunk, index) => {
    const mark = chunk.match(/^\{\{(\d+)\}\}$/);
    if (!mark) return <span key={`t-${index}`}>{chunk}</span>;
    const id = mark[1]!;
    const item = byId[id];
    if (!item) return null;
    const value = cloze[id] ?? "";
    const ok = matches(value, item.answers);
    return (
      <ClozeGap
        key={`g-${id}`}
        n={id}
        value={value}
        result={clozeChecked ? (ok ? "correct" : "wrong") : undefined}
        onChange={(next) => {
          setClozeChecked(false);
          setCloze((current) => ({ ...current, [id]: next }));
        }}
      />
    );
  });

  const leftDefs = UNIT_10_EX_1_3.slice(0, 4);
  const rightDefs = UNIT_10_EX_1_3.slice(4);

  const renderDefItem = (item: (typeof UNIT_10_EX_1_3)[number]) => {
    const value = defs[item.id] ?? "";
    const ok = matches(value, item.answers);
    return (
      <li key={item.id}>
        <span className="cv-body">
          {item.prompt}{" "}
          <input
            className="cv-gap"
            aria-label={`Definition ${item.id}`}
            value={value}
            data-result={defsChecked ? (ok ? "correct" : "wrong") : undefined}
            onChange={(event) => {
              setDefsChecked(false);
              setDefs((current) => ({ ...current, [item.id]: event.target.value }));
            }}
          />
        </span>
        {defsShow && (
          <p className="cv-feedback" data-tone="ok">
            Answer: {item.answers[0]}
          </p>
        )}
      </li>
    );
  };

  return (
    <section id={CV_U10.space} className="chapter">
      <p className="lead">
        <span className="cv-wash">Space</span>
      </p>

      {/* Book p.52: 1.1 left; Earth globe right. */}
      <div className="cv-u10-space-opener">
        <div className="cv-exercise cv-u10-11">
          <h2>
            <span className="cv-exercise-letter">1.1</span>
            <span className="cv-instruction">Answer these questions.</span>
          </h2>
          <SpeakingPromptList
            letter="1.1"
            persistScope="unit-10-space:1.1"
            prompts={UNIT_10_EX_1_1}
          />
          <p className="cv-muted-hint">Speaking practice — answers vary.</p>
        </div>
        <EarthFigure />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <span className="cv-instruction">
            Complete the text below with suitable words from the box.
          </span>
        </h2>
        <div className="cv-word-box" role="list" aria-label="Word box">
          {UNIT_10_EX_1_2_BANK.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>
        <p className="cv-body cv-exam-paragraph">{clozeParagraph}</p>
        {clozeShow && (
          <ul className="cv-list">
            {UNIT_10_EX_1_2.map((item) => (
              <li key={`key-${item.id}`} className="cv-feedback" data-tone="ok">
                {item.id} {item.answers[0]}
              </li>
            ))}
          </ul>
        )}
        <ExerciseActions
          letter="1.2"
          checked={clozeChecked}
          show={clozeShow}
          onToggleCheck={() => setClozeChecked((value) => !value)}
          onToggleShow={() => setClozeShow((value) => !value)}
        />
      </div>

      {/* Book: definitions in two columns (1–4 | 5–8). */}
      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <span className="cv-instruction">
            Read the text again and find words that match these definitions.
          </span>
        </h2>
        <div className="cv-u10-defs">
          <ol className="cv-list cv-def-list">{leftDefs.map(renderDefItem)}</ol>
          <ol className="cv-list cv-def-list" start={5}>
            {rightDefs.map(renderDefItem)}
          </ol>
        </div>
        <ExerciseActions
          letter="1.3"
          checked={defsChecked}
          show={defsShow}
          onToggleCheck={() => setDefsChecked((value) => !value)}
          onToggleShow={() => setDefsShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-instruction">
            Complete the sentences with words from the text. You will need to change the form of the
            words.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_10_EX_1_4.map((item) => {
            const value = form[item.id] ?? "";
            const ok = matchesSeeded(value, item.hint, item.answers);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {item.before}
                  <span className="cv-cloze-blank">
                    <span className="cv-cloze-seed">{item.hint}</span>
                    <input
                      className="cv-cloze-input"
                      aria-label={`Gap ${item.id}, starts with ${item.hint}`}
                      value={value}
                      data-result={formChecked ? (ok ? "correct" : "wrong") : undefined}
                      autoComplete="off"
                      spellCheck={false}
                      onChange={(event) => {
                        setFormChecked(false);
                        setForm((current) => ({ ...current, [item.id]: event.target.value }));
                      }}
                    />
                  </span>
                  {item.after}
                </span>
                {formShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.4"
          checked={formChecked}
          show={formShow}
          onToggleCheck={() => setFormChecked((value) => !value)}
          onToggleShow={() => setFormShow((value) => !value)}
        />
      </div>
    </section>
  );
}
