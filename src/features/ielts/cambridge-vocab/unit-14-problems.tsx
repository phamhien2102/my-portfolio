"use client";

import { Fragment, useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U14 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { TrafficFigure } from "./exercise-figure";
import { GapExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_14_EX_1_1,
  UNIT_14_EX_1_1_NOTE,
  UNIT_14_EX_1_2_ANSWERS,
  UNIT_14_EX_1_2_TOPICS,
  UNIT_14_EX_1_3_ANSWERS,
  UNIT_14_EX_1_4,
  UNIT_14_EX_1_5,
  UNIT_14_EX_1_5_DEFS,
  UNIT_14_EX_1_5_FOLLOW,
  UNIT_14_EX_1_5_LETTERS,
  UNIT_14_EX_1_6,
  UNIT_14_EX_1_7,
  UNIT_14_EX_1_8,
  UNIT_14_EX_1_8_A,
  UNIT_14_EX_1_8_B,
} from "./unit-14-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

function OddRow({
  row,
  index,
  value,
  checked,
  show,
  onPick,
}: {
  row: (typeof UNIT_14_EX_1_7)[number];
  index: number;
  value?: string;
  checked: boolean;
  show: boolean;
  onPick?: (word: string) => void;
}) {
  const example = "example" in row && row.example;
  return (
    <tr>
      <th scope="row">
        {example ? null : <span className="cv-odd-num">{index}</span>}
        <em>{row.prompt}</em>
      </th>
      <td>
        <span className="cv-odd-opts">
          {row.options.map((word, wordIndex) => {
            const picked = example ? word === row.answers[0] : value === word;
            const ok = matches(word, row.answers);
            let result: "correct" | "wrong" | undefined;
            if (!example && checked && picked) result = ok ? "correct" : "wrong";
            else if (!example && show && ok) result = "correct";
            else if (example && word === row.answers[0]) result = "correct";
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

/** Book marks the bad collocation; example is struck immediately, others only on Show. */
function renderWrongPrompt(prompt: string, wrong: string, strike: boolean): ReactNode[] {
  return prompt.split(/(\[\[[^\]]+\]\])/g).map((chunk, index) => {
    const match = /^\[\[([^\]]+)\]\]$/.exec(chunk);
    if (match) {
      const phrase = match[1] ?? wrong;
      return strike ? (
        <s key={`s-${index}`} className="cv-strike">
          {phrase}
        </s>
      ) : (
        <Fragment key={`t-${index}`}>{phrase}</Fragment>
      );
    }
    return <Fragment key={`t-${index}`}>{chunk}</Fragment>;
  });
}

/** Unit 14 · Problems and solutions (book pp. 72–73). */
export function Unit14Problems() {
  const [topics, setTopics] = useCvPersistedState<Record<string, boolean>>(
    "unit-14-problems:1.2",
    {},
  );
  const [topicsChecked, setTopicsChecked] = useState(false);
  const [topicsShow, setTopicsShow] = useState(false);

  const [verbs, setVerbs] = useCvPersistedState("unit-14-problems:1.3", "");
  const [verbsChecked, setVerbsChecked] = useState(false);
  const [verbsShow, setVerbsShow] = useState(false);

  const [match, setMatch] = useCvPersistedState<Record<string, string>>(
    "unit-14-problems:1.5-letters",
    {},
  );
  const [follow, setFollow] = useCvPersistedState<Record<string, string>>(
    "unit-14-problems:1.5-follow",
    {},
  );
  const [matchChecked, setMatchChecked] = useState(false);
  const [matchShow, setMatchShow] = useState(false);

  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-14-problems:1.6", {});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);

  const [odd, setOdd] = useCvPersistedState<Record<string, string>>("unit-14-problems:1.7", {});
  const [oddChecked, setOddChecked] = useState(false);
  const [oddShow, setOddShow] = useState(false);

  const keyTopics = new Set<string>(UNIT_14_EX_1_2_ANSWERS);
  const topicOk = UNIT_14_EX_1_2_ANSWERS.every((topic) => topics[topic]);
  const topicExtras = UNIT_14_EX_1_2_TOPICS.filter(
    (topic) => topics[topic] && !keyTopics.has(topic),
  );
  const topicScore =
    topicsChecked && topicOk && topicExtras.length === 0
      ? "correct"
      : topicsChecked
        ? "wrong"
        : undefined;

  const verbTokens = verbs
    .split(/[,;\n]+/)
    .map((token) => norm(token))
    .filter(Boolean);
  const verbHits = UNIT_14_EX_1_3_ANSWERS.filter((answer) =>
    verbTokens.some((token) => token === norm(answer) || token === norm(answer.replace(" ", ""))),
  );

  const pairOk = (a: string, b: string, answers: readonly string[]) => {
    const set = new Set([norm(a), norm(b)].filter(Boolean));
    return answers.every((answer) => set.has(norm(answer))) && set.size === answers.length;
  };

  return (
    <section id={CV_U14.problems} className="chapter">
      <p className="lead">
        <span className="cv-wash">Problems and solutions</span>
      </p>

      <div className="cv-spread cv-u14-11-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">
                Which of these nouns can be used with{" "}
                <em>too much / too many / too little / too few</em>? Discuss the problems that each
                can cause in a city.
              </span>
            </h2>
            <div className="cv-word-box" role="list" aria-label="Nouns">
              {UNIT_14_EX_1_1.map((word) => (
                <span key={word} className="cv-word-box-item" role="listitem">
                  {word}
                </span>
              ))}
            </div>
            <SpeakingPromptList
              letter="1.1"
              persistScope="unit-14-problems:1.1"
              prompts={[
                "Which nouns take too much / too little?",
                "Which nouns take too many / too few?",
                "What city problems can each cause?",
              ]}
            />
            <p className="cv-muted-hint">{UNIT_14_EX_1_1_NOTE}</p>
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Traffic illustration">
          <TrafficFigure />
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="14a" />
          <span className="cv-instruction">
            Listen to the conversation. Which two topics from 1.1 do the speakers discuss?
          </span>
        </h2>
        <div className="cv-u14-topic-grid" role="group" aria-label="Topics from 1.1">
          {UNIT_14_EX_1_2_TOPICS.map((topic) => {
            const picked = Boolean(topics[topic]);
            const isKey = keyTopics.has(topic);
            let result: "correct" | "wrong" | undefined;
            if (topicsShow && isKey) result = "correct";
            else if (topicsChecked && picked) result = isKey ? "correct" : "wrong";
            return (
              <button
                key={topic}
                type="button"
                className="cv-u9-sort-chip"
                data-picked={picked ? "true" : undefined}
                data-result={result}
                aria-pressed={picked}
                onClick={() => {
                  setTopicsChecked(false);
                  setTopics((current) => ({ ...current, [topic]: !current[topic] }));
                }}
              >
                {topic}
              </button>
            );
          })}
        </div>
        {topicsChecked && (
          <p className="cv-feedback" data-tone={topicScore === "correct" ? "ok" : "bad"}>
            {topicScore === "correct"
              ? "Correct — work and traffic."
              : "Pick the two main topics (work and traffic)."}
          </p>
        )}
        {topicsShow && (
          <p className="cv-feedback" data-tone="ok">
            Answer: work, traffic (time is mentioned only briefly).
          </p>
        )}
        <ExerciseActions
          letter="1.2"
          checked={topicsChecked}
          show={topicsShow}
          onToggleCheck={() => setTopicsChecked((value) => !value)}
          onToggleShow={() => setTopicsShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <TrackAudio track="14a" />
          <span className="cv-instruction">
            Listen again and write the verbs that are used with <em>problem</em> or <em>issue</em>.
          </span>
        </h2>
        <textarea
          className="cv-notes"
          rows={3}
          aria-label="Verbs with problem or issue"
          placeholder="face, deal with, …"
          value={verbs}
          data-result={verbsChecked ? (verbHits.length >= 7 ? "correct" : "wrong") : undefined}
          onChange={(event) => {
            setVerbsChecked(false);
            setVerbs(event.target.value);
          }}
        />
        {verbsChecked && (
          <p className="cv-feedback" data-tone={verbHits.length >= 7 ? "ok" : "bad"}>
            Found {verbHits.length} / {UNIT_14_EX_1_3_ANSWERS.length} key verbs.
          </p>
        )}
        {verbsShow && (
          <p className="cv-feedback" data-tone="ok">
            Answer: {UNIT_14_EX_1_3_ANSWERS.join(", ")}
          </p>
        )}
        <ExerciseActions
          letter="1.3"
          checked={verbsChecked}
          show={verbsShow}
          onToggleCheck={() => setVerbsChecked((value) => !value)}
          onToggleShow={() => setVerbsShow((value) => !value)}
        />
      </div>

      <GapExercise
        letter="1.4"
        instruction="Complete the sentences with a suitable form of the verbs in 1.3."
        items={UNIT_14_EX_1_4}
        persistKey="unit-14-problems:1.4"
      />

      <div className="cv-u14-15-16">
        <div className="cv-exercise">
          <h2>
            <span className="cv-exercise-letter">1.5</span>
            <span className="cv-instruction">
              Match the nouns in column <strong>B</strong> with the correct verbs in column{" "}
              <strong>A</strong>. Which two verbs can be used with the words <em>problem</em> and{" "}
              <em>compromise</em>?
            </span>
          </h2>
          <div className="cv-match-cols cv-u14-15-match">
            <div className="cv-match-col">
              <p className="cv-match-heading">A</p>
              <ol className="cv-list">
                {UNIT_14_EX_1_5.map((item, index) => {
                  const id = String(index + 1);
                  const isExample = "example" in item && item.example;
                  const value = isExample ? item.answers[0]! : (match[id] ?? "");
                  const ok = matches(value, item.answers);
                  const def = UNIT_14_EX_1_5_DEFS.find((entry) => entry.id === item.answers[0]);
                  return (
                    <li key={item.verb}>
                      <span className="cv-body cv-u14-15-row">
                        <span className="cv-u14-15-verb">{item.verb}</span>
                        {isExample ? (
                          <span className="cv-exam-example">{item.answers[0]}</span>
                        ) : (
                          <ChoiceGap
                            aria-label={`Match ${item.verb}`}
                            value={value}
                            choices={[...UNIT_14_EX_1_5_LETTERS]}
                            result={matchChecked ? (ok ? "correct" : "wrong") : undefined}
                            onChange={(next) => {
                              setMatchChecked(false);
                              setMatch((current) => ({ ...current, [id]: next }));
                            }}
                          />
                        )}
                      </span>
                      {matchShow && !isExample && (
                        <p className="cv-feedback" data-tone="ok">
                          Answer: {item.answers[0]}
                          {def ? ` — ${def.label}` : ""}
                          {item.answers.length > 1
                            ? ` (also: ${item.answers.slice(1).join(", ")})`
                            : ""}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="cv-match-col">
              <p className="cv-match-heading">B</p>
              <ol className="cv-list cv-defs" type="A">
                {UNIT_14_EX_1_5_DEFS.map((def) => (
                  <li key={def.id}>
                    <span className="cv-body">{def.label}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="cv-u14-15-follow">
            <p className="cv-body">
              <em>problem</em>:{" "}
              <input
                className="cv-gap"
                aria-label="Verbs with problem, first"
                value={follow.problem1 ?? ""}
                data-result={
                  matchChecked
                    ? pairOk(
                        follow.problem1 ?? "",
                        follow.problem2 ?? "",
                        UNIT_14_EX_1_5_FOLLOW.problem,
                      )
                      ? "correct"
                      : "wrong"
                    : undefined
                }
                onChange={(event) => {
                  setMatchChecked(false);
                  setFollow((current) => ({ ...current, problem1: event.target.value }));
                }}
              />{" "}
              /{" "}
              <input
                className="cv-gap"
                aria-label="Verbs with problem, second"
                value={follow.problem2 ?? ""}
                data-result={
                  matchChecked
                    ? pairOk(
                        follow.problem1 ?? "",
                        follow.problem2 ?? "",
                        UNIT_14_EX_1_5_FOLLOW.problem,
                      )
                      ? "correct"
                      : "wrong"
                    : undefined
                }
                onChange={(event) => {
                  setMatchChecked(false);
                  setFollow((current) => ({ ...current, problem2: event.target.value }));
                }}
              />
            </p>
            <p className="cv-body">
              <em>compromise</em>:{" "}
              <input
                className="cv-gap"
                aria-label="Verbs with compromise, first"
                value={follow.compromise1 ?? ""}
                data-result={
                  matchChecked
                    ? pairOk(
                        follow.compromise1 ?? "",
                        follow.compromise2 ?? "",
                        UNIT_14_EX_1_5_FOLLOW.compromise,
                      )
                      ? "correct"
                      : "wrong"
                    : undefined
                }
                onChange={(event) => {
                  setMatchChecked(false);
                  setFollow((current) => ({ ...current, compromise1: event.target.value }));
                }}
              />{" "}
              /{" "}
              <input
                className="cv-gap"
                aria-label="Verbs with compromise, second"
                value={follow.compromise2 ?? ""}
                data-result={
                  matchChecked
                    ? pairOk(
                        follow.compromise1 ?? "",
                        follow.compromise2 ?? "",
                        UNIT_14_EX_1_5_FOLLOW.compromise,
                      )
                      ? "correct"
                      : "wrong"
                    : undefined
                }
                onChange={(event) => {
                  setMatchChecked(false);
                  setFollow((current) => ({ ...current, compromise2: event.target.value }));
                }}
              />
            </p>
            {matchShow && (
              <ul className="cv-list">
                <li className="cv-feedback" data-tone="ok">
                  problem → {UNIT_14_EX_1_5_FOLLOW.problem.join(" / ")}
                </li>
                <li className="cv-feedback" data-tone="ok">
                  compromise → {UNIT_14_EX_1_5_FOLLOW.compromise.join(" / ")}
                </li>
              </ul>
            )}
          </div>
          <ExerciseActions
            letter="1.5"
            checked={matchChecked}
            show={matchShow}
            onToggleCheck={() => setMatchChecked((value) => !value)}
            onToggleShow={() => setMatchShow((value) => !value)}
          />
        </div>

        <div className="cv-exercise">
          <h2>
            <span className="cv-exercise-letter">1.6</span>
            <span className="cv-instruction">
              Correct the collocation mistakes. There may be more than one possible answer.
            </span>
          </h2>
          <ol className="cv-list">
            {UNIT_14_EX_1_6.map((item) => {
              if ("example" in item && item.example) {
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {renderWrongPrompt(item.prompt, item.wrong, true)} →{" "}
                      <span className="cv-exam-example">{item.answers[0]}</span>
                    </span>
                  </li>
                );
              }
              const value = fix[item.id] ?? "";
              const ok = matches(value, item.answers);
              return (
                <li key={item.id}>
                  <span className="cv-body">
                    {renderWrongPrompt(item.prompt, item.wrong, fixShow)}{" "}
                    <input
                      className="cv-gap"
                      style={{ minWidth: "14rem", width: "min(100%, 22rem)" }}
                      aria-label={`1.6 correction ${item.id}`}
                      value={value}
                      data-result={fixChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(event) => {
                        setFixChecked(false);
                        setFix((current) => ({ ...current, [item.id]: event.target.value }));
                      }}
                    />
                  </span>
                  {fixShow && (
                    <p className="cv-feedback" data-tone="ok">
                      Answer: {item.answers[0]}
                      {item.answers.length > 1
                        ? ` (also: ${item.answers.slice(1).join(", ")})`
                        : ""}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
          <ExerciseActions
            letter="1.6"
            checked={fixChecked}
            show={fixShow}
            onToggleCheck={() => setFixChecked((value) => !value)}
            onToggleShow={() => setFixShow((value) => !value)}
          />
        </div>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.7</span>
          <span className="cv-instruction">
            Cross out the odd word in each group. The words in each group should be similar in
            meaning to the word in capital letters.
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
            {UNIT_14_EX_1_7.map((row, index) => {
              const id = String(index);
              return (
                <OddRow
                  key={row.prompt}
                  row={row}
                  index={index}
                  value={odd[id]}
                  checked={oddChecked}
                  show={oddShow}
                  onPick={
                    "example" in row && row.example
                      ? undefined
                      : (word) => {
                          setOddChecked(false);
                          setOdd((current) => ({ ...current, [id]: word }));
                        }
                  }
                />
              );
            })}
          </tbody>
        </table>
        {oddShow && (
          <ol className="cv-exam-key" start={0}>
            {UNIT_14_EX_1_7.map((row) => (
              <li key={row.prompt}>
                {row.prompt}: {row.answers[0]}
              </li>
            ))}
          </ol>
        )}
        <ExerciseActions
          letter="1.7"
          checked={oddChecked}
          show={oddShow}
          onToggleCheck={() => setOddChecked((value) => !value)}
          onToggleShow={() => setOddShow((value) => !value)}
        />
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <GapExercise
            letter="1.8"
            instruction="Combine a word from box A with a word from box B to complete the sentences. You may need a hyphen."
            items={UNIT_14_EX_1_8}
            persistKey="unit-14-problems:1.8"
            lead={
              <div className="cv-u14-hyphen-boxes" aria-label="Hyphen compound boxes">
                <div className="cv-word-box">
                  <p className="cv-sort-title">A</p>
                  {UNIT_14_EX_1_8_A.map((word) => (
                    <span key={word} className="cv-word-box-item">
                      {word}
                    </span>
                  ))}
                </div>
                <div className="cv-word-box">
                  <p className="cv-sort-title">B</p>
                  {UNIT_14_EX_1_8_B.map((word) => (
                    <span key={word} className="cv-word-box-item">
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            }
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              Hyphenated compounds are often used as adjectives before a noun:{" "}
              <em>a long-term plan</em>, <em>a short-sighted decision</em>. Check a dictionary if
              you are unsure whether a hyphen is needed.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
