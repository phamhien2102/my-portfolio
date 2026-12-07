"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U16 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { BankClozeExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import { ChoiceGap, TRUE_FALSE_CHOICES } from "./unit-1-widgets";
import {
  UNIT_16_EX_2_1,
  UNIT_16_EX_2_1_MCQ,
  UNIT_16_EX_2_2,
  UNIT_16_EX_2_2_BANK,
  UNIT_16_EX_2_2_TEXT,
  UNIT_16_EX_2_3,
  UNIT_16_EX_2_4,
  UNIT_16_EX_2_5,
  UNIT_16_FUTURE_OF_ENERGY,
} from "./unit-16-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 16 · Alternative fuels (book pp. 85–86). */
export function Unit16Fuels() {
  const [gaps, setGaps] = useCvPersistedState<Record<string, string>>("unit-16-fuels:2.1", {});
  const [mcq, setMcq] = useCvPersistedState<Record<string, string>>("unit-16-fuels:2.1-mcq", {});
  const [q21Checked, setQ21Checked] = useState(false);
  const [q21Show, setQ21Show] = useState(false);

  const [tf, setTf] = useCvPersistedState<Record<string, string>>("unit-16-fuels:2.3", {});
  const [tfChecked, setTfChecked] = useState(false);
  const [tfShow, setTfShow] = useState(false);

  const [odd, setOdd] = useCvPersistedState<Record<string, string>>("unit-16-fuels:2.4", {});
  const [oddWhy, setOddWhy] = useCvPersistedState<Record<string, string>>(
    "unit-16-fuels:2.4-why",
    {},
  );
  const [oddChecked, setOddChecked] = useState(false);
  const [oddShow, setOddShow] = useState(false);

  const mcqItem = UNIT_16_EX_2_1_MCQ[0]!;

  return (
    <section id={CV_U16.fuels} className="chapter">
      <p className="lead">
        <span className="cv-wash">Alternative fuels</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">Read the text and then answer the questions below.</span>
        </h2>
        <article className="cv-u16-article">
          <h3 className="cv-article-title cv-u16-article-title">The future of energy</h3>
          {UNIT_16_FUTURE_OF_ENERGY.split("\n\n").map((paragraph, index) => (
            <p key={`future-${index}`} className="cv-body cv-article-body">
              {paragraph}
            </p>
          ))}
        </article>
        <ol className="cv-list">
          {UNIT_16_EX_2_1.map((item) => {
            const id = `u16-21-${item.id}`;
            const value = gaps[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.before}
                  <input
                    className="cv-gap"
                    aria-label={`Exercise 2.1, question ${item.id}`}
                    value={q21Show ? item.answers[0]! : value}
                    data-result={
                      q21Show ? "correct" : q21Checked ? (ok ? "correct" : "wrong") : undefined
                    }
                    readOnly={q21Show}
                    onChange={(event) => {
                      setQ21Checked(false);
                      setGaps((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                  {item.after}
                </span>
                {q21Show && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                    {item.answers.length > 1 ? ` (also: ${item.answers.slice(1).join(", ")})` : ""}
                  </p>
                )}
              </li>
            );
          })}
          <li>
            <p className="cv-body">{mcqItem.prompt}</p>
            <ul className="cv-mcq-options" role="listbox" aria-label="Question 6">
              {mcqItem.options.map((option) => {
                const optLetter = option.id;
                const selected = (mcq[mcqItem.id] ?? "") === optLetter;
                const isCorrect = matches(optLetter, mcqItem.answers);
                const typedOk = matches(mcq[mcqItem.id] ?? "", mcqItem.answers);
                let result: "correct" | "wrong" | undefined;
                if (q21Checked && selected) result = typedOk ? "correct" : "wrong";
                else if (q21Show && isCorrect) result = "correct";
                return (
                  <li key={optLetter}>
                    <button
                      type="button"
                      className="cv-mcq-option"
                      role="option"
                      aria-selected={selected}
                      aria-pressed={selected}
                      data-result={result}
                      onClick={() => {
                        setQ21Checked(false);
                        setMcq((current) => ({ ...current, [mcqItem.id]: optLetter }));
                      }}
                    >
                      <span className="cv-mcq-letter">{optLetter}</span>
                      <span className="cv-mcq-text">{option.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {q21Show && (
              <p className="cv-feedback" data-tone="ok">
                Answer: {mcqItem.answers[0]}
              </p>
            )}
          </li>
        </ol>
        <ExerciseActions
          letter="2.1"
          checked={q21Checked}
          show={q21Show}
          onToggleCheck={() => setQ21Checked((value) => !value)}
          onToggleShow={() => setQ21Show((value) => !value)}
        />
      </div>

      <BankClozeExercise
        letter="2.2"
        instruction="Complete the text with words from the box."
        bank={UNIT_16_EX_2_2_BANK}
        items={UNIT_16_EX_2_2}
        template={UNIT_16_EX_2_2_TEXT}
        persistKey="unit-16-fuels:2.2"
        lead={<h3 className="cv-article-title cv-u16-article-title">Fuelling our cars</h3>}
      />

      <aside className="cv-note" data-kind="error" aria-label="Error warning">
        <p className="cv-note-title">Error warning</p>
        <p className="cv-body">
          <strong>Gas</strong> is the American word for <em>petrol</em>. <strong>Smoke</strong> is
          produced when something burns. <strong>Fumes</strong> are the gases produced by chemicals
          such as petrol: <em>Older cars generate a great deal of fumes.</em> NOT{" "}
          <s className="cv-strike">a great deal of gas</s> /{" "}
          <s className="cv-strike">a great deal of smoke</s>.
        </p>
      </aside>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.3</span>
          <span className="cv-instruction">
            Decide whether these sentences are true or false. Underline the parts of the text that
            gave you your answer.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_16_EX_2_3.map((item) => {
            const isExample = "example" in item && item.example;
            const value = isExample ? "True" : (tf[item.id] ?? "");
            const ok = matches(value, item.answers);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  {isExample ? (
                    <span className="cv-exam-example">True</span>
                  ) : (
                    <ChoiceGap
                      aria-label={`True/False ${item.id}`}
                      value={value}
                      choices={TRUE_FALSE_CHOICES}
                      result={tfChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setTfChecked(false);
                        setTf((current) => ({ ...current, [item.id]: next }));
                      }}
                    />
                  )}
                </span>
                {tfShow && !isExample && (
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
          checked={tfChecked}
          show={tfShow}
          onToggleCheck={() => setTfChecked((value) => !value)}
          onToggleShow={() => setTfShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.4</span>
          <span className="cv-instruction">Which is the odd one out? Try to explain why.</span>
        </h2>
        <ol className="cv-u9-odd">
          {UNIT_16_EX_2_4.map((item, index) => {
            const id = `u16-24-${index + 1}`;
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0] : (odd[id] ?? "");
            const why = isExample ? item.why : (oddWhy[id] ?? "");
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-u9-odd-num" aria-hidden>
                  {index + 1}
                </span>
                <div className="cv-u9-odd-row">
                  <div
                    className="cv-u9-odd-words"
                    role="group"
                    aria-label={`Odd one out ${index + 1}`}
                  >
                    {item.words.map((word) => {
                      const selected = norm(value) === norm(word);
                      if (isExample) {
                        return (
                          <span
                            key={word}
                            className="cv-u9-odd-word"
                            data-selected={selected ? "true" : undefined}
                            data-example={selected ? "true" : undefined}
                          >
                            {word}
                          </span>
                        );
                      }
                      return (
                        <button
                          key={word}
                          type="button"
                          className="cv-u9-odd-word"
                          data-selected={selected ? "true" : undefined}
                          data-result={
                            oddChecked && selected ? (ok ? "correct" : "wrong") : undefined
                          }
                          onClick={() => {
                            setOddChecked(false);
                            setOdd((current) => ({ ...current, [id]: word }));
                          }}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>
                  {isExample ? (
                    <span className="cv-u9-odd-why cv-exam-example">{item.why}</span>
                  ) : (
                    <input
                      className="cv-gap cv-u9-odd-why"
                      aria-label={`Why for item ${index + 1}`}
                      placeholder="…"
                      value={why}
                      onChange={(event) => {
                        setOddWhy((current) => ({ ...current, [id]: event.target.value }));
                      }}
                    />
                  )}
                </div>
                {oddShow && !isExample && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]} — {item.why}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.4"
          checked={oddChecked}
          show={oddShow}
          onToggleCheck={() => setOddChecked((value) => !value)}
          onToggleShow={() => setOddShow((value) => !value)}
        />
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.5</span>
              <span className="cv-instruction">
                Answer these questions using as many new words and phrases from this unit as you
                can. If possible, record yourself and then listen to your answers.
              </span>
            </h2>
            <SpeakingPromptList
              letter="2.5"
              persistScope="unit-16-fuels:2.5"
              prompts={UNIT_16_EX_2_5}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              In the speaking test you will be assessed on your &apos;lexical resource&apos; – in
              other words, whether you can use a wide range of vocabulary accurately. Think about
              your answers to these questions. Did you have to hesitate to search for words? Which
              words did you manage to use? Which words do you still need to practise?
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
