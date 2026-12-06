"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U3 } from "./data";
import { DietBalanceFigure } from "./exercise-figure";
import { MatchExercise } from "./unit-1-widgets";
import { UNIT_3_EX_1_3, UNIT_3_FOOD_FREQ, UNIT_3_FOODS } from "./unit-3-content";
import { DietAdviceExercise } from "./unit-3-widgets";

/** Unit 3 · Diet (book §1.1–1.3). */
export function Unit3Diet() {
  const [health, setHealth] = useState("");
  const [freq, setFreq] = useCvPersistedState<Record<string, string>>("unit-3-diet:freq", {});

  return (
    <section id={CV_U3.diet} className="chapter">
      <p className="lead">
        <span className="cv-wash">Diet</span>
      </p>

      {/* Book: scales illustration sits in the right margin beside 1.1. */}
      <div className="cv-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">Answer these questions.</span>
            </h2>
            <ol className="cv-list">
              <li>
                <span className="cv-body">
                  How healthy are you?{" "}
                  <select
                    className="cv-gap"
                    aria-label="How healthy are you"
                    value={health}
                    onChange={(event) => setHealth(event.target.value)}
                  >
                    <option value="">—</option>
                    <option value="A">A very healthy</option>
                    <option value="B">B moderately healthy</option>
                    <option value="C">C unhealthy</option>
                  </select>
                </span>
                <p className="cv-feedback" style={{ color: "var(--cv-muted)" }}>
                  Self-check — answers vary.
                </p>
              </li>
              <li>
                <p className="cv-body">
                  Tick the appropriate column below to show how often you eat the different foods.
                </p>
                <div style={{ overflowX: "auto" }}>
                  <table className="cv-table">
                    <thead>
                      <tr>
                        <th scope="col">I eat …</th>
                        {UNIT_3_FOOD_FREQ.map((label) => (
                          <th key={label} scope="col">
                            {label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {UNIT_3_FOODS.map((food) => (
                        <tr key={food}>
                          <th scope="row">{food}</th>
                          {UNIT_3_FOOD_FREQ.map((label) => (
                            <td key={`${food}-${label}`} style={{ textAlign: "center" }}>
                              <input
                                type="radio"
                                name={`freq-${food}`}
                                aria-label={`${food}: ${label}`}
                                checked={freq[food] === label}
                                onChange={() =>
                                  setFreq((current) => ({ ...current, [food]: label }))
                                }
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="cv-feedback" style={{ color: "var(--cv-muted)" }}>
                  Self-check — answers vary.
                </p>
              </li>
            </ol>
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Diet illustration">
          <DietBalanceFigure />
        </aside>
      </div>

      <DietAdviceExercise />

      <MatchExercise
        letter="1.3"
        instruction="Match these words and phrases with words from the advice in 1.2."
        items={UNIT_3_EX_1_3.map((item, index) => ({
          id: `u3-13-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
