"use client";

import { Fragment, useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U25 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { BankClozeExercise, GapExercise } from "./practice-widgets";
import { ChoiceGap, MatchExercise } from "./unit-1-widgets";
import {
  UNIT_25_EX_2_1_STATEMENT,
  UNIT_25_EX_2_2,
  UNIT_25_EX_2_2_BANK,
  UNIT_25_EX_2_2_TEXT,
  UNIT_25_EX_3_1_COLUMNS,
  UNIT_25_EX_3_1_EXAMPLES,
  UNIT_25_EX_3_1_POOL,
  UNIT_25_EX_3_2,
  UNIT_25_EX_3_3,
  UNIT_25_EX_3_3_BANK,
  UNIT_25_EX_3_3_TEXT,
  UNIT_25_EX_4_1,
  UNIT_25_EX_4_1_CHOICES,
  UNIT_25_EX_4_1_MEANINGS,
  UNIT_25_EX_4_2,
  UNIT_25_EX_5,
  UNIT_25_EX_5_REGISTER_NOTE,
  UNIT_25_EX_5_TEXT,
  UNIT_25_TEST_TIP_REGISTER_INTRO,
  UNIT_25_TEST_TIP_TASK_2,
} from "./unit-25-content";
import { Unit25ColumnSort } from "./unit-25-letters";

const WORD_TARGET = 250;
const REGISTER_IDS = UNIT_25_EX_5.filter((item) => item.register).map((item) => item.id);

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matchesLoose(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

function setsEqual(a: readonly string[], b: readonly string[]) {
  if (a.length !== b.length) return false;
  const left = [...a].sort();
  const right = [...b].sort();
  return left.every((value, index) => value === right[index]);
}

/** Unit 25 · Writing Task 2 essays, linking, opinion words and register (book pages 127–129). */
export function Unit25Essays() {
  const [view, setView] = useCvPersistedState("unit-25-essays:2.1-view", "");
  const [essay, setEssay] = useCvPersistedState("unit-25-essays:2.1-essay", "");
  const essayWords = countWords(essay);
  const essayMet = essayWords >= WORD_TARGET;

  const [link, setLink] = useCvPersistedState<Record<string, string>>("unit-25-essays:3.2", {});
  const [linkChecked, setLinkChecked] = useState(false);
  const [linkShow, setLinkShow] = useState(false);

  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-25-essays:5", {});
  const [register, setRegister] = useCvPersistedState<string[]>("unit-25-essays:5-register", []);
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);

  const registerOk = setsEqual(register, REGISTER_IDS);

  const toggleRegister = (id: string) => {
    setFixChecked(false);
    setRegister((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  };

  const ex5ById = Object.fromEntries(UNIT_25_EX_5.map((item) => [item.id, item]));
  const registerSet = new Set<string>(REGISTER_IDS);

  return (
    <section id={CV_U25.essays} className="chapter">
      <p className="lead">
        <span className="cv-wash">Writing Task 2</span>
      </p>

      {/* Tip beside rubric; view + essay box sit full-width underneath. */}
      <div className="cv-exercise">
        <div className="cv-spread cv-spread-note">
          <div className="cv-spread-main">
            <h2>
              <span className="cv-exercise-letter">2.1</span>
              <span className="cv-instruction">
                Look at the following essay question and decide whether you agree or disagree with
                the statement in bold.
              </span>
            </h2>
            <p className="cv-exam-rubric">You should spend about 40 minutes on this task.</p>
            <p className="cv-body">Write about the following topic.</p>
            <p className="cv-body">
              <strong>{UNIT_25_EX_2_1_STATEMENT}</strong>
            </p>
            <p className="cv-body">
              <strong>Do you agree with this statement?</strong>
            </p>
            <p className="cv-body">
              Give reasons for your answer and include any relevant examples.
            </p>
            <p className="cv-exam-rubric">Write at least 250 words.</p>
          </div>
          <aside className="cv-spread-margin" aria-label="Test tip">
            <div className="cv-note" data-kind="tip">
              <p className="cv-note-title">Test tip</p>
              <p className="cv-body">{UNIT_25_TEST_TIP_TASK_2}</p>
            </div>
          </aside>
        </div>
        <p className="cv-body">
          My view:{" "}
          <ChoiceGap
            aria-label="2.1 agree or disagree"
            value={view}
            choices={["I agree", "I disagree"]}
            onChange={setView}
          />
        </p>
        <div className="cv-writing-frame">
          <textarea
            className="cv-notes cv-writing"
            rows={16}
            aria-label="2.1 writing task essay"
            aria-describedby="cv-u25-21-writing-count"
            placeholder="Write your essay…"
            value={essay}
            onChange={(event) => setEssay(event.target.value)}
          />
          <p
            id="cv-u25-21-writing-count"
            className="cv-writing-count"
            data-met={essayMet ? "true" : undefined}
            aria-live="polite"
          >
            {`${essayWords}/${WORD_TARGET} words`}
          </p>
        </div>
      </div>

      <BankClozeExercise
        letter="2.2"
        instruction="Replace the underlined words in the introductory sentences below with a suitable word or phrase from the box."
        bank={UNIT_25_EX_2_2_BANK}
        items={UNIT_25_EX_2_2}
        template={UNIT_25_EX_2_2_TEXT}
        persistKey="unit-25-essays:2.2"
      />

      <p className="lead">
        <span className="cv-wash">Linking words</span>
      </p>

      <Unit25ColumnSort
        letter="3.1"
        instruction="These words and phrases can be used to link ideas together. Put the words and phrases into the correct column according to their function. Use your notebook."
        pool={UNIT_25_EX_3_1_POOL}
        columns={UNIT_25_EX_3_1_COLUMNS}
        examples={UNIT_25_EX_3_1_EXAMPLES}
        persistKey="unit-25-essays:3.1"
        ariaLabel="Linking words pool"
      />

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">3.2</span>
              <span className="cv-instruction">
                Underline the correct linking word in the following sentences.
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_25_EX_3_2.map((item) => {
                const isExample = "example" in item && item.example;
                const value = link[item.id] ?? "";
                const ok = value === item.answer;
                const joinAfter = item.after.startsWith(",") ? "" : " ";
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {item.before}{" "}
                      {isExample ? (
                        <span className="cv-exam-example">{item.answer}</span>
                      ) : (
                        <ChoiceGap
                          aria-label={`3.2 question ${item.id}`}
                          value={linkShow ? item.answer : value}
                          choices={item.choices}
                          result={
                            linkShow
                              ? "correct"
                              : linkChecked
                                ? ok
                                  ? "correct"
                                  : "wrong"
                                : undefined
                          }
                          onChange={(next) => {
                            setLinkChecked(false);
                            setLink((current) => ({ ...current, [item.id]: next }));
                          }}
                        />
                      )}
                      {joinAfter}
                      {item.after}
                    </span>
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="3.2"
              checked={linkChecked}
              show={linkShow}
              onToggleCheck={() => setLinkChecked((value) => !value)}
              onToggleShow={() => setLinkShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              The following linking words and phrases must be followed by a noun and not a clause:{" "}
              <em>because of, as a result of, in spite of, despite</em>:{" "}
              <em>
                I enjoyed my holiday <strong>in spite of</strong> the bad weather.
              </em>{" "}
              NOT{" "}
              <em>
                <s className="cv-strike">in spite of the weather was bad</s>
              </em>
              .
            </p>
          </div>
        </aside>
      </div>

      <BankClozeExercise
        letter="3.3"
        instruction="Improve the essay by inserting the correct linking words and phrases. There may be more than one possible answer."
        bank={UNIT_25_EX_3_3_BANK}
        items={UNIT_25_EX_3_3}
        template={UNIT_25_EX_3_3_TEXT}
        persistKey="unit-25-essays:3.3"
        reuseBank
      />

      <p className="lead">
        <span className="cv-wash">Opinion words</span>
      </p>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <MatchExercise
            letter="4.1"
            instruction="Match the adverbs in column A with the correct meaning in column B."
            items={UNIT_25_EX_4_1}
            choices={UNIT_25_EX_4_1_CHOICES}
            persistKey="unit-25-essays:4.1"
            lead={
              <table className="cv-table" aria-label="Meanings A to G">
                <tbody>
                  {UNIT_25_EX_4_1_MEANINGS.map((meaning) => (
                    <tr key={meaning.letter}>
                      <th scope="row">{meaning.letter}</th>
                      <td>{meaning.text}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            }
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">We often use adverbs to show our opinion of an idea.</p>
          </div>
        </aside>
      </div>

      <GapExercise
        letter="4.2"
        instruction="Complete the sentences with adverbs from 4.1."
        items={UNIT_25_EX_4_2}
        persistKey="unit-25-essays:4.2"
      />

      <p className="lead">
        <span className="cv-wash">Finishing off and register</span>
      </p>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">5</span>
              <span className="cv-instruction">
                Correct the mistakes with register and spelling that have been underlined in the
                conclusion. Which words do you have to change because of register?
              </span>
            </h2>

            <div className="cv-essay cv-u25-5-essay">
              <p className="cv-body cv-essay-p">
                {UNIT_25_EX_5_TEXT.split(/(\{\{\d+\}\})/g).map((chunk, index) => {
                  const mark = /^\{\{(\d+)\}\}$/.exec(chunk);
                  if (!mark) return <Fragment key={`t-${index}`}>{chunk}</Fragment>;
                  const item = ex5ById[mark[1]!];
                  if (!item) return null;
                  return (
                    <span key={`m-${item.id}`} className="cv-essay-mark">
                      <sup>{item.id}</sup>
                      <u>{item.wrong}</u>
                    </span>
                  );
                })}
              </p>
            </div>

            <ol className="cv-essay-answers cv-u25-5-answers">
              {UNIT_25_EX_5.map((item) => {
                const isExample = "example" in item && item.example;
                const value = fix[item.id] ?? "";
                const ok = matchesLoose(value, item.answers);
                return (
                  <li key={`ans-${item.id}`}>
                    <span className="cv-essay-ans-num">{item.id}</span>
                    {isExample ? (
                      <span className="cv-exam-example">{item.answers[0]}</span>
                    ) : (
                      <input
                        className="cv-gap"
                        aria-label={`Correction ${item.id} for “${item.wrong}”`}
                        placeholder={item.wrong}
                        value={fixShow ? item.answers[0]! : value}
                        data-result={
                          fixShow ? "correct" : fixChecked ? (ok ? "correct" : "wrong") : undefined
                        }
                        readOnly={fixShow}
                        onChange={(event) => {
                          setFixChecked(false);
                          setFix((current) => ({ ...current, [item.id]: event.target.value }));
                        }}
                      />
                    )}
                    {fixShow && !isExample && item.answers.length > 1 ? (
                      <p className="cv-feedback" data-tone="ok">
                        also: {item.answers.slice(1).join(", ")}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ol>

            <p className="cv-u9-sort-hint">
              Which words did you change because of register? Tap each one.
            </p>
            <div
              className="cv-u9-sort-pool cv-u25-5-register"
              role="group"
              aria-label="Register words"
            >
              {UNIT_25_EX_5.filter((item) => !("example" in item && item.example)).map((item) => {
                const selected = register.includes(item.id);
                const isRegister = registerSet.has(item.id);
                const on = fixShow ? isRegister : selected;
                return (
                  <button
                    key={`reg-${item.id}`}
                    type="button"
                    className="cv-u9-sort-chip"
                    aria-pressed={on}
                    data-picked={on ? "true" : undefined}
                    data-result={
                      fixShow
                        ? isRegister
                          ? "correct"
                          : undefined
                        : fixChecked && selected
                          ? isRegister
                            ? "correct"
                            : "wrong"
                          : undefined
                    }
                    disabled={fixShow}
                    onClick={() => toggleRegister(item.id)}
                  >
                    {item.wrong}
                  </button>
                );
              })}
            </div>

            {fixChecked && !fixShow ? (
              <p className="cv-feedback" data-tone={registerOk ? "ok" : "bad"}>
                {registerOk
                  ? "Correct — those four are too informal."
                  : "Not quite — find the four words that are too informal for an essay."}
              </p>
            ) : null}
            {fixShow ? (
              <p className="cv-feedback" data-tone="ok">
                {UNIT_25_EX_5_REGISTER_NOTE}
              </p>
            ) : null}

            <ExerciseActions
              letter="5"
              checked={fixChecked}
              show={fixShow}
              onToggleCheck={() => setFixChecked((value) => !value)}
              onToggleShow={() => setFixShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              {UNIT_25_TEST_TIP_REGISTER_INTRO}{" "}
              <em>
                <s className="cv-strike">kids, guys</s>
              </em>
              . You should also avoid using abbreviations and write out the words in full:{" "}
              <strong>number</strong> NOT{" "}
              <em>
                <s className="cv-strike">no.</s>
              </em>
              , <strong>for example</strong> NOT{" "}
              <em>
                <s className="cv-strike">e.g.</s>
              </em>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
