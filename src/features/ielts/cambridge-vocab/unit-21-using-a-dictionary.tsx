"use client";

import { useMemo, useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U21 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_21_EX_1_1_TYPE_OPTIONS,
  UNIT_21_EX_1_1_WHEN_OPTIONS,
  UNIT_21_EX_1_1_WHICH_TRUE_OPTIONS,
  UNIT_21_EX_1_2_ITEMS,
  UNIT_21_EX_1_2_MEANINGS,
  UNIT_21_EX_1_3_QUESTIONS,
  UNIT_21_EX_1_6_ITEMS,
  UNIT_21_EX_1_6_MEANING_POOL,
  UNIT_21_EX_1_7_ITEMS,
  UNIT_21_PHONETIC_SYMBOLS,
} from "./unit-21-content";
import { MatchExercise } from "./unit-1-widgets";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

/** Unit 21 · Using a dictionary (book page 110–111). */
export function Unit21UsingDictionary() {
  const [dictQ, setDictQ] = useCvPersistedState<Record<string, string>>(
    "unit-21-using-a-dictionary:1.1",
    {},
  );

  const [dictShow, setDictShow] = useState(false);

  const [orgAnswers, setOrgAnswers] = useCvPersistedState<Record<string, string>>(
    "unit-21-using-a-dictionary:1.3",
    {},
  );
  const [orgShow, setOrgShow] = useState(false);

  // 1.6 — two meanings per word.
  const [m16, setM16] = useCvPersistedState<Record<string, { a: string; b: string }>>(
    "unit-21-using-a-dictionary:1.6",
    {},
  );
  const [m16Checked, setM16Checked] = useState(false);
  const [m16Show, setM16Show] = useState(false);

  // 1.7 — match vowel to phonetic symbol.
  const [m17, setM17] = useCvPersistedState<Record<string, string>>(
    "unit-21-using-a-dictionary:1.7",
    {},
  );
  const [m17Checked, setM17Checked] = useState(false);
  const [m17Show, setM17Show] = useState(false);

  const yesNoChoices = useMemo(() => ["Yes", "No"] as const, []);

  const renderDictQuestion = ({
    id,
    label,
    options,
  }: {
    id: string;
    label: string;
    options: readonly string[];
  }) => {
    const value = dictQ[id] ?? "";
    return (
      <li>
        <span className="cv-body">
          {label}{" "}
          <select
            className="cv-gap"
            aria-label={`1.1 ${id}`}
            value={value}
            onChange={(event) => setDictQ((current) => ({ ...current, [id]: event.target.value }))}
          >
            <option value="">—</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </span>
      </li>
    );
  };

  return (
    <section id={CV_U21.usingDictionary} className="chapter">
      <p className="lead">
        <span className="cv-wash">{/* Book heading */}Using a dictionary</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">Answer these questions about your dictionary.</span>
        </h2>
        <ol className="cv-list">
          {renderDictQuestion({
            id: "type",
            label: "What type of dictionary do you have?",
            options: UNIT_21_EX_1_1_TYPE_OPTIONS,
          })}
          {renderDictQuestion({
            id: "when",
            label: "When do you use it?",
            options: UNIT_21_EX_1_1_WHEN_OPTIONS,
          })}
          {renderDictQuestion({
            id: "which",
            label: "Which of the following is true for you?",
            options: UNIT_21_EX_1_1_WHICH_TRUE_OPTIONS,
          })}
        </ol>
        <ExerciseActions
          letter="1.1"
          checked={false}
          show={dictShow}
          hideCheck
          onToggleCheck={() => undefined}
          onToggleShow={() => setDictShow((value) => !value)}
        />
        {dictShow ? (
          <p className="cv-feedback" data-tone="ok">
            Self-check — use your own dictionary.
          </p>
        ) : null}
      </div>

      <MatchExercise
        letter="1.2"
        instruction="The words in column A are all related to dictionaries. Match the words to the correct meaning in column B."
        items={UNIT_21_EX_1_2_ITEMS}
        choices={UNIT_21_EX_1_2_MEANINGS}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <span className="cv-instruction">Do you know how your dictionary is organised?</span>
        </h2>
        <ul className="cv-list">
          {UNIT_21_EX_1_3_QUESTIONS.map((q) => {
            const value = orgAnswers[q] ?? "";
            return (
              <li key={q}>
                <span className="cv-body">
                  {q}{" "}
                  <ChoiceGap
                    aria-label={`1.3 ${q}`}
                    value={value}
                    choices={yesNoChoices as unknown as string[]}
                    onChange={(next) => setOrgAnswers((current) => ({ ...current, [q]: next }))}
                  />
                </span>
              </li>
            );
          })}
        </ul>
        <ExerciseActions
          letter="1.3"
          checked={false}
          show={orgShow}
          hideCheck
          onToggleCheck={() => undefined}
          onToggleShow={() => setOrgShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.6</span>
          <span className="cv-instruction">
            Some words can have more than one meaning so don&apos;t assume the first reference you
            find is the meaning you are looking for. Match the words in column A to two possible
            meanings in column B.
          </span>
        </h2>

        <ol className="cv-list">
          {UNIT_21_EX_1_6_ITEMS.map((item) => {
            const value = m16[item.id] ?? { a: "", b: "" };
            const correct = item.answers;
            const correctSet = new Set(correct.map((x) => norm(x)));

            const setA = (next: string) => {
              setM16Checked(false);
              setM16((current) => {
                const cur = current[item.id] ?? { a: "", b: "" };
                return { ...current, [item.id]: { ...cur, a: next } };
              });
            };
            const setB = (next: string) => {
              setM16Checked(false);
              setM16((current) => {
                const cur = current[item.id] ?? { a: "", b: "" };
                return { ...current, [item.id]: { ...cur, b: next } };
              });
            };

            const shownA = m16Show ? correct[0]! : value.a;
            const shownB = m16Show ? correct[1]! : value.b;
            const normA = norm(shownA);
            const normB = norm(shownB);
            const distinct = Boolean(normA && normB && normA !== normB);
            const aCorrect = correctSet.has(normA);
            const bCorrect = correctSet.has(normB);
            const okOverall = distinct && aCorrect && bCorrect;

            return (
              <li key={item.id}>
                <span className="cv-body">
                  <strong>{item.prompt}</strong>:{" "}
                  <ChoiceGap
                    aria-label={`1.6 ${item.id} meaning 1`}
                    value={shownA}
                    choices={UNIT_21_EX_1_6_MEANING_POOL as unknown as string[]}
                    result={
                      m16Checked && shownA && shownB ? (okOverall ? "correct" : "wrong") : undefined
                    }
                    onChange={setA}
                  />{" "}
                  <ChoiceGap
                    aria-label={`1.6 ${item.id} meaning 2`}
                    value={shownB}
                    choices={UNIT_21_EX_1_6_MEANING_POOL as unknown as string[]}
                    result={
                      m16Checked && shownA && shownB ? (okOverall ? "correct" : "wrong") : undefined
                    }
                    onChange={setB}
                  />
                </span>
                {m16Show ? (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {correct.join(" + ")}
                  </p>
                ) : null}
                {m16Checked && !m16Show && shownA && shownB && !okOverall ? (
                  <p className="cv-feedback" data-tone="bad">
                    Try again.
                  </p>
                ) : null}
              </li>
            );
          })}
        </ol>

        <ExerciseActions
          letter="1.6"
          checked={m16Checked}
          show={m16Show}
          onToggleCheck={() => setM16Checked((value) => !value)}
          onToggleShow={() => setM16Show((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.7</span>
          <TrackAudio track="21" />
          <span className="cv-instruction">
            Listen to the recording and then match the vowel sounds that are underlined with the
            correct phonetic symbol.
          </span>
        </h2>

        <ul className="cv-list">
          {UNIT_21_EX_1_7_ITEMS.map((item) => {
            const typed = m17[item.id] ?? "";
            const shown = m17Show ? item.answer : typed;
            const ok = norm(shown) === norm(item.answer);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  <strong>{item.prompt}</strong>{" "}
                  <ChoiceGap
                    aria-label={`1.7 ${item.id}`}
                    value={shown}
                    choices={UNIT_21_PHONETIC_SYMBOLS as unknown as string[]}
                    result={m17Checked && shown ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(next) => {
                      setM17Checked(false);
                      setM17((current) => ({ ...current, [item.id]: next }));
                    }}
                  />
                </span>
              </li>
            );
          })}
        </ul>

        <ExerciseActions
          letter="1.7"
          checked={m17Checked}
          show={m17Show}
          onToggleCheck={() => setM17Checked((value) => !value)}
          onToggleShow={() => setM17Show((value) => !value)}
        />
      </div>
    </section>
  );
}
