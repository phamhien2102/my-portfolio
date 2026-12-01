"use client";

import Image from "next/image";
import { Fragment } from "react";

import {
  backgammon,
  choices,
  continuous,
  helen,
  mixed,
  rewrite,
  type Sentence,
} from "./unit-1-exercises";

import {
  AnswerFeedback,
  AnswerField,
  WorkbookExercise as Exercise,
  answerResult,
  type ExerciseState,
} from "./workbook-exercise";

function SentenceList({ rows, state }: { rows: Sentence[]; state: ExerciseState }) {
  return (
    <ol className="d1-workbook-list">
      {rows.map((parts, row) => (
        <li key={row}>
          {parts.map((part, index) =>
            typeof part === "string" ? (
              <Fragment key={index}>{part}</Fragment>
            ) : (
              <AnswerField
                key={index}
                state={state}
                item={row + 1}
                id={`${row + 1}-${index}`}
                detail={`blank ${parts.slice(0, index + 1).filter((piece) => typeof piece !== "string").length}`}
                answers={[part.answer, ...part.also]}
              />
            ),
          )}
        </li>
      ))}
    </ol>
  );
}

export function Unit1Practice() {
  return (
    <>
      <Exercise
        letter="A"
        instruction="Look at the pictures of Helen and write sentences in the present simple."
      >
        {(state) => (
          <ol className="d1-workbook-list d1-helen-grid">
            {helen.map(([image, description, prompt, sentence, ...alternatives], index) => (
              <li key={image}>
                <Image
                  src={`/ielts/destination/unit-1/${image}.webp`}
                  alt={description}
                  width={203}
                  height={105}
                />
                <p>
                  <em>{prompt}</em>
                </p>
                {index === 0 ? (
                  <p className="d1-workbook-example">{sentence}</p>
                ) : (
                  <AnswerField
                    state={state}
                    item={index + 1}
                    answers={[sentence, ...alternatives]}
                    multiline
                    model
                  />
                )}
              </li>
            ))}
          </ol>
        )}
      </Exercise>
      <Exercise
        letter="B"
        instruction="Complete the sentences using the present continuous. Use negative forms where needed."
      >
        {(state) => <SentenceList rows={continuous} state={state} />}
      </Exercise>
      <Exercise letter="C" instruction="Rewrite the words or phrases in bold.">
        {(state) => (
          <ol className="d1-workbook-list">
            {rewrite.map(([before, phrase, after, ...answers], index) => (
              <li key={phrase}>
                <div>
                  {before}
                  <strong>{phrase}</strong>
                  {after}
                </div>
                <AnswerField state={state} item={index + 1} answers={answers} />
              </li>
            ))}
          </ol>
        )}
      </Exercise>
      <Exercise letter="D" instruction="Circle the correct word or phrase.">
        {(state) => (
          <ol className="d1-workbook-list">
            {choices.map(([before, first, second, after, answer], index) => {
              const id = String(index + 1);
              const result = answerResult(
                state.isChecked(id),
                state.answers[id],
                state.answers[id] === String(answer),
              );
              return (
                <li key={id}>
                  {before}
                  <span role="radiogroup" aria-label={`Exercise D, question ${id}`}>
                    {[first, second].map((option, optionIndex) => (
                      <Fragment key={option}>
                        {optionIndex > 0 && " / "}
                        <label className="d1-word-choice">
                          <input
                            type="radio"
                            name={`d1-u1-d-${id}`}
                            checked={state.answers[id] === String(optionIndex + 1)}
                            onChange={() => state.update(id, String(optionIndex + 1))}
                          />
                          <span
                            data-result={
                              result === "unanswered" ||
                              state.answers[id] === String(optionIndex + 1)
                                ? result
                                : undefined
                            }
                          >
                            {option}
                          </span>
                        </label>
                      </Fragment>
                    ))}
                  </span>
                  {after}
                  <AnswerFeedback
                    result={result}
                    solution={
                      state.showAnswers ? `Answer: ${answer === 1 ? first : second}` : undefined
                    }
                  />
                </li>
              );
            })}
          </ol>
        )}
      </Exercise>
      <Exercise
        letter="E"
        instruction="Complete the sentences with verbs from the box. Use the present simple or present continuous."
      >
        {(state) => (
          <>
            <p className="d1-workbook-bank">
              belong · do · have · help · hold · move · use · watch
            </p>
            <SentenceList rows={mixed} state={state} />
          </>
        )}
      </Exercise>
      <Exercise
        letter="F"
        instruction="Underline ten verbs in the wrong tense and rewrite them correctly."
      >
        {(state) => {
          const verbs = backgammon.filter((part) => typeof part !== "string");
          const selected = verbs.filter(
            ({ phrase }) => state.answers[`selected-${phrase}`] === "yes",
          );
          const incorrect = selected.filter(({ corrections }) => !corrections.length);
          return (
            <>
              <p className="d1-workbook-bank">
                {backgammon.map((part, index) =>
                  typeof part === "string" ? (
                    <Fragment key={index}>{part}</Fragment>
                  ) : (
                    <button
                      key={part.phrase}
                      type="button"
                      className="d1-underline-verb"
                      aria-pressed={state.answers[`selected-${part.phrase}`] === "yes"}
                      data-result={answerResult(
                        state.answers[`selected-${part.phrase}`] === "yes" &&
                          state.isChecked(`selected-${part.phrase}`),
                        state.answers[`selected-${part.phrase}`],
                        part.corrections.length > 0,
                      )}
                      onClick={() =>
                        state.update(
                          `selected-${part.phrase}`,
                          state.answers[`selected-${part.phrase}`] === "yes" ? "" : "yes",
                          `rewrite-${part.phrase}`,
                        )
                      }
                    >
                      {part.phrase}
                    </button>
                  ),
                )}
              </p>
              <p>{selected.length} of 10 selected</p>
              {verbs.every(({ phrase }) => state.isChecked(`selected-${phrase}`)) && (
                <p
                  className="d1-workbook-feedback"
                  data-result={
                    incorrect.length > 0 || selected.length !== 10 ? "incorrect" : "correct"
                  }
                >
                  {incorrect.length > 0 && `${incorrect.length} incorrect selections. `}
                  {10 - selected.length + incorrect.length} incorrect verb forms left to select.
                </p>
              )}
              <ol className="d1-workbook-list">
                {selected.map(({ phrase, corrections }, index) => (
                  <li key={phrase}>
                    <strong>{phrase}</strong>{" "}
                    <AnswerField
                      state={{ ...state, showAnswers: false }}
                      item={index + 1}
                      id={`rewrite-${phrase}`}
                      detail={phrase}
                      answers={corrections}
                    />
                  </li>
                ))}
              </ol>
              {state.showAnswers && (
                <ol className="d1-workbook-list" aria-label="Exercise F answer key">
                  {verbs
                    .filter(({ corrections }) => corrections.length > 0)
                    .map(({ phrase, corrections }) => (
                      <li key={phrase}>
                        {phrase} → {corrections[0]}
                      </li>
                    ))}
                </ol>
              )}
            </>
          );
        }}
      </Exercise>
    </>
  );
}
