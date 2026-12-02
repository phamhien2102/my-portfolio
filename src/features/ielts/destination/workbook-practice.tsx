"use client";

import Image from "next/image";
import { Fragment, useCallback, useEffect, useId, useState } from "react";

import practiceData from "./content/workbook-units-2-10.json";
import newUnitData from "./content/workbook-units-11-12.json";
import laterUnitData from "./content/workbook-units-13-15.json";
import latestUnitData from "./content/workbook-units-16-19.json";
import nextUnitData from "./content/workbook-units-20-24.json";
import newNextUnitData from "./content/workbook-units-25-26.json";
import nextBookUnitsData from "./content/workbook-units-27-30.json";
import destinationUnits31to33Data from "./content/workbook-units-31-33.json";
import finalUnitsData from "./content/workbook-units-34-42.json";
import reviewData from "./content/workbook-reviews-1-3.json";
import laterReviewData from "./content/workbook-reviews-4-5.json";
import latestReviewData from "./content/workbook-reviews-6.json";
import nextReviewData from "./content/workbook-reviews-7-8.json";
import newReviewData from "./content/workbook-reviews-9.json";
import nextReviewDataSet from "./content/workbook-reviews-10-11.json";
import finalReviewData from "./content/workbook-reviews-12-14.json";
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
} & ({ answers: string[][]; grid?: number[] } | { options: string[]; correct: number });

type ExerciseSpec = Illustration & {
  letter: string;
  storageLetter?: string;
  instruction: string;
  items: Item[];
  bank?: string;
  wordBanks?: { start: number; words: string }[];
  endingBank?: boolean;
  pictureChoices?: boolean;
  start?: number;
  example?: string;
  passageTitle?: string;
  hints?: string[];
  lettered?: boolean;
  marks?: number;
  passage?: boolean;
  select?: boolean;
  selfCheck?: boolean;
  long?: boolean;
};

const exercises: Record<number, ExerciseSpec[]> = {
  ...practiceData,
  ...newUnitData,
  ...laterUnitData,
  ...latestUnitData,
  ...nextUnitData,
  ...newNextUnitData,
  ...nextBookUnitsData,
  ...destinationUnits31to33Data,
  ...finalUnitsData,
};
const reviews: Record<string, ExerciseSpec[]> = {
  ...reviewData,
  ...laterReviewData,
  ...latestReviewData,
  ...nextReviewData,
  ...newReviewData,
  ...nextReviewDataSet,
  ...finalReviewData,
};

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

export function WorkbookPractice({ unit, letters }: { unit: number | string; letters?: string }) {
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
      {sections
        .filter(({ letter }) => !letters || letters.includes(letter))
        .map((exercise) => (
          <WorkbookExercise
            key={exercise.letter}
            unit={unit}
            letter={exercise.letter}
            storageLetter={exercise.storageLetter}
            instruction={exercise.instruction}
          >
            {(state) => (
              <>
                {exercise.passageTitle && <h3>{exercise.passageTitle}</h3>}
                {exercise.bank && <p className="d1-workbook-bank">{exercise.bank}</p>}
                <WorkbookIllustration unit={unit} illustration={exercise} />
                {exercise.example && <p className="d1-workbook-example">{exercise.example}</p>}
                {exercise.passage ? (
                  <p className="d1-workbook-bank">
                    <WorkbookItem
                      item={exercise.items[0]}
                      number={1}
                      state={state}
                      passageStart={exercise.start ?? 1}
                      hints={exercise.hints}
                    />
                  </p>
                ) : exercise.items.some((item) => "answers" in item && item.grid) ? (
                  <WorkbookCrossword items={exercise.items} state={state} />
                ) : (
                  <WorkbookItemList exercise={exercise} state={state} unit={unit} />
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

function WorkbookItemList({
  exercise,
  state,
  unit,
}: {
  exercise: ExerciseSpec;
  state: ExerciseState;
  unit: number | string;
}) {
  const first = exercise.start ?? 1;
  const groups = exercise.wordBanks ?? [{ start: first, words: "" }];
  const lead = exercise.items[0];
  const endings = exercise.endingBank && "options" in lead ? lead.options : null;
  const lists = groups.map(({ start, words }, index) => {
    const end = groups[index + 1]?.start ?? first + exercise.items.length;
    const items = exercise.items.slice(start - first, end - first);
    return (
      <Fragment key={start}>
        {words && <p className="d1-workbook-bank">{words}</p>}
        <ol
          className={`d1-workbook-list${exercise.pictureChoices ? "d1-workbook-picture-choices" : ""}${items[0]?.number ? "d1-crossword-clues" : ""}`}
          start={start}
        >
          {items.map((item, offset) => (
            <li key={start + offset}>
              {item.number && <strong>{item.number}. </strong>}
              <WorkbookIllustration unit={unit} illustration={item} />
              <WorkbookItem
                item={item}
                number={start + offset}
                state={state}
                select={exercise.select}
                selfCheck={exercise.selfCheck}
                long={exercise.long}
                lettered={exercise.lettered}
                endingBank={exercise.endingBank}
              />
            </li>
          ))}
        </ol>
      </Fragment>
    );
  });
  return endings ? (
    <div className="d1-workbook-match">
      <div>{lists}</div>
      <ol className="d1-workbook-list d1-workbook-endings" type="A" aria-label="Sentence endings">
        {endings.map((ending) => (
          <li key={ending}>{ending}</li>
        ))}
      </ol>
    </div>
  ) : (
    lists
  );
}

function WorkbookCrossword({ items, state }: { items: Item[]; state: ExerciseState }) {
  const clues = items.flatMap((item, index) => {
    if (!("answers" in item) || !item.grid || !item.number) return [];
    const [row, column] = item.grid;
    const [label, direction] = item.number.split(" ");
    return [{ item, row, column, label, direction, number: index + 1 }];
  });
  const cells = new Map<string, { row: number; column: number; label?: string; value?: string }>();
  for (const clue of clues) {
    const entry = state.answers[`${clue.number}-1`]?.trim() ?? "";
    for (let offset = 0; offset < clue.item.answers[0][0].length; offset += 1) {
      const row = clue.row + (clue.direction === "Down" ? offset : 0);
      const column = clue.column + (clue.direction === "Across" ? offset : 0);
      const key = `${row}-${column}`;
      const cell = cells.get(key) ?? { row, column };
      if (offset === 0) cell.label = clue.label;
      cell.value ||= entry[offset]?.toUpperCase();
      cells.set(key, cell);
    }
  }
  return (
    <div className="d1-crossword-layout">
      <div
        className="d1-crossword-grid"
        aria-hidden="true"
        style={{
          gridTemplateColumns: `repeat(${Math.max(...Array.from(cells.values(), ({ column }) => column))}, minmax(0, 1fr))`,
        }}
      >
        {Array.from(cells, ([key, cell]) => (
          <div key={key} style={{ gridRow: cell.row, gridColumn: cell.column }}>
            {cell.label && <sup>{cell.label}</sup>}
            {cell.value}
          </div>
        ))}
      </div>
      <div>
        {["Across", "Down"].map((direction) => (
          <section key={direction}>
            <h3>{direction}</h3>
            <ol className="d1-workbook-list">
              {clues
                .filter((clue) => clue.direction === direction)
                .map(({ item, label, number }) => (
                  <li key={label} value={Number(label)}>
                    <WorkbookItem item={item} number={number} state={state} />
                  </li>
                ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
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
  hints,
  lettered,
  endingBank,
}: {
  item: Item;
  number: number;
  state: ExerciseState;
  passageStart?: number;
  select?: boolean;
  selfCheck?: boolean;
  long?: boolean;
  hints?: string[];
  lettered?: boolean;
  endingBank?: boolean;
}) {
  if ("options" in item)
    return (
      <WorkbookChoices
        item={item}
        number={number}
        state={state}
        select={select}
        lettered={lettered}
        endingBank={endingBank}
      />
    );

  const parts = item.prompt.split("{}");
  return parts.map((part, index) => (
    <Fragment key={index}>
      {index > 0 && (
        <>
          {passageStart !== undefined && <sup>{passageStart + index - 1}</sup>}
          <AnswerField
            state={state}
            item={
              passageStart === undefined
                ? Number.parseInt(item.number ?? "", 10) || number
                : passageStart + index - 1
            }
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
          {hints?.[index - 1] && (
            <strong className="d1-workbook-word-hint">{hints[index - 1]}</strong>
          )}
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
  lettered: forceLettered = false,
  endingBank = false,
}: {
  item: Extract<Item, { options: string[] }>;
  number: number;
  state: ExerciseState;
  select?: boolean;
  lettered?: boolean;
  endingBank?: boolean;
}) {
  const name = useId();
  const id = String(number);
  const answer = state.answers[id];
  const result = answerResult(state.isChecked(id), answer, answer === String(item.correct));
  const label = `Exercise ${state.letter}, question ${number}`;
  const [before, after] = item.prompt.split("{}");
  const lettered = !select && (forceLettered || item.options.length === 4);
  return (
    <>
      {lettered ? (
        <div>
          {before}
          <span aria-hidden="true">_____</span>
          {after}
        </div>
      ) : after === undefined ? (
        before.trim() ? (
          <div>{before}</div>
        ) : null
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
          <option value="">{endingBank ? "—" : "Choose an ending"}</option>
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
