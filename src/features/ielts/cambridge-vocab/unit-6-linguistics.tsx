"use client";

import { useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U6 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import { ChoiceGap, TRUE_FALSE_CHOICES } from "./unit-1-widgets";
import {
  UNIT_6_EX_3_2,
  UNIT_6_EX_4_1,
  UNIT_6_EX_4_2,
  UNIT_6_NSL_READING,
  UNIT_6_NSL_SUB,
  UNIT_6_NSL_TITLE,
} from "./unit-6-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Render book bold vocabulary (**word**) inside the NSL article. */
function renderBold(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) {
      return <strong key={index}>{bold[1]}</strong>;
    }
    return <span key={index}>{part}</span>;
  });
}

function ClozeGap({
  n,
  value,
  result,
  onChange,
}: {
  n: string;
  value: string;
  result?: "correct" | "wrong";
  onChange: (next: string) => void;
}) {
  return (
    <span className="cv-exam-slot">
      <span className="cv-exam-num">({n})</span>
      <input
        className="cv-exam-gap cv-exam-gap-verb"
        value={value}
        data-result={result}
        autoComplete="off"
        spellCheck={false}
        aria-label={`Gap ${n}`}
        onChange={(event) => onChange(event.target.value)}
      />
    </span>
  );
}

/** Unit 6 · Linguistics (book pp. 33–34). */
export function Unit6Linguistics() {
  const [tf, setTf] = useCvPersistedState<Record<string, string>>("unit-6-linguistics:tf", {});
  const [tfChecked, setTfChecked] = useState(false);
  const [tfShow, setTfShow] = useState(false);
  const [cloze, setCloze] = useCvPersistedState<Record<string, string>>(
    "unit-6-linguistics:cloze",
    {},
  );
  const [clozeChecked, setClozeChecked] = useState(false);
  const [clozeShow, setClozeShow] = useState(false);

  const setClozeGap = (id: string, value: string) => {
    setClozeChecked(false);
    setCloze((current) => ({ ...current, [id]: value }));
  };

  const clozeResult = (id: string) => {
    if (!clozeChecked) return undefined;
    const item = UNIT_6_EX_4_2[Number(id) - 1];
    if (!item) return undefined;
    return matches(cloze[id] ?? "", item.answers) ? "correct" : "wrong";
  };

  const gap = (id: string) => (
    <ClozeGap
      n={id}
      value={cloze[id] ?? ""}
      result={clozeResult(id)}
      onChange={(value) => setClozeGap(id, value)}
    />
  );

  return (
    <section id={CV_U6.linguistics} className="chapter">
      <p className="lead">
        <span className="cv-wash">Linguistics</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.1</span>
          <span className="cv-instruction">Read the text and then answer the questions.</span>
        </h2>

        <article className="cv-reading cv-reading-article">
          <h3 className="cv-reading-title">{UNIT_6_NSL_TITLE}</h3>
          <p className="cv-reading-dek">{UNIT_6_NSL_SUB}</p>
          {UNIT_6_NSL_READING.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="cv-body cv-reading-p">
              {renderBold(paragraph)}
            </p>
          ))}
        </article>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.2</span>
          <span className="cv-instruction">
            Say whether the following statements are true or false. Give an explanation for each
            answer using words from the text. Then use your dictionary to check the meaning of any
            words in bold that you do not know.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_6_EX_3_2.map((item, index) => {
            const id = String(index + 1);
            const example = "example" in item ? item.example : undefined;
            if (example) {
              return (
                <li key={id}>
                  <span className="cv-body">
                    {item.prompt} <span className="cv-cloze-example">{example}</span>
                  </span>
                </li>
              );
            }
            const value = tf[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <ChoiceGap
                    aria-label={`True or false ${id}`}
                    value={value}
                    choices={TRUE_FALSE_CHOICES}
                    result={tfChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(next) => {
                      setTfChecked(false);
                      setTf((current) => ({ ...current, [id]: next }));
                    }}
                  />
                </span>
                {tfShow && (
                  <p className="cv-feedback" data-tone="ok">
                    {item.note}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="3.2"
          checked={tfChecked}
          show={tfShow}
          onToggleCheck={() => setTfChecked((value) => !value)}
          onToggleShow={() => setTfShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.1</span>
          <span className="cv-instruction">Think about your answers to these questions.</span>
        </h2>
        <SpeakingPromptList
          letter="4.1"
          persistScope="unit-6-linguistics:4.1"
          prompts={[...UNIT_6_EX_4_1]}
        />
        <p className="cv-muted-hint">Speaking practice — answers vary.</p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.2</span>
          <TrackAudio track="6b" />
          <span className="cv-instruction">
            Look at these answers to the questions in 4.1 and complete them with a suitable word
            from this unit. Listen to the recording to check your answers.
          </span>
        </h2>

        <ol className="cv-list cv-u6-answers">
          <li>
            <p className="cv-body cv-summary">
              Well, you need to be able to put down your textbooks from time to time and forget
              about {gap("1")}. That&apos;s the only way to become more {gap("2")} in a language.
              You also need to {gap("3")} to {gap("4")} speakers of the language as much as you can.
            </p>
          </li>
          <li>
            <p className="cv-body cv-summary">
              I think the best language teachers are those who can {gap("5")} another language
              themselves. They also need to be able to {gap("6")} things clearly and in a way that
              is easy to {gap("7")}.
            </p>
          </li>
          <li>
            <p className="cv-body cv-summary">
              My {gap("8")} language is very difficult to learn because of the {gap("9")}. The
              individual sounds are very strange to other nationalities and difficult for them to{" "}
              {gap("10")}.
            </p>
          </li>
        </ol>

        {clozeShow && (
          <ol className="cv-exam-key">
            {UNIT_6_EX_4_2.map((item, index) => (
              <li key={item.answers[0]}>
                {index + 1} {item.answers[0]}
                {item.answers.length > 1 ? (
                  <span className="cv-exam-alt"> (also: {item.answers.slice(1).join(", ")})</span>
                ) : null}
              </li>
            ))}
          </ol>
        )}

        <ExerciseActions
          letter="4.2"
          checked={clozeChecked}
          show={clozeShow}
          onToggleCheck={() => setClozeChecked((value) => !value)}
          onToggleShow={() => setClozeShow((value) => !value)}
        />
      </div>
    </section>
  );
}
