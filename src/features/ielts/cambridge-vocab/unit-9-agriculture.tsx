"use client";

import { useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U9 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";
import { ChoiceGap, MatchExercise, TRUE_FALSE_CHOICES } from "./unit-1-widgets";
import {
  UNIT_9_EX_2_2,
  UNIT_9_EX_2_3,
  UNIT_9_EX_3,
  UNIT_9_EX_3_ESSAY,
  UNIT_9_INTRODUCED_P1,
  UNIT_9_INTRODUCED_P2,
  UNIT_9_ODD,
  UNIT_9_SCHWA,
  UNIT_9_WORD_BUILDING,
} from "./unit-9-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Italicise book targets marked `[[…]]`. */
function renderItalicMarked(text: string): ReactNode[] {
  return text.split(/(\[\[[^\]]+\]\])/g).map((chunk, index) => {
    const mark = chunk.match(/^\[\[([^\]]+)\]\]$/);
    if (!mark) return <span key={`t-${index}`}>{chunk}</span>;
    return <em key={`i-${index}`}>{mark[1]}</em>;
  });
}

/** Bold `**…**` and italic `*…*` book markers (process bold first). */
function renderRichMarked(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).flatMap((chunk, index) => {
    const bold = chunk.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return [<strong key={`b-${index}`}>{bold[1]}</strong>];
    return chunk.split(/(\*[^*]+\*)/g).map((part, partIndex) => {
      const italic = part.match(/^\*([^*]+)\*$/);
      if (italic) return <em key={`i-${index}-${partIndex}`}>{italic[1]}</em>;
      return <span key={`t-${index}-${partIndex}`}>{part}</span>;
    });
  });
}

function GapCell({
  id,
  answers,
  value,
  checked,
  onChange,
}: {
  id: string;
  answers: readonly string[];
  value: string;
  checked: boolean;
  onChange: (next: string) => void;
}) {
  const ok = matches(value, answers);
  return (
    <input
      className="cv-gap"
      aria-label={`Gap ${id}`}
      value={value}
      data-result={checked ? (ok ? "correct" : "wrong") : undefined}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

/** Unit 9 · Agriculture (book §2.1–4). */
export function Unit9Agriculture() {
  const [odd, setOdd] = useCvPersistedState<Record<string, string>>("unit-9-agriculture:odd", {});
  const [oddWhy, setOddWhy] = useCvPersistedState<Record<string, string>>("unit-9-agriculture:oddWhy", {});
  const [oddChecked, setOddChecked] = useState(false);
  const [oddShow, setOddShow] = useState(false);
  const [tf, setTf] = useCvPersistedState<Record<string, string>>("unit-9-agriculture:tf", {});
  const [tfWord, setTfWord] = useCvPersistedState<Record<string, string>>("unit-9-agriculture:tfWord", {});
  const [tfChecked, setTfChecked] = useState(false);
  const [tfShow, setTfShow] = useState(false);
  const [wb, setWb] = useCvPersistedState<Record<string, string>>("unit-9-agriculture:wb", {});
  const [wbChecked, setWbChecked] = useState(false);
  const [wbShow, setWbShow] = useState(false);
  const [essay, setEssay] = useCvPersistedState<Record<string, string>>("unit-9-agriculture:essay", {});
  const [essayChecked, setEssayChecked] = useState(false);
  const [essayShow, setEssayShow] = useState(false);
  /** Selected letter indices per schwa word. */
  const [schwaPick, setSchwaPick] = useCvPersistedState<Record<string, number[]>>("unit-9-agriculture:schwaPick", {});
  const [schwaChecked, setSchwaChecked] = useState(false);
  const [schwaShow, setSchwaShow] = useState(false);

  const toggleSchwaLetter = (word: string, index: number) => {
    setSchwaChecked(false);
    setSchwaPick((current) => {
      const selected = new Set(current[word] ?? []);
      if (selected.has(index)) selected.delete(index);
      else selected.add(index);
      return { ...current, [word]: [...selected].sort((a, b) => a - b) };
    });
  };

  const schwaMatches = (word: string, answers: readonly number[]) => {
    const picked = schwaPick[word] ?? [];
    if (picked.length !== answers.length) return false;
    return answers.every((index, i) => picked[i] === index);
  };

  const renderSchwaWord = (word: string, underline: readonly number[], tone?: "ok" | "bad") =>
    word.split("").map((letter, index) => (
      <span
        key={`${word}-${index}`}
        className={underline.includes(index) ? "cv-schwa-ul" : undefined}
        data-tone={underline.includes(index) ? tone : undefined}
      >
        {letter}
      </span>
    ));

  const setWbGap = (id: string, value: string) => {
    setWbChecked(false);
    setWb((current) => ({ ...current, [id]: value }));
  };

  const byId = Object.fromEntries(UNIT_9_EX_3.map((item) => [item.id, item]));
  const essayParagraphs = UNIT_9_EX_3_ESSAY.split("\n\n").map((paragraph, paragraphIndex) => {
    const chunks = paragraph.split(/(\{\{\d+\}\})/g);
    return (
      <p key={`u9-3-p-${paragraphIndex}`} className="cv-body cv-essay-p">
        {chunks.map((chunk, index) => {
          const mark = chunk.match(/^\{\{(\d+)\}\}$/);
          if (!mark) return <span key={`t-${paragraphIndex}-${index}`}>{chunk}</span>;
          const item = byId[mark[1]];
          if (!item) return null;
          return (
            <span key={`m-${item.id}`} className="cv-essay-mark">
              <sup>{item.id}</sup>
              <em>{item.italic}</em>
            </span>
          );
        })}
      </p>
    );
  });

  return (
    <section id={CV_U9.agriculture} className="chapter">
      <p className="lead">
        <span className="cv-wash">Agriculture</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">
            Which is the odd one out? Circle the word which is different from the others and say
            why.
          </span>
        </h2>
        {/* Book: two columns — 1–4 left, 5–7 right; circle + dotted why line. */}
        <ol className="cv-u9-odd">
          {UNIT_9_ODD.map((item, index) => {
            const id = `u9-21-${index + 1}`;
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0] : (odd[id] ?? "");
            const why = isExample ? item.why : (oddWhy[id] ?? "");
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-u9-odd-num" aria-hidden>
                  {index + 1}
                </span>
                <div className="cv-u9-odd-row">
                  <div
                    className="cv-u9-odd-words"
                    role="group"
                    aria-label={`Odd one out ${index + 1}`}
                  >
                    {item.words.map((word) => {
                      const selected = norm(value) === norm(word);
                      if (isExample) {
                        return (
                          <span
                            key={word}
                            className="cv-u9-odd-word"
                            data-selected={selected ? "true" : undefined}
                            data-example={selected ? "true" : undefined}
                          >
                            {word}
                          </span>
                        );
                      }
                      return (
                        <button
                          key={word}
                          type="button"
                          className="cv-u9-odd-word"
                          data-selected={selected ? "true" : undefined}
                          data-result={
                            oddChecked && selected ? (ok ? "correct" : "wrong") : undefined
                          }
                          onClick={() => {
                            setOddChecked(false);
                            setOdd((current) => ({ ...current, [id]: word }));
                          }}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>
                  {isExample ? (
                    <span className="cv-u9-odd-why cv-exam-example">{item.why}</span>
                  ) : (
                    <input
                      className="cv-gap cv-u9-odd-why"
                      aria-label={`Why for item ${index + 1}`}
                      placeholder="…"
                      value={why}
                      onChange={(event) => {
                        setOddWhy((current) => ({ ...current, [id]: event.target.value }));
                      }}
                    />
                  )}
                </div>
                {oddShow && !isExample && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]} — {item.why}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.1"
          checked={oddChecked}
          show={oddShow}
          onToggleCheck={() => setOddChecked((value) => !value)}
          onToggleShow={() => setOddShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <span className="cv-instruction">
            Read the text and then decide if the statements below are true or false. Find words in
            the text which mean the same or the opposite of the words in bold.
          </span>
        </h2>

        <h3 className="cv-u9-article-title">Introduced species</h3>
        <p className="cv-body cv-article-body">{renderRichMarked(UNIT_9_INTRODUCED_P1)}</p>

        <ol className="cv-list cv-u9-tf">
          {UNIT_9_EX_2_2.map((item, index) => {
            const id = `u9-22-${index + 1}`;
            const value = tf[id] ?? "";
            const word = tfWord[id] ?? "";
            const okTf = matches(value, item.answers);
            const okWord = matches(word, item.wordAnswers);
            return (
              <li key={id}>
                <div className="cv-u9-tf-row">
                  <span className="cv-body cv-u9-tf-prompt">{renderRichMarked(item.prompt)}</span>
                  <span className="cv-u9-tf-answers">
                    <ChoiceGap
                      aria-label={`True or False ${index + 1}`}
                      value={value}
                      choices={TRUE_FALSE_CHOICES}
                      result={tfChecked ? (okTf ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setTfChecked(false);
                        setTf((current) => ({ ...current, [id]: next }));
                      }}
                    />
                    <input
                      className="cv-gap cv-u9-tf-word"
                      aria-label={`Same or opposite word from the text, statement ${index + 1}`}
                      placeholder="word from text"
                      value={word}
                      data-result={tfChecked ? (okWord ? "correct" : "wrong") : undefined}
                      onChange={(event) => {
                        setTfChecked(false);
                        setTfWord((current) => ({ ...current, [id]: event.target.value }));
                      }}
                    />
                  </span>
                </div>
                {tfShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]} ({item.wordNote})
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.2"
          checked={tfChecked}
          show={tfShow}
          onToggleCheck={() => setTfChecked((value) => !value)}
          onToggleShow={() => setTfShow((value) => !value)}
        />
      </div>

      <MatchExercise
        letter="2.3"
        instruction="Now read the rest of the text and match the words in italics to the definitions below."
        placeholder="Word(s)"
        lead={<p className="cv-body cv-article-body">{renderItalicMarked(UNIT_9_INTRODUCED_P2)}</p>}
        items={UNIT_9_EX_2_3.map((item, index) => ({
          id: `u9-23-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.4</span>
          <span className="cv-instruction">
            WORD BUILDING Complete the table. You do not need to write anything in the shaded areas.
          </span>
        </h2>
        <table className="cv-table cv-word-table cv-word-table-4">
          <thead>
            <tr>
              <th scope="col">Noun</th>
              <th scope="col">Adjective</th>
              <th scope="col">Adverb</th>
              <th scope="col">Verb</th>
            </tr>
          </thead>
          <tbody>
            {UNIT_9_WORD_BUILDING.map((row, index) => {
              const nKey = `n${index}`;
              const aKey = `a${index}`;
              const advKey = `adv${index}`;
              const vKey = `v${index}`;
              const nounAnswers = row.nounAnswers ?? [row.noun];
              const adverbShaded = row.adverb === "shaded";
              const verbShaded = row.verb === "shaded";
              return (
                <tr key={row.noun}>
                  <td>
                    {row.nounFixed ? (
                      <em className="cv-wb-fixed">{row.noun}</em>
                    ) : (
                      <GapCell
                        id={nKey}
                        answers={nounAnswers}
                        value={wb[nKey] ?? ""}
                        checked={wbChecked}
                        onChange={(value) => setWbGap(nKey, value)}
                      />
                    )}
                  </td>
                  <td>
                    {row.adjFixed ? (
                      <em className="cv-wb-fixed">{row.adjective}</em>
                    ) : (
                      <GapCell
                        id={aKey}
                        answers={[row.adjective]}
                        value={wb[aKey] ?? ""}
                        checked={wbChecked}
                        onChange={(value) => setWbGap(aKey, value)}
                      />
                    )}
                  </td>
                  <td className={adverbShaded ? "cv-cell-shade" : undefined}>
                    {adverbShaded ? (
                      <span className="cv-muted-hint" aria-hidden>
                        {"\u00a0"}
                      </span>
                    ) : (
                      <GapCell
                        id={advKey}
                        answers={[row.adverb]}
                        value={wb[advKey] ?? ""}
                        checked={wbChecked}
                        onChange={(value) => setWbGap(advKey, value)}
                      />
                    )}
                  </td>
                  <td className={verbShaded ? "cv-cell-shade" : undefined}>
                    {verbShaded ? (
                      <span className="cv-muted-hint" aria-hidden>
                        {"\u00a0"}
                      </span>
                    ) : row.verbFixed ? (
                      <em className="cv-wb-fixed">{row.verb}</em>
                    ) : row.verbSuffix ? (
                      <span className="cv-gap-pair">
                        <GapCell
                          id={vKey}
                          answers={row.verbGapAnswers ?? [row.verb]}
                          value={wb[vKey] ?? ""}
                          checked={wbChecked}
                          onChange={(value) => setWbGap(vKey, value)}
                        />
                        <em className="cv-wb-fixed">{row.verbSuffix}</em>
                      </span>
                    ) : (
                      <GapCell
                        id={vKey}
                        answers={[row.verb]}
                        value={wb[vKey] ?? ""}
                        checked={wbChecked}
                        onChange={(value) => setWbGap(vKey, value)}
                      />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {wbShow && (
          <ul className="cv-list">
            <li className="cv-feedback" data-tone="ok">
              agriculture → agricultural → agriculturally
            </li>
            <li className="cv-feedback" data-tone="ok">
              ecology → ecological → ecologically
            </li>
            <li className="cv-feedback" data-tone="ok">
              evolution → evolutionary → evolve
            </li>
            <li className="cv-feedback" data-tone="ok">
              extinction → extinct → become extinct
            </li>
            <li className="cv-feedback" data-tone="ok">
              nature → natural → naturally
            </li>
            <li className="cv-feedback" data-tone="ok">
              genetics / genes → genetic → genetically
            </li>
          </ul>
        )}
        <ExerciseActions
          letter="2.4"
          checked={wbChecked}
          show={wbShow}
          onToggleCheck={() => setWbChecked((value) => !value)}
          onToggleShow={() => setWbShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3</span>
          <span className="cv-instruction">
            Improve the text by replacing the words in italics with a suitable word or phrase from
            this unit.
          </span>
        </h2>
        <div className="cv-essay">{essayParagraphs}</div>
        <ol className="cv-essay-answers">
          {UNIT_9_EX_3.map((item) => {
            const value = essay[item.id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={`ans-${item.id}`}>
                <span className="cv-essay-ans-num">{item.id}</span>
                <input
                  className="cv-gap"
                  aria-label={`Replacement ${item.id}`}
                  value={value}
                  data-result={essayChecked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(event) => {
                    setEssayChecked(false);
                    setEssay((current) => ({ ...current, [item.id]: event.target.value }));
                  }}
                />
                {essayShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="3"
          checked={essayChecked}
          show={essayShow}
          onToggleCheck={() => setEssayChecked((value) => !value)}
          onToggleShow={() => setEssayShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4</span>
          <TrackAudio track="9b" />
          <span className="cv-instruction">
            PRONUNCIATION Each of the words in the box below has a weak sound (ə) or schwa, e.g.{" "}
            <em>about</em>. Underline the schwa in each word, then listen and check your answers.
            Practise saying the words. There may be more than one schwa in each word.
          </span>
        </h2>
        <p className="cv-muted-hint cv-schwa-hint">Click a letter to underline / clear it.</p>
        <div className="cv-word-box cv-schwa-box" role="list" aria-label="Schwa practice words">
          {UNIT_9_SCHWA.map((item) => {
            const picked = schwaPick[item.word] ?? [];
            const ok = schwaMatches(item.word, item.schwa);
            const result =
              schwaChecked && picked.length > 0
                ? ok
                  ? ("correct" as const)
                  : ("wrong" as const)
                : undefined;
            return (
              <div key={item.word} className="cv-schwa-word" role="listitem" data-result={result}>
                <span className="cv-schwa-letters" role="group" aria-label={item.word}>
                  {item.word.split("").map((letter, index) => {
                    const on = picked.includes(index);
                    return (
                      <button
                        key={`${item.word}-${index}`}
                        type="button"
                        className="cv-schwa-letter"
                        aria-pressed={on}
                        aria-label={`${letter} in ${item.word}`}
                        data-on={on ? "true" : undefined}
                        onClick={() => toggleSchwaLetter(item.word, index)}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </span>
              </div>
            );
          })}
        </div>
        {schwaShow && (
          <ul className="cv-list cv-schwa-key">
            {UNIT_9_SCHWA.map((item) => (
              <li key={`key-${item.word}`} className="cv-feedback" data-tone="ok">
                {renderSchwaWord(item.word, item.schwa, "ok")}
              </li>
            ))}
          </ul>
        )}
        <ExerciseActions
          letter="4"
          checked={schwaChecked}
          show={schwaShow}
          onToggleCheck={() => setSchwaChecked((value) => !value)}
          onToggleShow={() => setSchwaShow((value) => !value)}
        />
      </div>
    </section>
  );
}
