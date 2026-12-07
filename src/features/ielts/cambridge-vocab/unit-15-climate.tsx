"use client";

import { Fragment, useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U15 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { BankClozeExercise, GapExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import {
  UNIT_15_EX_2_1,
  UNIT_15_EX_2_1_BANK,
  UNIT_15_EX_2_1_TEXT,
  UNIT_15_EX_2_2,
  UNIT_15_EX_3,
  UNIT_15_EX_4_1,
  UNIT_15_EX_4_1_BANK,
  UNIT_15_EX_4_1_PARAS,
  UNIT_15_EX_4_2,
  UNIT_15_EX_5,
  UNIT_15_VOCAB_NOTE_4,
} from "./unit-15-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

function matchesBoth(a: string, b: string, answers: readonly string[]) {
  const set = new Set([norm(a), norm(b)].filter(Boolean));
  return answers.every((answer) => set.has(norm(answer))) && set.size === answers.length;
}

function renderItalicSentence(sentence: string, italic: string): ReactNode {
  const index = sentence.toLowerCase().indexOf(italic.toLowerCase());
  if (index < 0) return sentence;
  const before = sentence.slice(0, index);
  const word = sentence.slice(index, index + italic.length);
  const after = sentence.slice(index + italic.length);
  return (
    <>
      {before}
      <em>{word}</em>
      {after}
    </>
  );
}

function render41Gaps(
  values: Record<string, string>,
  checked: boolean,
  show: boolean,
  onChange: (id: string, value: string) => void,
) {
  const byId = new Map<string, (typeof UNIT_15_EX_4_1)[number]>(
    UNIT_15_EX_4_1.map((item) => [item.id, item]),
  );
  return (
    <ol className="cv-list cv-u15-41-answers">
      {UNIT_15_EX_4_1_PARAS.map((paragraph, pIndex) => (
        <li key={`p-${pIndex}`}>
          <span className="cv-body">
            {paragraph.split(/(\{\{\d+\}\})/g).map((part, index) => {
              const match = /^\{\{(\d+)\}\}$/.exec(part);
              if (!match) return <Fragment key={`t-${pIndex}-${index}`}>{part}</Fragment>;
              const id = match[1]!;
              const item = byId.get(id);
              if (!item) return null;
              const isExample = "example" in item && Boolean(item.example);
              const typed = values[id] ?? "";
              const value = isExample || show ? item.answers[0]! : typed;
              const ok = matches(typed, item.answers);
              const wide = item.answers[0]!.split(/\s+/).length > 1 || item.answers[0]!.length > 10;
              return (
                <span
                  key={`g-${id}`}
                  className="cv-u15-41-blank"
                  data-wide={wide ? "true" : undefined}
                  data-example={isExample ? "true" : undefined}
                >
                  <sup className="cv-bank-slot-num" aria-hidden="true">
                    {id}
                  </sup>
                  {isExample ? (
                    <span className="cv-u15-41-example">{item.answers[0]}</span>
                  ) : (
                    <input
                      className="cv-gap cv-u15-41-gap"
                      aria-label={`4.1 gap ${id}, form of ${item.hint}`}
                      value={value}
                      data-result={
                        show ? "correct" : checked ? (ok ? "correct" : "wrong") : undefined
                      }
                      readOnly={show}
                      onChange={(event) => onChange(id, event.target.value)}
                    />
                  )}{" "}
                  <span className="cv-u15-41-hint">({item.hint})</span>
                </span>
              );
            })}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Unit 15 · Climate change and pollution (book pp. 78–80). */
export function Unit15Climate() {
  const [syn, setSyn] = useCvPersistedState<Record<string, string>>("unit-15-climate:2.2", {});
  const [synChecked, setSynChecked] = useState(false);
  const [synShow, setSynShow] = useState(false);

  const [forms, setForms] = useCvPersistedState<Record<string, string>>("unit-15-climate:4.1", {});
  const [formsChecked, setFormsChecked] = useState(false);
  const [formsShow, setFormsShow] = useState(false);

  const [stress, setStress] = useCvPersistedState<Record<string, string>>("unit-15-climate:5", {});
  const [stressChecked, setStressChecked] = useState(false);
  const [stressShow, setStressShow] = useState(false);

  return (
    <section id={CV_U15.climate} className="chapter">
      <p className="lead">
        <span className="cv-wash">Climate change and pollution</span>
      </p>

      <BankClozeExercise
        letter="2.1"
        instruction="Complete the text using words from the box."
        bank={UNIT_15_EX_2_1_BANK}
        items={UNIT_15_EX_2_1}
        template={UNIT_15_EX_2_1_TEXT}
        persistKey="unit-15-climate:2.1"
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <span className="cv-instruction">
            Match the words in bold in the text with these synonyms.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_15_EX_2_2.map((item) => {
            const isExample = "example" in item && item.example;
            const isDual = "dual" in item && item.dual;
            if (isExample) {
              return (
                <li key={item.id}>
                  <span className="cv-body">
                    {item.prompt} <span className="cv-exam-example">{item.answers[0]}</span>
                  </span>
                </li>
              );
            }
            if (isDual) {
              const a = syn[`${item.id}a`] ?? "";
              const b = syn[`${item.id}b`] ?? "";
              const ok = matchesBoth(a, b, item.answers);
              return (
                <li key={item.id}>
                  <span className="cv-body">
                    {item.prompt}{" "}
                    <input
                      className="cv-gap"
                      aria-label={`2.2 ${item.id} first synonym`}
                      value={synShow ? item.answers[0]! : a}
                      data-result={
                        synShow ? "correct" : synChecked ? (ok ? "correct" : "wrong") : undefined
                      }
                      readOnly={synShow}
                      onChange={(event) => {
                        setSynChecked(false);
                        setSyn((current) => ({ ...current, [`${item.id}a`]: event.target.value }));
                      }}
                    />{" "}
                    /{" "}
                    <input
                      className="cv-gap"
                      aria-label={`2.2 ${item.id} second synonym`}
                      value={synShow ? item.answers[1]! : b}
                      data-result={
                        synShow ? "correct" : synChecked ? (ok ? "correct" : "wrong") : undefined
                      }
                      readOnly={synShow}
                      onChange={(event) => {
                        setSynChecked(false);
                        setSyn((current) => ({ ...current, [`${item.id}b`]: event.target.value }));
                      }}
                    />
                  </span>
                  {synShow && (
                    <p className="cv-feedback" data-tone="ok">
                      Answer: {item.answers.join(" / ")}
                    </p>
                  )}
                </li>
              );
            }
            const value = syn[item.id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <input
                    className="cv-gap"
                    aria-label={`2.2 synonym ${item.id}`}
                    value={synShow ? item.answers[0]! : value}
                    data-result={
                      synShow ? "correct" : synChecked ? (ok ? "correct" : "wrong") : undefined
                    }
                    readOnly={synShow}
                    onChange={(event) => {
                      setSynChecked(false);
                      setSyn((current) => ({ ...current, [item.id]: event.target.value }));
                    }}
                  />
                </span>
                {synShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.2"
          checked={synChecked}
          show={synShow}
          onToggleCheck={() => setSynChecked((value) => !value)}
          onToggleShow={() => setSynShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3</span>
          <span className="cv-instruction">Consider how you would answer these questions.</span>
        </h2>
        <SpeakingPromptList
          letter="3"
          persistScope="unit-15-climate:3"
          prompts={[...UNIT_15_EX_3]}
        />
        <p className="cv-muted-hint">Speaking practice — answers vary.</p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.1</span>
          <span className="cv-instruction">
            Use a dictionary to check the different forms of the words in the box as well as the
            prepositions used with them. Then complete the answers to the questions in 3 using the
            correct form of the word in brackets. You will need to add prepositions to the words
            that are underlined.
          </span>
        </h2>
        <div className="cv-word-box cv-u15-41-box" role="list" aria-label="Word forms box">
          {UNIT_15_EX_4_1_BANK.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>
        <div className="cv-u15-41-passage">
          {render41Gaps(forms, formsChecked, formsShow, (id, value) => {
            setFormsChecked(false);
            setForms((current) => ({ ...current, [id]: value }));
          })}
        </div>
        {formsShow && (
          <ol className="cv-exam-key">
            {UNIT_15_EX_4_1.map((item) => (
              <li key={item.id}>
                {item.answers[0]}
                {item.answers.length > 1 ? ` (also: ${item.answers.slice(1).join(", ")})` : ""}
              </li>
            ))}
          </ol>
        )}
        <ExerciseActions
          letter="4.1"
          checked={formsChecked}
          show={formsShow}
          onToggleCheck={() => setFormsChecked((value) => !value)}
          onToggleShow={() => setFormsShow((value) => !value)}
        />
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <GapExercise
            letter="4.2"
            instruction="Complete the sentences using the negative form of the words in brackets."
            items={UNIT_15_EX_4_2.map((item) => ({
              id: item.id,
              before: item.before,
              after: item.after,
              answers: item.answers,
              example: "example" in item && item.example,
            }))}
            persistKey="unit-15-climate:4.2"
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">{UNIT_15_VOCAB_NOTE_4}</p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">5</span>
          <TrackAudio track="15b" />
          <span className="cv-instruction">
            <strong>PRONUNCIATION</strong> Some words have a different stress pattern and therefore
            a different pronunciation, depending on their meaning or part of speech. Circle the
            correct stress pattern for the words in <em>italics</em> in these sentences. Listen to
            the recording to check your answers and then practise saying the sentences.
          </span>
        </h2>
        <ol className="cv-list cv-u15-stress-list">
          {UNIT_15_EX_5.map((item) => {
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0]! : (stress[item.id] ?? "");
            return (
              <li key={item.id}>
                <span className="cv-body cv-u15-stress-row">
                  <span className="cv-u15-stress-sentence">
                    {renderItalicSentence(item.sentence, item.italic)}
                  </span>
                  <span
                    className="cv-odd-opts"
                    role="group"
                    aria-label={`Stress for ${item.italic}`}
                  >
                    {item.options.map((option, optionIndex) => {
                      const picked = value === option;
                      const ok = matches(option, item.answers);
                      let result: "correct" | "wrong" | undefined;
                      if (isExample && option === item.answers[0]) result = "correct";
                      else if (!isExample && stressShow && ok) result = "correct";
                      else if (!isExample && stressChecked && picked)
                        result = ok ? "correct" : "wrong";
                      return (
                        <span key={option}>
                          {optionIndex > 0 ? <span className="cv-odd-sep"> / </span> : null}
                          <button
                            type="button"
                            className="cv-slash-opt"
                            data-picked={picked ? "true" : undefined}
                            data-result={result}
                            disabled={Boolean(isExample)}
                            aria-pressed={picked}
                            onClick={() => {
                              if (isExample) return;
                              setStressChecked(false);
                              setStress((current) => ({ ...current, [item.id]: option }));
                            }}
                          >
                            {option}
                          </button>
                        </span>
                      );
                    })}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
        {stressShow && (
          <ol className="cv-exam-key">
            {UNIT_15_EX_5.map((item) => (
              <li key={`key-${item.id}`}>{item.answers[0]}</li>
            ))}
          </ol>
        )}
        <ExerciseActions
          letter="5"
          checked={stressChecked}
          show={stressShow}
          onToggleCheck={() => setStressChecked((value) => !value)}
          onToggleShow={() => setStressShow((value) => !value)}
        />
      </div>
    </section>
  );
}
