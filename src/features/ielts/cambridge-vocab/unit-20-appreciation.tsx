"use client";

import { Fragment, useState, type ReactNode } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U20 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { ArtFormsFigure } from "./exercise-figure";
import { SpeakingPromptList } from "./speaking-recorder";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_20_EX_1_1,
  UNIT_20_EX_1_2_PROMPTS,
  UNIT_20_EX_1_3_TEXT,
  UNIT_20_EX_1_3_TITLE,
  UNIT_20_EX_1_4,
  UNIT_20_YES_NO,
} from "./unit-20-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Picture labels: “a sculptor” and “sculptor” are the same answer. */
function matchesNoArticle(value: string, answers: readonly string[]) {
  const strip = (text: string) => norm(text).replace(/^(a|an|the) /, "");
  const n = strip(value);
  if (!n) return false;
  return answers.some((answer) => strip(answer) === n);
}

/** `**bold**` and `_italic_` from the book text. */
function renderMarked(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|_[^_]+_)/g).map((chunk, index) => {
    const bold = /^\*\*([^*]+)\*\*$/.exec(chunk);
    if (bold) return <strong key={`b-${index}`}>{bold[1]}</strong>;
    const italic = /^_([^_]+)_$/.exec(chunk);
    if (italic) return <em key={`i-${index}`}>{italic[1]}</em>;
    return <Fragment key={`t-${index}`}>{chunk}</Fragment>;
  });
}

/** Unit 20 · Art appreciation (book pp. 102–103). */
export function Unit20Appreciation() {
  const [art, setArt] = useCvPersistedState<Record<string, string>>("unit-20-appreciation:1.1", {});
  const [artChecked, setArtChecked] = useState(false);
  const [artShow, setArtShow] = useState(false);

  const [yn, setYn] = useCvPersistedState<Record<string, string>>(
    "unit-20-appreciation:1.4-yn",
    {},
  );
  const [ynWord, setYnWord] = useCvPersistedState<Record<string, string>>(
    "unit-20-appreciation:1.4-word",
    {},
  );
  const [ynChecked, setYnChecked] = useState(false);
  const [ynShow, setYnShow] = useState(false);

  const artTone = (key: string, answers: readonly string[]) =>
    artShow
      ? ("correct" as const)
      : artChecked
        ? matchesNoArticle(art[key] ?? "", answers)
          ? ("correct" as const)
          : ("wrong" as const)
        : undefined;

  return (
    <section id={CV_U20.appreciation} className="chapter">
      <p className="lead">
        <span className="cv-wash">Art appreciation</span>
      </p>

      <div className="cv-exercise cv-u20-11">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">
            Which art forms are shown in these pictures? What do we call the people who do these
            things?
          </span>
        </h2>
        <ArtFormsFigure />
        <div className="cv-table-scroll">
          <table className="cv-table cv-u20-art-table">
            <thead>
              <tr>
                <th scope="col" className="cv-u20-art-num">
                  Picture
                </th>
                <th scope="col">Art form</th>
                <th scope="col">People who do this</th>
              </tr>
            </thead>
            <tbody>
              {UNIT_20_EX_1_1.map((row) => {
                const fKey = `${row.id}-form`;
                const pKey = `${row.id}-person`;
                return (
                  <tr key={row.id}>
                    <th scope="row" className="cv-u20-art-num">
                      {row.id}
                    </th>
                    <td>
                      <input
                        className="cv-gap"
                        aria-label={`Picture ${row.id} art form`}
                        value={artShow ? row.form[0] : (art[fKey] ?? "")}
                        data-result={artTone(fKey, row.form)}
                        readOnly={artShow}
                        onChange={(event) => {
                          setArtChecked(false);
                          setArt((current) => ({ ...current, [fKey]: event.target.value }));
                        }}
                      />
                    </td>
                    <td>
                      <input
                        className="cv-gap"
                        aria-label={`Picture ${row.id} people`}
                        value={artShow ? row.person[0] : (art[pKey] ?? "")}
                        data-result={artTone(pKey, row.person)}
                        readOnly={artShow}
                        onChange={(event) => {
                          setArtChecked(false);
                          setArt((current) => ({ ...current, [pKey]: event.target.value }));
                        }}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <ExerciseActions
          letter="1.1"
          checked={artChecked}
          show={artShow}
          onToggleCheck={() => setArtChecked((value) => !value)}
          onToggleShow={() => setArtShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <span className="cv-instruction">
            Which of these art forms do you find the most and least appealing?
          </span>
        </h2>
        <SpeakingPromptList
          persistScope="unit-20-appreciation:1.2"
          prompts={[...UNIT_20_EX_1_2_PROMPTS]}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <span className="cv-instruction">
            Read the text making sure you understand the meaning of the words in bold. Use a
            dictionary if necessary.
          </span>
        </h2>
        <article className="cv-u20-article">
          <h3 className="cv-article-title cv-u20-article-title">
            <em>{UNIT_20_EX_1_3_TITLE}</em>
          </h3>
          {UNIT_20_EX_1_3_TEXT.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="cv-body cv-u20-article-p">
              {renderMarked(paragraph)}
            </p>
          ))}
        </article>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-instruction">
            Write <em>Yes</em> if these statements agree with the information in the text or{" "}
            <em>No</em> if the statements contradict the information. Write the words in bold that
            helped you with your answer.
          </span>
        </h2>
        <ol className="cv-list cv-u20-yn">
          {UNIT_20_EX_1_4.map((item) => {
            const isExample = "example" in item && item.example;
            const value = yn[item.id] ?? "";
            const word = ynWord[item.id] ?? "";
            const okYn = matches(value, item.answers);
            const okWord = matches(word, item.words);
            return (
              <li key={item.id}>
                <div className="cv-u18-tf-row">
                  <span className="cv-body cv-u18-tf-prompt">{item.prompt}</span>
                  <span className="cv-u18-tf-answers">
                    {isExample ? (
                      <span className="cv-exam-example">
                        {item.answers[0]} – {item.words[0]}
                      </span>
                    ) : (
                      <>
                        <ChoiceGap
                          aria-label={`Yes or No ${item.id}`}
                          value={ynShow ? item.answers[0] : value}
                          choices={UNIT_20_YES_NO}
                          result={
                            ynShow
                              ? "correct"
                              : ynChecked
                                ? okYn
                                  ? "correct"
                                  : "wrong"
                                : undefined
                          }
                          onChange={(next) => {
                            setYnChecked(false);
                            setYn((current) => ({ ...current, [item.id]: next }));
                          }}
                        />
                        <input
                          className="cv-gap cv-u18-tf-word"
                          aria-label={`Bold word, statement ${item.id}`}
                          placeholder="word in bold"
                          value={ynShow ? item.words[0] : word}
                          data-result={
                            ynShow
                              ? "correct"
                              : ynChecked
                                ? okWord
                                  ? "correct"
                                  : "wrong"
                                : undefined
                          }
                          readOnly={ynShow}
                          onChange={(event) => {
                            setYnChecked(false);
                            setYnWord((current) => ({
                              ...current,
                              [item.id]: event.target.value,
                            }));
                          }}
                        />
                      </>
                    )}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.4"
          checked={ynChecked}
          show={ynShow}
          onToggleCheck={() => setYnChecked((value) => !value)}
          onToggleShow={() => setYnShow((value) => !value)}
        />
      </div>
    </section>
  );
}
