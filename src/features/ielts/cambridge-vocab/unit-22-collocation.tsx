"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U22 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_22_EX_2_1,
  UNIT_22_EX_2_2_BANK,
  UNIT_22_EX_2_3,
  UNIT_22_EX_2_4,
  UNIT_22_STUDY_TIP_END,
} from "./unit-22-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matchesLoose(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => {
    const a = norm(answer);
    if (n === a) return true;
    if (a.includes(n) && n.length >= 8) return true;
    if (n.includes(a) && a.length >= 8) return true;
    return false;
  });
}

/** Unit 22 · Collocation (book pages 116–117). */
export function Unit22Collocation() {
  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-22-collocation:2.1", {});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);

  const [prep, setPrep] = useCvPersistedState<Record<string, string>>(
    "unit-22-collocation:2.2",
    {},
  );
  const [prepChecked, setPrepChecked] = useState(false);
  const [prepShow, setPrepShow] = useState(false);

  const [odd, setOdd] = useCvPersistedState<Record<string, string>>("unit-22-collocation:2.3", {});
  const [oddChecked, setOddChecked] = useState(false);
  const [oddShow, setOddShow] = useState(false);

  const [adv, setAdv] = useCvPersistedState<Record<string, string>>("unit-22-collocation:2.4", {});
  const [advChecked, setAdvChecked] = useState(false);
  const [advShow, setAdvShow] = useState(false);

  const prepGap = (id: string, answer: string, label: string) => {
    const value = prep[id] ?? "";
    const ok = matchesLoose(value, [answer]);
    return (
      <input
        className="cv-gap"
        style={{ minWidth: "4.5rem", width: "5.5rem" }}
        aria-label={label}
        value={prepShow ? answer : value}
        data-result={prepShow ? "correct" : prepChecked ? (ok ? "correct" : "wrong") : undefined}
        onChange={(event) => {
          setPrepChecked(false);
          setPrep((current) => ({ ...current, [id]: event.target.value }));
        }}
        readOnly={prepShow}
      />
    );
  };

  return (
    <section id={CV_U22.collocation} className="chapter">
      <p className="lead">
        <span className="cv-wash">Collocation</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">
            Learn important collocations. Correct the collocation errors in these sentences.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_22_EX_2_1.map((item) => {
            const value = fix[item.id] ?? "";
            const ok = matchesLoose(value, item.answers);
            return (
              <li key={item.id}>
                <p className="cv-body">{item.wrong}</p>
                <input
                  className="cv-gap"
                  style={{ minWidth: "100%", maxWidth: "40rem" }}
                  aria-label={`Corrected sentence ${item.id}`}
                  placeholder="Write the correction…"
                  value={fixShow ? item.answers[0]! : value}
                  data-result={
                    fixShow ? "correct" : fixChecked ? (ok ? "correct" : "wrong") : undefined
                  }
                  onChange={(event) => {
                    setFixChecked(false);
                    setFix((current) => ({ ...current, [item.id]: event.target.value }));
                  }}
                  readOnly={fixShow}
                />
                {fixShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.1"
          checked={fixChecked}
          show={fixShow}
          onToggleCheck={() => setFixChecked((value) => !value)}
          onToggleShow={() => setFixShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <span className="cv-instruction">
            Complete the sentences with the correct prepositions from the box.
          </span>
        </h2>
        <p className="cv-bank" aria-label="Preposition box">
          {UNIT_22_EX_2_2_BANK.map((word) => (
            <span key={word} className="cv-bank-chip">
              {word}
            </span>
          ))}
        </p>
        <ol className="cv-list">
          <li>
            <span className="cv-body">
              The president refused to comment {prepGap("1", "on", "2.2 gap 1")} the problem.
            </span>
          </li>
          <li>
            <span className="cv-body">
              I found out about the hotel {prepGap("2", "on", "2.2 gap 2")} the Internet.
            </span>
          </li>
          <li>
            <span className="cv-body">
              I would like to apply {prepGap("3", "for", "2.2 gap 3")} the position of head chef.
            </span>
          </li>
          <li>
            <span className="cv-body">
              The students were allowed {prepGap("4a", "to", "2.2 gap 4a")} participate{" "}
              {prepGap("4b", "in", "2.2 gap 4b")} the basketball tournament.
            </span>
          </li>
          <li>
            <span className="cv-body">
              I was completely satisfied {prepGap("5", "with", "2.2 gap 5")} the service at your
              hotel.
            </span>
          </li>
          <li>
            <span className="cv-body">
              My mother is concerned {prepGap("6a", "about", "2.2 gap 6a")} the amount{" "}
              {prepGap("6b", "of", "2.2 gap 6b")} money I spend each week.
            </span>
          </li>
          <li>
            <span className="cv-body">
              The cost {prepGap("7", "of", "2.2 gap 7")} living has increased by 5 per cent this
              year.
            </span>
          </li>
          <li>
            <span className="cv-body">
              There are several reasons {prepGap("8", "for", "2.2 gap 8")} this increase.
            </span>
          </li>
        </ol>
        <ExerciseActions
          letter="2.2"
          checked={prepChecked}
          show={prepShow}
          onToggleCheck={() => setPrepChecked((value) => !value)}
          onToggleShow={() => setPrepShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.3</span>
          <span className="cv-instruction">
            Which word in each list cannot collocate with the word in bold?
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_22_EX_2_3.map((item) => {
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0]! : (odd[item.id] ?? "");
            const ok = matchesLoose(value, item.answers);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {item.choices.join(" / ")} — <strong>{item.bold}</strong>{" "}
                  {isExample ? (
                    <span className="cv-exam-example">{item.answers[0]}</span>
                  ) : (
                    <ChoiceGap
                      aria-label={`Odd one out ${item.id}`}
                      value={oddShow ? item.answers[0]! : value}
                      choices={item.choices}
                      result={
                        oddShow ? "correct" : oddChecked ? (ok ? "correct" : "wrong") : undefined
                      }
                      onChange={(next) => {
                        setOddChecked(false);
                        setOdd((current) => ({ ...current, [item.id]: next }));
                      }}
                    />
                  )}
                </span>
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.3"
          checked={oddChecked}
          show={oddShow}
          onToggleCheck={() => setOddChecked((value) => !value)}
          onToggleShow={() => setOddShow((value) => !value)}
        />
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.4</span>
              <span className="cv-instruction">Choose the correct adverb in each sentence.</span>
            </h2>
            <ol className="cv-list">
              {UNIT_22_EX_2_4.map((item) => {
                const value = adv[item.id] ?? "";
                const ok = matchesLoose(value, item.answers);
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {item.before}{" "}
                      <ChoiceGap
                        aria-label={`Adverb ${item.id}`}
                        value={advShow ? item.answers[0]! : value}
                        choices={item.choices}
                        result={
                          advShow ? "correct" : advChecked ? (ok ? "correct" : "wrong") : undefined
                        }
                        onChange={(next) => {
                          setAdvChecked(false);
                          setAdv((current) => ({ ...current, [item.id]: next }));
                        }}
                      />{" "}
                      {item.after}
                    </span>
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="2.4"
              checked={advChecked}
              show={advShow}
              onToggleCheck={() => setAdvChecked((value) => !value)}
              onToggleShow={() => setAdvShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note and study tip">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              When using an adverb with an adjective, note the following:{" "}
              <em>extremely</em> = &lsquo;to a large degree&rsquo; so it should not be used with
              adjectives that have an extreme meaning, e.g. <em>terrified</em>. You need to use a
              neutral adverb, e.g. <em>completely, really: completely terrified</em>. NOT{" "}
              <em>
                <s className="cv-strike">extremely terrified</s>
              </em>
              . <em>slightly</em> = &lsquo;to a small degree&rsquo;, so cannot be used with extreme
              adjectives: <em>slightly scared</em>. NOT{" "}
              <em>
                <s className="cv-strike">slightly terrified</s>
              </em>
              . <em>significantly</em> is often used with comparative adjectives:{" "}
              <em>significantly greater</em>. NOT{" "}
              <em>
                <s className="cv-strike">significantly great</s>
              </em>
              . Other collocations just have to be learned.
            </p>
          </div>
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Study tip</p>
            <p className="cv-body">{UNIT_22_STUDY_TIP_END}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
