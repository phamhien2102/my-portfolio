"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U7 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import { HarbourCityChart } from "./unit-7-chart";
import {
  UNIT_7_EX_1_2,
  UNIT_7_EX_1_3,
  UNIT_7_EX_1_4,
  UNIT_7_EX_1_4_BANK,
  UNIT_7_PLACE_TYPES,
} from "./unit-7-content";

const SPEAKER_NUMBERS = ["1", "2", "3", "4"] as const;

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

function MiniGap({
  id,
  value,
  result,
  onChange,
}: {
  id: string;
  value: string;
  result?: "correct" | "wrong";
  onChange: (next: string) => void;
}) {
  return (
    <input
      className="cv-exam-gap cv-exam-gap-md"
      value={value}
      data-result={result}
      autoComplete="off"
      spellCheck={false}
      aria-label={`Gap ${id}`}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

/** Unit 7 · Tourism (book §1.1–1.4, p. 38–39). */
export function Unit7Tourism() {
  const [types, setTypes] = useCvPersistedState<Record<string, string>>("unit-7-tourism:types", {});
  const [helpers, setHelpers] = useCvPersistedState<Record<string, string>>(
    "unit-7-tourism:helpers",
    {},
  );
  const [typeChecked, setTypeChecked] = useState(false);
  const [typeShow, setTypeShow] = useState(false);
  const [access, setAccess] = useCvPersistedState<Record<string, string>>(
    "unit-7-tourism:access",
    {},
  );
  const [accessChecked, setAccessChecked] = useState(false);
  const [accessShow, setAccessShow] = useState(false);
  const [stats, setStats] = useCvPersistedState<Record<string, string>>("unit-7-tourism:stats", {});
  const [statsChecked, setStatsChecked] = useState(false);
  const [statsShow, setStatsShow] = useState(false);

  const setStat = (id: string, value: string) => {
    setStatsChecked(false);
    setStats((current) => ({ ...current, [id]: value }));
  };

  const statResult = (id: string, answers: readonly string[]) => {
    if (!statsChecked) return undefined;
    return matches(stats[id] ?? "", answers) ? "correct" : "wrong";
  };

  const gap = (id: string, answers: readonly string[]) => (
    <MiniGap
      id={id}
      value={stats[id] ?? ""}
      result={statResult(id, answers)}
      onChange={(value) => setStat(id, value)}
    />
  );

  return (
    <section id={CV_U7.tourism} className="chapter">
      <p className="lead">
        <span className="cv-wash">Tourism</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">
            Answer these questions about the place where you live.
          </span>
        </h2>
        <SpeakingPromptList
          letter="1.1"
          persistScope="unit-7-tourism:1.1"
          prompts={[
            "What would you take a visitor to your hometown to see?",
            "Which of the following best describes the place where you live?",
          ]}
        />
        <ul className="cv-list cv-classify-opts">
          {UNIT_7_PLACE_TYPES.map((option) => (
            <li key={option.id}>
              <span className="cv-body">
                <strong>{option.id}</strong> {option.label}
              </span>
            </li>
          ))}
        </ul>
        <p className="cv-muted-hint">Speaking practice — answers vary.</p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="7a" />
          <span className="cv-instruction">
            Listen to four people describing where they live and complete the table below. Use the
            correct adjective from 1.1 for the &apos;Type of place&apos; column. Write down any
            words that helped you decide.
          </span>
        </h2>
        <div className="cv-table-scroll">
          <table className="cv-table cv-word-table">
            <thead>
              <tr>
                <th scope="col">Speaker</th>
                <th scope="col">Type of place</th>
                <th scope="col">Words that helped you decide</th>
              </tr>
            </thead>
            <tbody>
              {UNIT_7_EX_1_2.map((item) => {
                const typeValue = types[item.speaker] ?? "";
                const helpValue = helpers[item.speaker] ?? "";
                const ok = matches(typeValue, item.answers);
                return (
                  <tr key={item.speaker}>
                    <th scope="row">{item.speaker}</th>
                    <td>
                      <input
                        className="cv-gap"
                        aria-label={`Speaker ${item.speaker} type of place`}
                        value={typeValue}
                        data-result={typeChecked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setTypeChecked(false);
                          setTypes((current) => ({
                            ...current,
                            [item.speaker]: event.target.value,
                          }));
                        }}
                      />
                    </td>
                    <td>
                      <input
                        className="cv-gap cv-u7-helper-gap"
                        aria-label={`Speaker ${item.speaker} helper words`}
                        value={helpValue}
                        onChange={(event) => {
                          setHelpers((current) => ({
                            ...current,
                            [item.speaker]: event.target.value,
                          }));
                        }}
                      />
                      {typeShow && (
                        <p className="cv-feedback" data-tone="ok">
                          {item.answers[0]} — {item.helpers}
                        </p>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <ExerciseActions
          letter="1.2"
          checked={typeChecked}
          show={typeShow}
          onToggleCheck={() => setTypeChecked((value) => !value)}
          onToggleShow={() => setTypeShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <TrackAudio track="7a" />
          <span className="cv-instruction">
            Listen again and decide which of the speakers&apos; hometowns can be reached:
          </span>
        </h2>
        <div className="cv-u7-access">
          {UNIT_7_EX_1_3.map((item) => {
            const value = access[item.id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <span key={item.id} className="cv-body cv-u7-access-item">
                <strong>{item.id}</strong> {item.label}{" "}
                <ChoiceGap
                  aria-label={`${item.label} speaker`}
                  value={value}
                  choices={SPEAKER_NUMBERS}
                  result={accessChecked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(next) => {
                    setAccessChecked(false);
                    setAccess((current) => ({ ...current, [item.id]: next }));
                  }}
                />
              </span>
            );
          })}
        </div>
        {accessShow && (
          <ol className="cv-exam-key" type="A">
            {UNIT_7_EX_1_3.map((item) => (
              <li key={item.id}>Speaker {item.answers[0]}</li>
            ))}
          </ol>
        )}
        <ExerciseActions
          letter="1.3"
          checked={accessChecked}
          show={accessShow}
          onToggleCheck={() => setAccessChecked((value) => !value)}
          onToggleShow={() => setAccessShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-instruction">
            Complete the sentences using the correct form of the words in the box. You may use the
            words more than once.
          </span>
        </h2>

        <div className="cv-word-box" role="list" aria-label="Word box">
          {UNIT_7_EX_1_4_BANK.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>

        <div className="cv-spread cv-spread-note">
          <div className="cv-spread-main">
            <HarbourCityChart />

            <ol className="cv-list">
              <li>
                <span className="cv-body">
                  The chart shows the {gap("1", UNIT_7_EX_1_4[0].gaps[0].answers)} in tourism in
                  Harbour City in 1970, 1985 and 2000.
                </span>
              </li>
              <li>
                <span className="cv-body">
                  Adventure tourism rose from a low {gap("2a", UNIT_7_EX_1_4[1].gaps[0].answers)} 20
                  per cent in 1970 to a peak {gap("2b", UNIT_7_EX_1_4[1].gaps[1].answers)} 50 per
                  cent in 2000.
                </span>
              </li>
              <li>
                <span className="cv-body">
                  The occupancy of coastal hotels {gap("3", UNIT_7_EX_1_4[2].gaps[0].answers)} at
                  close to 90 per cent in 1985.
                </span>
              </li>
              <li>
                <span className="cv-body">
                  In 2000 the number of passengers {gap("4a", UNIT_7_EX_1_4[3].gaps[0].answers)} by
                  air {gap("4b", UNIT_7_EX_1_4[3].gaps[1].answers)} a peak of 80 per cent.
                </span>
              </li>
              <li>
                <span className="cv-body">
                  The number of train passengers fell to a{" "}
                  {gap("5", UNIT_7_EX_1_4[4].gaps[0].answers)} of approximately 25 per cent in 2000.
                </span>
              </li>
              <li>
                <span className="cv-body">
                  The two greatest {gap("6", UNIT_7_EX_1_4[5].gaps[0].answers)} occurred in
                  adventure tourism in 1970 and rail travel in 2000.
                </span>
              </li>
              <li>
                <span className="cv-body">
                  The percentage of coastal hotel occupancy experienced the greatest{" "}
                  {gap("7a", UNIT_7_EX_1_4[6].gaps[0].answers)} and{" "}
                  {gap("7b", UNIT_7_EX_1_4[6].gaps[1].answers)}.
                </span>
              </li>
              <li>
                <span className="cv-body">
                  City hotel occupancy peaked {gap("8", UNIT_7_EX_1_4[7].gaps[0].answers)} almost 80
                  per cent in 1985.
                </span>
              </li>
            </ol>

            {statsShow && (
              <ol className="cv-exam-key">
                {UNIT_7_EX_1_4.map((item) => (
                  <li key={item.n}>{item.gaps.map((entry) => entry.answers[0]).join(", ")}</li>
                ))}
              </ol>
            )}

            <ExerciseActions
              letter="1.4"
              checked={statsChecked}
              show={statsShow}
              onToggleCheck={() => setStatsChecked((value) => !value)}
              onToggleShow={() => setStatsShow((value) => !value)}
            />
          </div>
          <aside className="cv-spread-margin" aria-label="Vocabulary note">
            <div className="cv-note">
              <p className="cv-note-title">Vocabulary note</p>
              <p className="cv-body">
                When talking about statistics we say that figures <strong>reach a peak of</strong>{" "}
                or <strong>peak at</strong>:{" "}
                <em>
                  The number of visitors <strong>reached a peak of</strong> 10,000 /{" "}
                  <strong>peaked at</strong> 10,000.
                </em>{" "}
                The opposite of a <em>peak</em> is a <em>low</em>. The word <em>trough</em> also has
                this meaning, but is usually used together with the word <em>peak</em>:{" "}
                <em>
                  The number of visitors fell to <strong>a low of</strong> only 556 in 1978. The
                  tourism industry has its <strong>peaks and troughs</strong>.
                </em>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
