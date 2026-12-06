"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U6 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { FunkyBurgerFigure } from "./exercise-figure";
import { ChoiceGap } from "./unit-1-widgets";
import { TrackAudio } from "./track-audio";
import {
  UNIT_6_EX_1_2,
  UNIT_6_EX_1_2_KEY,
  UNIT_6_EX_1_3,
  UNIT_6_EX_2_1,
  UNIT_6_EX_2_1_BANK,
  UNIT_6_EX_2_2,
  UNIT_6_EX_2_3,
  UNIT_6_EX_2_3_EXAMPLE,
  UNIT_6_SKILLS,
  type Unit6OddRow,
} from "./unit-6-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

const SKILL_LETTERS = UNIT_6_SKILLS.map((skill) => skill.id);

function DottedGap({
  value,
  result,
  ariaLabel,
  wide,
  onChange,
}: {
  value: string;
  result?: "correct" | "wrong";
  ariaLabel: string;
  wide?: boolean;
  onChange: (next: string) => void;
}) {
  return (
    <input
      className={`cv-exam-gap ${wide ? "cv-exam-gap-lg" : "cv-exam-gap-md"}`}
      value={value}
      data-result={result}
      autoComplete="off"
      spellCheck={false}
      aria-label={ariaLabel}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

function OddRow({
  row,
  index,
  value,
  checked,
  show,
  onPick,
}: {
  row: Unit6OddRow;
  index: number;
  value?: string;
  checked: boolean;
  show: boolean;
  onPick?: (word: string) => void;
}) {
  const example = row.example;
  return (
    <tr>
      <th scope="row">
        {example ? null : <span className="cv-odd-num">{index}</span>}
        <em>{row.prompt}</em>
      </th>
      <td>
        <span className="cv-odd-opts">
          {row.options.map((word, wordIndex) => {
            const picked = example ? word === example : value === word;
            const ok = matches(word, row.answers);
            let result: "correct" | "wrong" | undefined;
            if (!example && checked && picked) result = ok ? "correct" : "wrong";
            else if (!example && show && ok) result = "correct";
            else if (example && word === example) result = "correct";
            return (
              <span key={word}>
                {wordIndex > 0 ? <span className="cv-odd-sep">, </span> : null}
                <button
                  type="button"
                  className="cv-slash-opt"
                  data-picked={picked ? "true" : undefined}
                  data-result={result}
                  disabled={Boolean(example)}
                  aria-pressed={picked}
                  onClick={() => onPick?.(word)}
                >
                  {word}
                </button>
              </span>
            );
          })}
        </span>
      </td>
    </tr>
  );
}

/** Unit 6 · Language (book pp. 32–33). */
export function Unit6Language() {
  const [hard, setHard] = useCvPersistedState<Record<string, boolean>>("unit-6-language:hard", {});
  const [diff, setDiff] = useCvPersistedState<Record<string, string>>("unit-6-language:diff", {});
  const [diffChecked, setDiffChecked] = useState(false);
  const [diffShow, setDiffShow] = useState(false);
  const [defs, setDefs] = useCvPersistedState<Record<string, string>>("unit-6-language:defs", {});
  const [defChecked, setDefChecked] = useState(false);
  const [defShow, setDefShow] = useState(false);
  const [idioms, setIdioms] = useCvPersistedState<Record<string, string>>("unit-6-language:idioms", {});
  const [idiomChecked, setIdiomChecked] = useState(false);
  const [idiomShow, setIdiomShow] = useState(false);
  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-6-language:fix", {});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);
  const [odd, setOdd] = useCvPersistedState<Record<string, string>>("unit-6-language:odd", {});
  const [oddChecked, setOddChecked] = useState(false);
  const [oddShow, setOddShow] = useState(false);

  const setDiffLetter = (id: string, value: string) => {
    setDiffChecked(false);
    setDiff((current) => ({ ...current, [id]: value }));
  };

  const setDef = (id: string, value: string) => {
    setDefChecked(false);
    setDefs((current) => ({ ...current, [id]: value }));
  };

  const setIdiom = (id: string, value: string) => {
    setIdiomChecked(false);
    setIdioms((current) => ({ ...current, [id]: value }));
  };

  const idiomGap = (n: number, wide = false) => {
    const id = String(n);
    const item = UNIT_6_EX_2_1[n - 1];
    const value = idioms[id] ?? "";
    const ok = item ? matches(value, item.answers) : false;
    return (
      <DottedGap
        wide={wide}
        value={value}
        result={idiomChecked ? (ok ? "correct" : "wrong") : undefined}
        ariaLabel={`Idiom ${n}`}
        onChange={(next) => setIdiom(id, next)}
      />
    );
  };

  return (
    <section id={CV_U6.language} className="chapter">
      <p className="lead">
        <span className="cv-wash">Language</span>
      </p>

      {/* Book: 1.1–1.3 left; Funky Burger cartoon right. */}
      <div className="cv-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">
                Which of the following aspects of English do you find the most difficult?
              </span>
            </h2>
            <ul className="cv-list cv-skill-list">
              {UNIT_6_SKILLS.map((skill) => (
                <li key={skill.id}>
                  <label className="cv-body cv-skill-label">
                    <strong>{skill.id}</strong>
                    <input
                      type="checkbox"
                      checked={hard[skill.id] ?? false}
                      onChange={(event) =>
                        setHard((current) => ({
                          ...current,
                          [skill.id]: event.target.checked,
                        }))
                      }
                    />
                    <span>{skill.label}</span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="cv-muted-hint">Self-check — answers vary.</p>
          </div>

          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.2</span>
              <TrackAudio track="6a" />
              <span className="cv-instruction">
                Listen to somebody talking about learning a language and say which THREE things in
                1.1 she had difficulty with.
              </span>
            </h2>
            <p className="cv-body cv-u6-triple">
              {UNIT_6_EX_1_2.map((item) => {
                const value = diff[item.id] ?? "";
                const ok = matches(value, item.answers);
                return (
                  <ChoiceGap
                    key={item.id}
                    aria-label={`Difficulty ${item.id}`}
                    value={value}
                    choices={SKILL_LETTERS}
                    result={diffChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(next) => setDiffLetter(item.id, next)}
                  />
                );
              })}
            </p>
            {diffShow && (
              <p className="cv-feedback" data-tone="ok">
                {UNIT_6_EX_1_2_KEY}
              </p>
            )}
            <ExerciseActions
              letter="1.2"
              checked={diffChecked}
              show={diffShow}
              onToggleCheck={() => setDiffChecked((value) => !value)}
              onToggleShow={() => setDiffShow((value) => !value)}
            />
          </div>

          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.3</span>
              <TrackAudio track="6a" />
              <span className="cv-instruction">
                Listen again and find words that match these definitions.
              </span>
            </h2>
            <ol className="cv-list cv-def-list">
              {UNIT_6_EX_1_3.map((item, index) => {
                const id = String(index + 1);
                const value = defs[id] ?? "";
                const ok = matches(value, item.answers);
                return (
                  <li key={id}>
                    <span className="cv-body">
                      {item.prompt}{" "}
                      <DottedGap
                        value={value}
                        result={defChecked ? (ok ? "correct" : "wrong") : undefined}
                        ariaLabel={`Definition ${id}`}
                        onChange={(next) => setDef(id, next)}
                      />
                    </span>
                    {defShow && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers[0]}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="1.3"
              checked={defChecked}
              show={defShow}
              onToggleCheck={() => setDefChecked((value) => !value)}
              onToggleShow={() => setDefShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Funky Burger illustration">
          <FunkyBurgerFigure />
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">
            <span className="cv-idiom-tag">Idioms</span> Use a dictionary to check the meaning of
            the phrases in the box. Then complete sentences 1–8 with the correct phrase.
          </span>
        </h2>

        <div className="cv-word-box cv-word-box-spread" role="list" aria-label="Say idioms">
          {UNIT_6_EX_2_1_BANK.map((phrase) => (
            <span key={phrase} className="cv-word-box-item" role="listitem">
              {phrase}
            </span>
          ))}
        </div>

        <ol className="cv-list cv-u6-idioms">
          <li>
            <div className="cv-script">
              <p className="cv-script-line">
                <span className="cv-script-speaker">Bill</span>
                <span className="cv-body">Hello, Sam, what a surprise meeting you here!</span>
              </p>
              <p className="cv-script-line">
                <span className="cv-script-speaker">Sam</span>
                <span className="cv-body">{idiomGap(1, true)}!</span>
              </p>
            </div>
          </li>
          <li>
            <span className="cv-body">
              Nuclear power has its problems. However, {idiomGap(2, true)}, many people believe it
              is the energy source of the future.
            </span>
          </li>
          <li>
            <span className="cv-body">
              {idiomGap(3, true)} switching to solar energy, although it is still too expensive for
              many people.
            </span>
          </li>
          <li>
            <span className="cv-body">
              Life without a constant supply of water can be difficult, {idiomGap(4)}.
            </span>
          </li>
          <li>
            <span className="cv-body">
              {idiomGap(5, true)}, there is little we can do to save the environment without the
              full support of industry and the government.
            </span>
          </li>
          <li>
            <span className="cv-body">
              The tanker spilled 5,000 megalitres of oil into the ocean. {idiomGap(6, true)}, this
              had a devastating effect on marine life in the area.
            </span>
          </li>
          <li>
            <span className="cv-body">
              There is a clear link between humans and environmental problems. {idiomGap(7, true)},
              wherever humans live, they damage the environment in some way.
            </span>
          </li>
          <li>
            <span className="cv-body">
              I think it&apos;s important for everyone to {idiomGap(8)} in how the government is
              elected.
            </span>
          </li>
        </ol>

        {idiomShow && (
          <ol className="cv-exam-key">
            {UNIT_6_EX_2_1.map((item, index) => (
              <li key={item.answers[0]}>
                {index + 1} {item.answers[0]}
              </li>
            ))}
          </ol>
        )}

        <ExerciseActions
          letter="2.1"
          checked={idiomChecked}
          show={idiomShow}
          onToggleCheck={() => setIdiomChecked((value) => !value)}
          onToggleShow={() => setIdiomShow((value) => !value)}
        />
      </div>

      <aside className="cv-note" data-kind="error">
        <p className="cv-note-title">Error warning</p>
        <p className="cv-body">
          Note the following common errors with <em>say, speak, talk, tell</em>.
        </p>
        <p className="cv-body">
          <em>I speak German.</em> NOT <span className="cv-strike">I talk German</span>.{" "}
          <em>
            She&apos;s always <strong>talking about</strong> her dog.
          </em>{" "}
          NOT <span className="cv-strike">tell about</span>.{" "}
          <em>
            Can I <strong>tell you</strong> something?
          </em>{" "}
          NOT <span className="cv-strike">tell something</span>.
        </p>
        <p className="cv-body">
          <strong>NB</strong> Tell can be used to refer to a chart / graph:{" "}
          <em>
            The chart <strong>tells</strong> us how many students were enrolled.
          </em>{" "}
          However, it is better to use language that is more impersonal:{" "}
          <em>
            The chart <strong>shows</strong> how many students were enrolled.
          </em>{" "}
          <strong>NB</strong> You should not use <em>say</em> to talk about charts:{" "}
          <span className="cv-strike">From the chart I can say how many students.</span>
        </p>
      </aside>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <span className="cv-instruction">Correct the mistakes in these sentences.</span>
        </h2>
        <ol className="cv-list">
          {UNIT_6_EX_2_2.map((item, index) => {
            const id = String(index + 1);
            const example = "example" in item ? item.example : undefined;
            const stem = (
              <>
                {item.before}
                <span className="cv-keep">{item.mistake}</span>
                {item.after}{" "}
              </>
            );
            if (example) {
              return (
                <li key={id}>
                  <span className="cv-body">
                    {stem}
                    <span className="cv-cloze-example">{example}</span>
                  </span>
                </li>
              );
            }
            const value = fix[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {stem}
                  <DottedGap
                    value={value}
                    result={fixChecked ? (ok ? "correct" : "wrong") : undefined}
                    ariaLabel={`Correction ${id}`}
                    onChange={(next) => {
                      setFixChecked(false);
                      setFix((current) => ({ ...current, [id]: next }));
                    }}
                  />
                </span>
                {fixShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers.join(" / ")}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.2"
          checked={fixChecked}
          show={fixShow}
          onToggleCheck={() => setFixChecked((value) => !value)}
          onToggleShow={() => setFixShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.3</span>
          <span className="cv-instruction">
            The words in column B should be similar in meaning to those in column A. Cross out the
            odd word in each group.
          </span>
        </h2>
        <table className="cv-table cv-word-table cv-odd-table">
          <thead>
            <tr>
              <th scope="col">A</th>
              <th scope="col">B</th>
            </tr>
          </thead>
          <tbody>
            <OddRow row={UNIT_6_EX_2_3_EXAMPLE} index={0} checked={false} show={false} />
            {UNIT_6_EX_2_3.map((row, index) => {
              const id = String(index + 1);
              return (
                <OddRow
                  key={row.prompt}
                  row={row}
                  index={index + 1}
                  value={odd[id]}
                  checked={oddChecked}
                  show={oddShow}
                  onPick={(word) => {
                    setOddChecked(false);
                    setOdd((current) => ({ ...current, [id]: word }));
                  }}
                />
              );
            })}
          </tbody>
        </table>
        {oddShow && (
          <ol className="cv-exam-key">
            {UNIT_6_EX_2_3.map((row, index) => (
              <li key={row.prompt}>
                {index + 1} {row.answers[0]}
              </li>
            ))}
          </ol>
        )}
        <ExerciseActions
          letter="2.3"
          checked={oddChecked}
          show={oddShow}
          onToggleCheck={() => setOddChecked((value) => !value)}
          onToggleShow={() => setOddShow((value) => !value)}
        />
      </div>
    </section>
  );
}
