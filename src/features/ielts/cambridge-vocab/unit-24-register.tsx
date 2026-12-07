"use client";

import { Fragment, useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U24 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import {
  UNIT_24_EX_4_1_MODEL,
  UNIT_24_EX_4_1_SCRAMBLED,
  UNIT_24_EX_4_2,
  UNIT_24_EX_4_2_REGISTER,
  UNIT_24_EX_4_2_TEXT,
  UNIT_24_TEST_TIP_FINISH,
} from "./unit-24-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matchesLoose(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Words without punctuation or case, so only spelling is compared. */
function spellingTokens(text: string) {
  return text
    .split(/\s+/)
    .map((raw) => ({
      raw,
      key: raw
        .toLowerCase()
        .replace(/[’']/g, "'")
        .replace(/[^a-z']/g, ""),
    }))
    .filter((token) => token.key);
}

const MODEL_TOKENS = spellingTokens(UNIT_24_EX_4_1_MODEL);

const ex42ById = Object.fromEntries(UNIT_24_EX_4_2.map((item) => [item.id, item]));

/** Unit 24 · Finishing off and register (book pages 124–125). */
export function Unit24Register() {
  const [para, setPara] = useCvPersistedState("unit-24-register:4.1", UNIT_24_EX_4_1_SCRAMBLED);
  const [paraChecked, setParaChecked] = useState(false);
  const [paraShow, setParaShow] = useState(false);

  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-24-register:4.2", {});
  const [register, setRegister] = useCvPersistedState<string[]>(
    "unit-24-register:4.2-register",
    [],
  );
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);

  const userTokens = spellingTokens(para);
  const sameLength = userTokens.length === MODEL_TOKENS.length;
  const misspelt = sameLength
    ? userTokens.filter((token, index) => token.key !== MODEL_TOKENS[index]!.key)
    : [];

  const registerSet = new Set<string>(UNIT_24_EX_4_2_REGISTER);
  const registerOk =
    register.length === registerSet.size && register.every((id) => registerSet.has(id));

  return (
    <section id={CV_U24.register} className="chapter">
      <p className="lead">
        <span className="cv-wash">Finishing off and register</span>
      </p>

      <div className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">{UNIT_24_TEST_TIP_FINISH}</p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.1</span>
          <span className="cv-instruction">
            It is easy to make careless spelling mistakes if you are writing quickly. Read the
            following paragraph and correct the spelling mistakes.
          </span>
        </h2>
        <p className="cv-body cv-essay-p">{UNIT_24_EX_4_1_SCRAMBLED}</p>
        <textarea
          className="cv-notes"
          rows={6}
          aria-label="4.1 corrected paragraph"
          value={paraShow ? UNIT_24_EX_4_1_MODEL : para}
          readOnly={paraShow}
          onChange={(event) => {
            setParaChecked(false);
            setPara(event.target.value);
          }}
        />
        {paraChecked && !paraShow && (
          <p className="cv-feedback" data-tone={sameLength && misspelt.length === 0 ? "ok" : "bad"}>
            {!sameLength
              ? `Your paragraph has ${userTokens.length} words; the original has ${MODEL_TOKENS.length}. Correct the spelling without adding or removing words.`
              : misspelt.length === 0
                ? "All spelling mistakes corrected."
                : `Still misspelt (${misspelt.length}): ${misspelt.map((token) => token.raw).join(", ")}`}
          </p>
        )}
        <ExerciseActions
          letter="4.1"
          checked={paraChecked}
          show={paraShow}
          onToggleCheck={() => setParaChecked((value) => !value)}
          onToggleShow={() => setParaShow((value) => !value)}
        />
      </div>

      <div className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">
          <em>Slang</em> = very informal, <em>taboo</em> = this word will offend people. The IELTS
          test is a formal situation, so you should never use informal words, e.g.{" "}
          <em>
            <s className="cv-strike">kids, guys</s>
          </em>
          . You should also avoid using abbreviations: <strong>number</strong> NOT{" "}
          <s className="cv-strike">no.</s>, <strong>for example</strong> NOT{" "}
          <s className="cv-strike">e.g.</s>, <strong>you</strong> and <strong>your</strong> NOT{" "}
          <s className="cv-strike">u/ur</s>.
        </p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.2</span>
          <span className="cv-instruction">
            Correct the mistakes with register and spelling that have been underlined in the
            conclusion. Which words do you have to change because of register?
          </span>
        </h2>
        <div className="cv-essay">
          <p className="cv-body cv-essay-p">
            {UNIT_24_EX_4_2_TEXT.split(/(\{\{\d+\}\})/g).map((chunk, index) => {
              const mark = /^\{\{(\d+)\}\}$/.exec(chunk);
              if (!mark) return <Fragment key={`t-${index}`}>{chunk}</Fragment>;
              const item = ex42ById[mark[1]!];
              if (!item) return null;
              return (
                <span key={`m-${item.id}`} className="cv-essay-mark">
                  <sup>{item.id}</sup>
                  <u>{item.underlined}</u>
                </span>
              );
            })}
          </p>
        </div>
        <ol className="cv-essay-answers">
          {UNIT_24_EX_4_2.map((item) => {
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
                    aria-label={`Correction ${item.id} for “${item.underlined}”`}
                    value={fixShow ? item.answers[0] : value}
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
        <div className="cv-u9-sort-pool" role="group" aria-label="Register words">
          {UNIT_24_EX_4_2.map((item) => {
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
                onClick={() => {
                  setFixChecked(false);
                  setRegister((current) =>
                    current.includes(item.id)
                      ? current.filter((id) => id !== item.id)
                      : [...current, item.id],
                  );
                }}
              >
                {item.underlined}
              </button>
            );
          })}
        </div>
        {fixChecked && !fixShow && (
          <p className="cv-feedback" data-tone={registerOk ? "ok" : "bad"}>
            {registerOk
              ? "Correct — those four are too informal."
              : "Not quite — find the four words that are too informal for an essay."}
          </p>
        )}
        {fixShow && (
          <p className="cv-feedback" data-tone="ok">
            The following words are too informal: <em>guys, a bit, stuff, wanna</em>.
          </p>
        )}
        <ExerciseActions
          letter="4.2"
          checked={fixChecked}
          show={fixShow}
          onToggleCheck={() => setFixChecked((value) => !value)}
          onToggleShow={() => setFixShow((value) => !value)}
        />
      </div>
    </section>
  );
}
