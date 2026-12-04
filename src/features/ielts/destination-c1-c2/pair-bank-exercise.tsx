"use client";

import type { ReactNode } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";

export type PairBankItem = {
  prompt: string;
  answers: string[];
  pairBank?: string[];
};

type PairBankExerciseProps<T extends PairBankItem> = {
  letter: string;
  items: T[];
  saved: Record<string, string>;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
  isCorrect: (item: T, value: string) => boolean;
  formatPrompt: (prompt: string) => ReactNode;
  normalise: (value: string) => string;
};

export function PairBankExercise<T extends PairBankItem>({
  letter,
  items,
  saved,
  save,
  checked,
  revealed,
  isCorrect,
  formatPrompt,
  normalise,
}: PairBankExerciseProps<T>) {
  return (
    <ol className="d1-workbook-list c1-u4-pair-items">
      {items.map((item, index) => {
        const id = `${letter}-${index}`;
        const value = saved[id] ?? "";
        const options = item.pairBank ?? [];
        const answerOption =
          options.find((option) =>
            item.answers.some((answer) => normalise(answer) === normalise(option)),
          ) ??
          item.answers[0] ??
          "";
        const shown = revealed ? answerOption : value;
        const correct = isCorrect(item, value);
        const result = checked
          ? correct
            ? "correct"
            : value
              ? "incorrect"
              : "unanswered"
          : undefined;
        const parts = item.prompt.split("___");
        const multiBank = options.length > 2;
        return (
          <li key={id}>
            <p className="c1-u4-pair-line c1-inline-choice">
              {parts.map((part, partIndex) => (
                <span key={partIndex}>
                  {formatPrompt(part)}
                  {partIndex < parts.length - 1 &&
                    (multiBank ? (
                      <span
                        className="c1-u18-gap"
                        data-result={revealed ? "correct" : result}
                        data-filled={shown ? "true" : undefined}
                        data-solution={revealed ? "true" : undefined}
                      >
                        {shown || "\u00a0"}
                      </span>
                    ) : (
                      <span
                        className="c1-inline-options"
                        role="radiogroup"
                        aria-label={`Exercise ${letter}, item ${index + 1}`}
                        data-result={revealed ? undefined : result}
                      >
                        {options.map((option) => {
                          const isAnswer = normalise(option) === normalise(answerOption);
                          const selected = revealed
                            ? isAnswer
                            : normalise(value) === normalise(option) ||
                              (normalise(option) === normalise(answerOption) &&
                                item.answers.some(
                                  (answer) => normalise(answer) === normalise(value),
                                ));
                          return (
                            <label className="d1-word-choice" key={option}>
                              <input
                                type="radio"
                                name={id}
                                value={option}
                                checked={selected}
                                onChange={() => save(id, option)}
                              />
                              <span
                                data-result={
                                  revealed
                                    ? isAnswer
                                      ? "correct"
                                      : undefined
                                    : selected
                                      ? result
                                      : undefined
                                }
                              >
                                {option}
                              </span>
                            </label>
                          );
                        })}
                      </span>
                    ))}
                </span>
              ))}
              {checked && !revealed && !multiBank && <AnswerFeedback result={result} />}
            </p>
            {multiBank && (
              <span
                className="c1-inline-options c1-u18-bank-options"
                role="radiogroup"
                aria-label={`Exercise ${letter}, item ${index + 1}`}
              >
                {options.map((option) => {
                  const isAnswer = normalise(option) === normalise(answerOption);
                  const selected = revealed
                    ? isAnswer
                    : normalise(value) === normalise(option) ||
                      (normalise(option) === normalise(answerOption) &&
                        item.answers.some((answer) => normalise(answer) === normalise(value)));
                  return (
                    <label className="d1-word-choice" key={option}>
                      <input
                        type="radio"
                        name={id}
                        value={option}
                        checked={selected}
                        onChange={() => save(id, option)}
                      />
                      <span data-result={revealed && isAnswer ? "correct" : undefined}>
                        {option}
                      </span>
                    </label>
                  );
                })}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
