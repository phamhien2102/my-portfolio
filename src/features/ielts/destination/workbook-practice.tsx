"use client";

import Image from "next/image";
import { Fragment, useCallback, useEffect, useId, useState } from "react";

import practiceData from "./content/workbook-units-2-10.json";
import reviewData from "./content/workbook-reviews-1-3.json";
import {
  AnswerFeedback,
  AnswerField,
  WorkbookExercise,
  answerResult,
  matchesAnswer,
  type ExerciseState,
} from "./workbook-exercise";

type Illustration = {
  image?: string;
  imageDescription?: string;
  imageWidth?: number;
  imageHeight?: number;
};

type Item = Illustration & {
  number?: string;
  prompt: string;
} & ({ answers: string[][] } | { options: string[]; correct: number });

type ExerciseSpec = Illustration & {
  letter: string;
  instruction: string;
  items: Item[];
  bank?: string;
  start?: number;
  example?: string;
  passageTitle?: string;
  marks?: number;
  passage?: boolean;
  select?: boolean;
  selfCheck?: boolean;
  long?: boolean;
};

const exercises: Record<number, ExerciseSpec[]> = practiceData;
const reviews: Record<string, ExerciseSpec[]> = reviewData;

export function hasWorkbookPractice(section: number | string) {
  return typeof section === "number"
    ? Object.hasOwn(exercises, section)
    : Object.hasOwn(reviews, section);
}

function WorkbookIllustration({
  unit,
  illustration,
}: {
  unit: number | string;
  illustration: Illustration;
}) {
  const { image, imageDescription, imageWidth, imageHeight } = illustration;
  if (!image || !imageWidth || !imageHeight) return null;
  return (
    <Image
      className="d1-workbook-illustration"
      src={`/ielts/destination/unit-${unit}/${image}.webp`}
      alt={imageDescription ?? ""}
      width={imageWidth}
      height={imageHeight}
      unoptimized
    />
  );
}

function promptText(text: string) {
  return text.split("\n").map((line, lineIndex) => (
    <Fragment key={lineIndex}>
      {lineIndex > 0 && <br />}
      {line
        .split("**")
        .map((part, index) => (index % 2 ? <strong key={index}>{part}</strong> : part))}
    </Fragment>
  ));
}

function maximumMarks(exercise: ExerciseSpec) {
  const questions =
    exercise.passage && "answers" in exercise.items[0]
      ? exercise.items[0].answers.length
      : exercise.items.length;
  return questions * (exercise.marks ?? 1);
}

function ReviewMarks({
  exercise,
  state,
  onChange,
}: {
  exercise: ExerciseSpec;
  state: ExerciseState;
  onChange: (letter: string, score: number | null) => void;
}) {
  const perQuestion = exercise.marks ?? 1;
  const score = state.feedbackVisible
    ? exercise.items.reduce((total, item, index) => {
        const number = index + (exercise.start ?? 1);
        if ("options" in item) {
          const id = String(number);
          return (
            total +
            (state.isChecked(id) && state.answers[id] === String(item.correct) ? perQuestion : 0)
          );
        }
        const correct = item.answers.map((accepted, blank) => {
          const id = `${exercise.passage ? 1 : number}-${blank + 1}`;
          return state.isChecked(id) && matchesAnswer(state.answers[id] ?? "", accepted);
        });
        const correctCount = exercise.passage
          ? correct.filter(Boolean).length
          : Number(correct.every(Boolean));
        return total + correctCount * perQuestion;
      }, 0)
    : null;

  useEffect(() => onChange(exercise.letter, score), [exercise.letter, score, onChange]);
  return (
    <p className="d1-review-marks">
      {score === null
        ? `${perQuestion} ${perQuestion === 1 ? "mark" : "marks"} per answer`
        : `${score} / ${maximumMarks(exercise)} marks`}
    </p>
  );
}

export function WorkbookPractice({ unit }: { unit: number | string }) {
  const review = typeof unit === "string";
  const sections = review ? reviews[unit] : exercises[unit];
  const [scores, setScores] = useState<Record<string, number>>({});
  const updateScore = useCallback((letter: string, score: number | null) => {
    setScores((current) => {
      if ((current[letter] ?? null) === score) return current;
      const next = { ...current };
      if (score === null) delete next[letter];
      else next[letter] = score;
      return next;
    });
  }, []);
  if (!sections) return null;
  const checkedCount = Object.keys(scores).length;

  return (
    <>
      {sections.map((exercise) => (
        <WorkbookExercise
          key={exercise.letter}
          unit={unit}
          letter={exercise.letter}
          instruction={exercise.instruction}
        >
          {(state) => (
            <>
              <WorkbookIllustration unit={unit} illustration={exercise} />
              {exercise.passageTitle && <h3>{exercise.passageTitle}</h3>}
              {exercise.bank && <p className="d1-workbook-bank">{exercise.bank}</p>}
              {exercise.example && <p className="d1-workbook-example">{exercise.example}</p>}
              {exercise.passage ? (
                <p className="d1-workbook-bank">
                  <WorkbookItem
                    item={exercise.items[0]}
                    number={1}
                    state={state}
                    passageStart={exercise.start ?? 1}
                  />
                </p>
              ) : (
                <ol
                  className={`d1-workbook-list${exercise.items[0]?.number ? "d1-crossword-clues" : ""}`}
                  start={exercise.start}
                >
                  {exercise.items.map((item, index) => {
                    const number = index + (exercise.start ?? 1);
                    return (
                      <li key={number}>
                        {item.number && <strong>{item.number}. </strong>}
                        <WorkbookIllustration unit={unit} illustration={item} />
                        <WorkbookItem
                          item={item}
                          number={number}
                          state={state}
                          select={exercise.select}
                          selfCheck={exercise.selfCheck}
                          long={exercise.long}
                        />
                      </li>
                    );
                  })}
                </ol>
              )}
              {review && <ReviewMarks exercise={exercise} state={state} onChange={updateScore} />}
            </>
          )}
        </WorkbookExercise>
      ))}
      {review && (
        <p className="d1-review-marks" aria-live="polite">
          {checkedCount === 0
            ? "Total available: 50 marks"
            : `${checkedCount === sections.length ? "Total mark" : "Checked score"}: ${Object.values(scores).reduce((sum, score) => sum + score, 0)} / 50`}
        </p>
      )}
    </>
  );
}

function WorkbookItem({
  item,
  number,
  state,
  passageStart,
  select,
  selfCheck,
  long,
}: {
  item: Item;
  number: number;
  state: ExerciseState;
  passageStart?: number;
  select?: boolean;
  selfCheck?: boolean;
  long?: boolean;
}) {
  if ("options" in item)
    return <WorkbookChoices item={item} number={number} state={state} select={select} />;

  const parts = item.prompt.split("{}");
  return parts.map((part, index) => (
    <Fragment key={index}>
      {index > 0 && (
        <>
          {passageStart !== undefined && <sup>{passageStart + index - 1}</sup>}
          <AnswerField
            state={state}
            item={passageStart === undefined ? number : passageStart + index - 1}
            id={`${number}-${index}`}
            detail={
              item.number ??
              (item.answers.length > 1 && passageStart === undefined ? `blank ${index}` : undefined)
            }
            answers={item.answers[index - 1]}
            multiline={long}
            model={selfCheck}
            selfCheck={selfCheck}
          />
        </>
      )}
      {promptText(part)}
    </Fragment>
  ));
}

function WorkbookChoices({
  item,
  number,
  state,
  select,
}: {
  item: Extract<Item, { options: string[] }>;
  number: number;
  state: ExerciseState;
  select?: boolean;
}) {
  const name = useId();
  const id = String(number);
  const answer = state.answers[id];
  const result = answerResult(state.isChecked(id), answer, answer === String(item.correct));
  const label = `Exercise ${state.letter}, question ${number}`;
  const [before, after] = item.prompt.split("{}");
  const lettered = !select && item.options.length === 4;
  return (
    <>
      {lettered ? (
        <div>
          {before}
          <span aria-hidden="true">_____</span>
          {after}
        </div>
      ) : after === undefined ? (
        <div>{before}</div>
      ) : (
        before
      )}
      {select ? (
        <select
          className="d1-workbook-select"
          aria-label={label}
          data-result={result}
          value={answer ?? ""}
          onChange={(event) => state.update(id, event.target.value)}
        >
          <option value="">Choose an ending</option>
          {item.options.map((option, index) => (
            <option key={option} value={index}>
              {String.fromCharCode(65 + index)}. {option}
            </option>
          ))}
        </select>
      ) : (
        <span
          className={
            lettered
              ? "d1-workbook-lettered-options"
              : after === undefined
                ? "d1-workbook-stacked-choices"
                : undefined
          }
          role="radiogroup"
          aria-label={label}
        >
          {item.options.map((option, index) => (
            <Fragment key={index}>
              {!lettered && after !== undefined && index > 0 && " / "}
              <label className="d1-word-choice">
                <input
                  type="radio"
                  name={name}
                  checked={answer === String(index)}
                  onChange={() => state.update(id, String(index))}
                />
                <span
                  data-result={
                    result === "unanswered" || answer === String(index) ? result : undefined
                  }
                >
                  {lettered && `${String.fromCharCode(65 + index)}. `}
                  {option}
                </span>
              </label>
            </Fragment>
          ))}
        </span>
      )}
      {!lettered && after}
      <AnswerFeedback
        result={result}
        solution={state.showAnswers ? `Answer: ${item.options[item.correct]}` : undefined}
      />
    </>
  );
}
