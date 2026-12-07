"use client";

import { useMemo, useState, type ReactNode } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U21 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { ChoiceCollocationsFigure } from "./exercise-figure";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_21_EX_1_1_TYPE_OPTIONS,
  UNIT_21_EX_1_1_WHEN_OPTIONS,
  UNIT_21_EX_1_1_WHICH_TRUE_OPTIONS,
  UNIT_21_EX_1_2_CHOICES,
  UNIT_21_EX_1_2_ITEMS,
  UNIT_21_EX_1_2_MEANINGS,
  UNIT_21_EX_1_3,
  UNIT_21_EX_1_4,
  UNIT_21_EX_1_4_VERBS,
  UNIT_21_EX_1_5,
  UNIT_21_EX_1_5_BANK,
  UNIT_21_EX_1_6_ITEMS,
  UNIT_21_EX_1_6_MEANINGS,
  UNIT_21_EX_1_7_TABLE,
  UNIT_21_EX_1_7_WORD_CHOICES,
  UNIT_21_EX_1_7_WORDS,
  UNIT_21_STUDY_TIP_1_1,
  type Unit21TextPart,
} from "./unit-21-content";

function renderParts(parts: readonly Unit21TextPart[]): ReactNode {
  return parts.map((part, index) =>
    part.bold ? <strong key={index}>{part.text}</strong> : <span key={index}>{part.text}</span>,
  );
}

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matchesLoose(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => {
    const a = norm(answer);
    if (n === a) return true;
    // Allow "develop / evolve" vs "develop, evolve" and swapped order for short lists.
    const split = (s: string) =>
      s
        .split(/[,+/]| and /g)
        .map((part) => part.trim())
        .filter(Boolean)
        .sort()
        .join("|");
    return split(n) === split(a);
  });
}

/** Unit 21 · Using a dictionary (book page 110–111). */
export function Unit21UsingDictionary() {
  const [dictQ, setDictQ] = useCvPersistedState<Record<string, string>>(
    "unit-21-using-a-dictionary:1.1",
    {},
  );

  const [dictShow, setDictShow] = useState(false);

  const [match12, setMatch12] = useCvPersistedState<Record<string, string>>(
    "unit-21-using-a-dictionary:1.2",
    {},
  );
  const [match12Checked, setMatch12Checked] = useState(false);
  const [match12Show, setMatch12Show] = useState(false);

  const [orgAnswers, setOrgAnswers] = useCvPersistedState<Record<string, string>>(
    "unit-21-using-a-dictionary:1.3",
    {},
  );
  const [orgShow, setOrgShow] = useState(false);

  // 1.4 — dictionary lookup (evolve / exist / develop / swerve).
  const [m14, setM14] = useCvPersistedState<Record<string, string>>(
    "unit-21-using-a-dictionary:1.4",
    {},
  );
  const [m14Checked, setM14Checked] = useState(false);
  const [m14Show, setM14Show] = useState(false);

  // 1.5 — dictionary abbreviations + word from the box.
  const [m15, setM15] = useCvPersistedState<Record<string, string>>(
    "unit-21-using-a-dictionary:1.5",
    {},
  );
  const [m15Checked, setM15Checked] = useState(false);
  const [m15Show, setM15Show] = useState(false);

  // 1.6 — two meanings per word.
  const [m16, setM16] = useCvPersistedState<Record<string, { a: string; b: string }>>(
    "unit-21-using-a-dictionary:1.6",
    {},
  );
  const [m16Checked, setM16Checked] = useState(false);
  const [m16Show, setM16Show] = useState(false);

  // 1.7 — write each word under its phonetic symbol (keyed by IPA).
  const [m17, setM17] = useCvPersistedState<Record<string, string>>(
    "unit-21-using-a-dictionary:1.7-table",
    {},
  );
  const [m17Checked, setM17Checked] = useState(false);
  const [m17Show, setM17Show] = useState(false);

  const yesNoChoices = useMemo(() => ["Yes", "No"] as const, []);

  const renderDictQuestion = ({
    id,
    label,
    options,
  }: {
    id: string;
    label: string;
    options: readonly string[];
  }) => {
    const value = dictQ[id] ?? "";
    return (
      <li>
        <span className="cv-body">
          {label}{" "}
          <select
            className="cv-gap"
            aria-label={`1.1 ${id}`}
            value={value}
            onChange={(event) => setDictQ((current) => ({ ...current, [id]: event.target.value }))}
          >
            <option value="">—</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </span>
      </li>
    );
  };

  return (
    <section id={CV_U21.usingDictionary} className="chapter">
      <p className="lead">
        <span className="cv-wash">{/* Book heading */}Using a dictionary</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">Answer these questions about your dictionary.</span>
        </h2>
        <ol className="cv-list">
          {renderDictQuestion({
            id: "type",
            label: "What type of dictionary do you have?",
            options: UNIT_21_EX_1_1_TYPE_OPTIONS,
          })}
          {renderDictQuestion({
            id: "when",
            label: "When do you use it?",
            options: UNIT_21_EX_1_1_WHEN_OPTIONS,
          })}
          {renderDictQuestion({
            id: "which",
            label: "Which of the following is true for you?",
            options: UNIT_21_EX_1_1_WHICH_TRUE_OPTIONS,
          })}
        </ol>
        <div className="cv-note cv-u21-study-tip" data-kind="tip">
          <p className="cv-note-title">Study tip</p>
          <p className="cv-body">{UNIT_21_STUDY_TIP_1_1}</p>
        </div>
        <ExerciseActions
          letter="1.1"
          checked={false}
          show={dictShow}
          hideCheck
          onToggleCheck={() => undefined}
          onToggleShow={() => setDictShow((value) => !value)}
        />
        {dictShow ? (
          <p className="cv-feedback" data-tone="ok">
            Self-check — use your own dictionary.
          </p>
        ) : null}
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <span className="cv-instruction">
            The words in column <strong>A</strong> are all related to dictionaries. Match the words
            to the correct meaning in column <strong>B</strong>.
          </span>
        </h2>
        <div className="cv-match-cols cv-u21-12-match">
          <div className="cv-match-col">
            <p className="cv-match-heading">A</p>
            <ol className="cv-list">
              {UNIT_21_EX_1_2_ITEMS.map((item) => {
                const value = match12Show ? item.answers[0]! : (match12[item.id] ?? "");
                const ok = matchesLoose(value, item.answers);
                return (
                  <li key={item.id}>
                    <span className="cv-body cv-u21-12-row">
                      <span className="cv-u21-12-word">{item.prompt}</span>
                      <ChoiceGap
                        aria-label={`1.2 ${item.prompt}`}
                        value={value}
                        choices={UNIT_21_EX_1_2_CHOICES}
                        result={
                          match12Show
                            ? "correct"
                            : match12Checked
                              ? ok
                                ? "correct"
                                : "wrong"
                              : undefined
                        }
                        onChange={(next) => {
                          setMatch12Checked(false);
                          setMatch12((current) => ({ ...current, [item.id]: next }));
                        }}
                      />
                    </span>
                    {match12Show ? (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers[0]}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="cv-match-col">
            <p className="cv-match-heading">B</p>
            <ol className="cv-list cv-defs" type="A" aria-label="Column B">
              {UNIT_21_EX_1_2_MEANINGS.map((meaning) => (
                <li key={meaning.id}>
                  <span className="cv-body">{meaning.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <ExerciseActions
          letter="1.2"
          checked={match12Checked}
          show={match12Show}
          onToggleCheck={() => setMatch12Checked((value) => !value)}
          onToggleShow={() => setMatch12Show((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <span className="cv-instruction">
            Do you know how your dictionary is <strong>organised</strong>?
          </span>
        </h2>
        <ol className="cv-list cv-u21-13">
          {UNIT_21_EX_1_3.map((item) => {
            const bullets = "bullets" in item ? item.bullets : undefined;
            if (bullets) {
              return (
                <li key={item.id}>
                  <p className="cv-body cv-u21-13-stem">{renderParts(item.parts)}</p>
                  <ul className="cv-u21-13-bullets">
                    {bullets.map((bullet) => {
                      const key = `${item.id}:${bullet}`;
                      const value = orgAnswers[key] ?? "";
                      return (
                        <li key={bullet}>
                          <span className="cv-body">
                            {bullet}{" "}
                            <ChoiceGap
                              aria-label={`1.3 ${bullet}`}
                              value={value}
                              choices={yesNoChoices as unknown as string[]}
                              onChange={(next) =>
                                setOrgAnswers((current) => ({ ...current, [key]: next }))
                              }
                            />
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            }
            const value = orgAnswers[item.id] ?? "";
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {renderParts(item.parts)}{" "}
                  <ChoiceGap
                    aria-label={`1.3 question ${item.id}`}
                    value={value}
                    choices={yesNoChoices as unknown as string[]}
                    onChange={(next) =>
                      setOrgAnswers((current) => ({ ...current, [item.id]: next }))
                    }
                  />
                </span>
              </li>
            );
          })}
        </ol>
        <div className="cv-note cv-u21-study-tip" data-kind="tip">
          <p className="cv-note-title">Study tip</p>
          <p className="cv-body">
            If you look up a verb in your dictionary, you should see the following in brackets after
            it: <em>vt</em> or <em>vi</em> (sometimes simply <em>t</em> or <em>i</em>). This tells
            you whether the verb is <em>transitive</em> or <em>intransitive</em>. A transitive verb
            needs, or can have, an object, e.g. <em>put</em>: I <strong>put</strong> the vase on the
            table. <em>Put</em> is transitive because it must have an object (the vase).{" "}
            <s className="cv-strike">NOT I put on the table.</s>
          </p>
          <p className="cv-body">
            An <em>intransitive</em> verb does not need, or cannot have, an object, e.g.{" "}
            <em>rise</em>: The sun <strong>rises</strong> every morning. <em>Rise</em> is
            intransitive because it has no object.{" "}
            <s className="cv-strike">NOT I rise the table.</s> Some verbs can be transitive or
            intransitive, e.g. <em>carry</em>: I <strong>carried</strong> the table to another room.
            (Transitive, the object = <em>the table</em>.); His voice <strong>carried</strong> across
            the room. (Intransitive, his voice didn&apos;t carry anything.)
          </p>
        </div>
        <ExerciseActions
          letter="1.3"
          checked={false}
          show={orgShow}
          hideCheck
          onToggleCheck={() => undefined}
          onToggleShow={() => setOrgShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-instruction">
            Look up the words{" "}
            {UNIT_21_EX_1_4_VERBS.map((word, index) => (
              <span key={word}>
                {index === UNIT_21_EX_1_4_VERBS.length - 1 ? " and " : index > 0 ? ", " : null}
                <em>{word}</em>
              </span>
            ))}{" "}
            in your dictionary and then answer these questions.
          </span>
        </h2>
        <ol className="cv-list cv-u21-14">
          {UNIT_21_EX_1_4.map((item) => {
            if (item.kind === "abc") {
              return (
                <li key={item.id}>
                  <p className="cv-body cv-u21-14-stem">{item.prompt}</p>
                  <ul className="cv-u21-14-abc">
                    {item.parts.map((part) => {
                      const typed = m14[part.id] ?? "";
                      const shown = m14Show ? part.answers[0]! : typed;
                      const ok = matchesLoose(shown, part.answers);
                      return (
                        <li key={part.id}>
                          <span className="cv-body">
                            <strong>{part.label}</strong> {part.prompt}{" "}
                            <input
                              className="cv-exam-gap cv-exam-gap-md"
                              value={shown}
                              data-result={
                                m14Checked && shown ? (ok ? "correct" : "wrong") : undefined
                              }
                              autoComplete="off"
                              spellCheck={false}
                              aria-label={`1.4 ${part.label} ${part.prompt}`}
                              onChange={(event) => {
                                setM14Checked(false);
                                setM14((current) => ({
                                  ...current,
                                  [part.id]: event.target.value,
                                }));
                              }}
                            />
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  {m14Show ? (
                    <p className="cv-feedback" data-tone="ok">
                      Answer:{" "}
                      {item.parts.map((part) => `${part.label} ${part.answers[0]}`).join("; ")}
                    </p>
                  ) : null}
                </li>
              );
            }

            if (item.kind === "choice") {
              const typed = m14[item.id] ?? "";
              const shown = m14Show ? item.answers[0]! : typed;
              const ok = matchesLoose(shown, item.answers);
              return (
                <li key={item.id}>
                  <span className="cv-body">
                    Does the verb <em>{item.italicWord}</em> rhyme with{" "}
                    <ChoiceGap
                      aria-label={`1.4 question ${item.id}`}
                      value={shown}
                      choices={[...item.choices]}
                      result={m14Checked && shown ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setM14Checked(false);
                        setM14((current) => ({ ...current, [item.id]: next }));
                      }}
                    />
                  </span>
                  {m14Show ? (
                    <p className="cv-feedback" data-tone="ok">
                      Answer: {item.answers[0]}
                    </p>
                  ) : null}
                </li>
              );
            }

            const typed = m14[item.id] ?? "";
            const shown = m14Show ? item.answers[0]! : typed;
            const ok = matchesLoose(shown, item.answers);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <input
                    className="cv-exam-gap cv-exam-gap-lg cv-u21-14-gap"
                    value={shown}
                    data-result={m14Checked && shown ? (ok ? "correct" : "wrong") : undefined}
                    autoComplete="off"
                    spellCheck={false}
                    aria-label={`1.4 question ${item.id}`}
                    onChange={(event) => {
                      setM14Checked(false);
                      setM14((current) => ({ ...current, [item.id]: event.target.value }));
                    }}
                  />
                </span>
                {m14Show ? (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.4"
          checked={m14Checked}
          show={m14Show}
          onToggleCheck={() => setM14Checked((value) => !value)}
          onToggleShow={() => setM14Show((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.5</span>
          <span className="cv-instruction">
            <strong>Abbreviations</strong> are often used in a dictionary to give you information
            about words.{" "}
            <strong>
              What do the following abbreviations stand for? Choose a word from the box
            </strong>{" "}
            that you might find these abbreviations next to.
          </span>
        </h2>

        <div className="cv-u21-15">
          <ol className="cv-list cv-u21-15-list">
            {UNIT_21_EX_1_5.map((item) => {
              const isExample = "example" in item && item.example;
              const typed = m15[item.id] ?? "";
              const shown = isExample ? item.example! : m15Show ? item.answers[0]! : typed;
              const ok = matchesLoose(shown, item.answers);
              return (
                <li key={item.id}>
                  <span className="cv-body cv-u21-15-row">
                    <strong className="cv-u21-15-abbr">{item.abbr}</strong>{" "}
                    {isExample ? (
                      <span className="cv-exam-example">{item.example}</span>
                    ) : (
                      <input
                        className="cv-exam-gap cv-exam-gap-lg cv-u21-15-gap"
                        value={shown}
                        data-result={m15Checked && shown ? (ok ? "correct" : "wrong") : undefined}
                        autoComplete="off"
                        spellCheck={false}
                        aria-label={`1.5 ${item.abbr}`}
                        placeholder="= … : …"
                        onChange={(event) => {
                          setM15Checked(false);
                          setM15((current) => ({ ...current, [item.id]: event.target.value }));
                        }}
                      />
                    )}
                  </span>
                  {m15Show && !isExample ? (
                    <p className="cv-feedback" data-tone="ok">
                      Answer: {item.answers[0]}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ol>
          <div className="cv-word-box cv-u21-15-bank" role="list" aria-label="Word box">
            {UNIT_21_EX_1_5_BANK.map((word) => (
              <span key={word} className="cv-word-box-item" role="listitem">
                {word}
              </span>
            ))}
          </div>
        </div>

        <ExerciseActions
          letter="1.5"
          checked={m15Checked}
          show={m15Show}
          onToggleCheck={() => setM15Checked((value) => !value)}
          onToggleShow={() => setM15Show((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.6</span>
          <span className="cv-instruction">
            Some words can have more than one meaning so don&apos;t assume the first reference you
            find is the meaning you are looking for. Match the words in column A to two possible
            meanings in column B. Use a dictionary to help you if necessary.
          </span>
        </h2>

        <div className="cv-match-cols cv-u21-16">
          <div className="cv-match-col">
            <p className="cv-match-heading">A</p>
            <ul className="cv-list cv-u21-16-words">
              {UNIT_21_EX_1_6_ITEMS.map((item) => {
                const isExample = "example" in item && item.example;
                const value = m16[item.id] ?? { a: "", b: "" };
                const correct = item.answers;
                const correctSet = new Set(correct.map((x) => norm(x)));

                const shownA = isExample || m16Show ? correct[0]! : value.a;
                const shownB = isExample || m16Show ? correct[1]! : value.b;
                const normA = norm(shownA);
                const normB = norm(shownB);
                const distinct = Boolean(normA && normB && normA !== normB);
                const okOverall =
                  distinct && correctSet.has(normA) && correctSet.has(normB);

                return (
                  <li key={item.id}>
                    <div className="cv-u21-16-row">
                      <span className="cv-body cv-u21-16-word">{item.prompt}</span>
                      <span className="cv-u21-16-gaps">
                        {isExample ? (
                          <>
                            <span className="cv-exam-example">{correct[0]}</span>
                            <span className="cv-exam-example">{correct[1]}</span>
                          </>
                        ) : (
                          <>
                            <ChoiceGap
                              aria-label={`1.6 ${item.id} meaning 1`}
                              value={shownA}
                              choices={[...UNIT_21_EX_1_6_MEANINGS]}
                              result={
                                m16Checked && shownA && shownB
                                  ? okOverall
                                    ? "correct"
                                    : "wrong"
                                  : undefined
                              }
                              onChange={(next) => {
                                setM16Checked(false);
                                setM16((current) => {
                                  const cur = current[item.id] ?? { a: "", b: "" };
                                  return { ...current, [item.id]: { ...cur, a: next } };
                                });
                              }}
                            />
                            <ChoiceGap
                              aria-label={`1.6 ${item.id} meaning 2`}
                              value={shownB}
                              choices={[...UNIT_21_EX_1_6_MEANINGS]}
                              result={
                                m16Checked && shownA && shownB
                                  ? okOverall
                                    ? "correct"
                                    : "wrong"
                                  : undefined
                              }
                              onChange={(next) => {
                                setM16Checked(false);
                                setM16((current) => {
                                  const cur = current[item.id] ?? { a: "", b: "" };
                                  return { ...current, [item.id]: { ...cur, b: next } };
                                });
                              }}
                            />
                          </>
                        )}
                      </span>
                    </div>
                    {m16Show && !isExample ? (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {correct.join(" + ")}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="cv-match-col">
            <p className="cv-match-heading">B</p>
            <ul className="cv-list cv-u21-16-meanings">
              {UNIT_21_EX_1_6_MEANINGS.map((meaning) => {
                // Book draws lines from chink → these two meanings.
                const exampleHit = UNIT_21_EX_1_6_ITEMS.some(
                  (item) =>
                    "example" in item &&
                    item.example &&
                    item.answers.some((answer) => norm(answer) === norm(meaning)),
                );
                return (
                  <li key={meaning} data-example={exampleHit ? "true" : undefined}>
                    <span className="cv-body">{meaning}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <ExerciseActions
          letter="1.6"
          checked={m16Checked}
          show={m16Show}
          onToggleCheck={() => setM16Checked((value) => !value)}
          onToggleShow={() => setM16Show((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.7</span>
          <TrackAudio track="21" />
          <span className="cv-instruction">
            A dictionary can also help you to pronounce words correctly using phonetic symbols.
            Listen to the recording and then match the vowel sounds that are underlined with the
            correct phonetic symbol.
          </span>
        </h2>

        <div className="cv-word-box cv-u21-17-strip" aria-label="Underlined vowel sounds">
          {UNIT_21_EX_1_7_WORDS.map((word) => (
            <span key={word.id} className="cv-word-box-item">
              {word.before}
              <u className="cv-ul">{word.mark}</u>
              {word.after}
            </span>
          ))}
        </div>

        <p className="cv-u21-17-heading">Phonetic symbols</p>
        <div className="cv-u21-17-table" role="table" aria-label="Phonetic symbols">
          {UNIT_21_EX_1_7_TABLE.map((cell) => {
            const isExample = "example" in cell && cell.example;
            const typed = m17[cell.symbol] ?? "";
            const shown = isExample || m17Show ? cell.answer : typed;
            const ok = norm(shown) === norm(cell.answer);
            return (
              <div key={cell.symbol} className="cv-u21-17-cell" role="cell">
                <span className="cv-ipa cv-u21-17-symbol">{cell.symbol}</span>
                <span className="cv-u21-17-dot" aria-hidden="true">
                  ·
                </span>
                {isExample ? (
                  <span className="cv-exam-example">{cell.answer}</span>
                ) : (
                  <span className="cv-u21-17-gap">
                    <ChoiceGap
                      aria-label={`Word for ${cell.symbol}`}
                      value={shown}
                      choices={[...UNIT_21_EX_1_7_WORD_CHOICES]}
                      result={m17Checked && shown ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setM17Checked(false);
                        setM17((current) => ({ ...current, [cell.symbol]: next }));
                      }}
                    />
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <ExerciseActions
          letter="1.7"
          checked={m17Checked}
          show={m17Show}
          onToggleCheck={() => setM17Checked((value) => !value)}
          onToggleShow={() => setM17Show((value) => !value)}
        />

        <div className="cv-note cv-u21-study-tip" data-kind="tip">
          <p className="cv-note-title">Study tip</p>
          <p className="cv-body">
            A good dictionary will also tell you which other words can or need to be used with the
            word you are checking. This is called <em>collocation</em>. Collocation will help you to
            use new words accurately in a sentence. When you look up a new word in your dictionary,
            make a note of the words that collocate with it. The example sentences can help with
            this.
          </p>
          <p className="cv-body">
            Study the following extract from the <em>Cambridge Advanced Learner&apos;s Dictionary</em>
            . You will see that the word <em>choice</em> can be used in several different ways and
            have a variety of collocations.
          </p>
          <ChoiceCollocationsFigure />
        </div>
      </div>
    </section>
  );
}
