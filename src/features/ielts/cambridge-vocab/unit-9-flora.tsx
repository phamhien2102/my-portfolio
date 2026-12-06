"use client";

import { useState, type DragEvent } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U9 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { FloraFaunaFigure, MeerkatFigure } from "./exercise-figure";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_9_CLASSIFY,
  UNIT_9_CLASSIFY_CHOICES,
  UNIT_9_EX_1_1,
  UNIT_9_EX_1_3,
  UNIT_9_EX_1_3_BANK,
  UNIT_9_MEERKAT_DIET,
  UNIT_9_MEERKAT_HABITAT,
  UNIT_9_SKIN_WORDS,
} from "./unit-9-content";

type SortColumn = (typeof UNIT_9_CLASSIFY_CHOICES)[number];
type DropZone = SortColumn | "pool";

const DRAG_MIME = "application/x-cv-u9-word";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

function MeerkatGap({
  n,
  value,
  answers,
  checked,
  onChange,
}: {
  n: number;
  value: string;
  answers: readonly string[];
  checked: boolean;
  onChange: (next: string) => void;
}) {
  const ok = matches(value, answers);
  return (
    <span className="cv-exam-slot">
      <span className="cv-exam-num">({n})</span>
      <input
        className="cv-exam-gap cv-exam-gap-md"
        value={value}
        data-result={checked ? (ok ? "correct" : "wrong") : undefined}
        autoComplete="off"
        spellCheck={false}
        aria-label={`Gap ${n}`}
        onChange={(event) => onChange(event.target.value)}
      />
    </span>
  );
}

/** Unit 9 · Flora and fauna (book §1.1–1.4). */
export function Unit9Flora() {
  const [notes, setNotes] = useCvPersistedState<Record<string, string>>("unit-9-flora:notes", {});
  const [group, setGroup] = useCvPersistedState<Record<string, string>>("unit-9-flora:group", {});
  const [groupChecked, setGroupChecked] = useState(false);
  const [groupShow, setGroupShow] = useState(false);
  const [dragWord, setDragWord] = useState<string | null>(null);
  const [dropOver, setDropOver] = useState<DropZone | null>(null);
  const [pickedWord, setPickedWord] = useState<string | null>(null);

  const placeWord = (word: string, column: SortColumn) => {
    setGroupChecked(false);
    setGroup((current) => ({ ...current, [word]: column }));
    setPickedWord(null);
  };

  const clearWord = (word: string) => {
    setGroupChecked(false);
    setGroup((current) => {
      const next = { ...current };
      delete next[word];
      return next;
    });
    setPickedWord(null);
  };

  const onChipDragStart = (event: DragEvent<HTMLButtonElement>, word: string) => {
    event.dataTransfer.setData(DRAG_MIME, word);
    event.dataTransfer.setData("text/plain", word);
    event.dataTransfer.effectAllowed = "move";
    setDragWord(word);
    setPickedWord(null);
  };

  const onChipDragEnd = () => {
    setDragWord(null);
    setDropOver(null);
  };

  const allowDrop = (event: DragEvent, zone: DropZone) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (dropOver !== zone) setDropOver(zone);
  };

  const onZoneDrop = (event: DragEvent, zone: DropZone) => {
    event.preventDefault();
    const word = event.dataTransfer.getData(DRAG_MIME) || event.dataTransfer.getData("text/plain");
    setDropOver(null);
    setDragWord(null);
    if (!word) return;
    if (zone === "pool") clearWord(word);
    else placeWord(word, zone);
  };

  const onZoneClick = (zone: DropZone) => {
    if (!pickedWord) return;
    if (zone === "pool") clearWord(pickedWord);
    else placeWord(pickedWord, zone);
  };

  const renderPlacedChip = (side: SortColumn, word: string, ok: boolean) => (
    <button
      key={`${side}-${word}`}
      type="button"
      className="cv-u9-sort-chip"
      draggable
      data-placed="true"
      data-dragging={dragWord === word ? "true" : undefined}
      data-picked={pickedWord === word ? "true" : undefined}
      data-result={groupChecked ? (ok ? "correct" : "wrong") : undefined}
      aria-label={`${word}, ${side}. Drag to move, or click to pick up`}
      onDragStart={(event) => onChipDragStart(event, word)}
      onDragEnd={onChipDragEnd}
      onClick={(event) => {
        event.stopPropagation();
        setPickedWord((current) => (current === word ? null : word));
      }}
    >
      {word}
    </button>
  );

  const renderSortCol = (column: SortColumn) => (
    <div
      className="cv-u9-sort-col"
      data-over={dropOver === column ? "true" : undefined}
      onDragOver={(event) => allowDrop(event, column)}
      onDragLeave={() => setDropOver((current) => (current === column ? null : current))}
      onDrop={(event) => onZoneDrop(event, column)}
      onClick={() => onZoneClick(column)}
    >
      <p className="cv-u9-sort-head">
        <em>{column}</em>
      </p>
      <div className="cv-u9-sort-body">
        {UNIT_9_CLASSIFY.filter((item) => (group[item.word] ?? "") === column).map((item) =>
          renderPlacedChip(column, item.word, matches(group[item.word] ?? "", item.answers)),
        )}
      </div>
    </div>
  );
  const [skin, setSkin] = useCvPersistedState("unit-9-flora:skin", "");
  const [skinChecked, setSkinChecked] = useState(false);
  const [skinShow, setSkinShow] = useState(false);
  const [comp, setComp] = useCvPersistedState<Record<string, string>>("unit-9-flora:comp", {});
  const [compChecked, setCompChecked] = useState(false);
  const [compShow, setCompShow] = useState(false);
  const [meer, setMeer] = useCvPersistedState<Record<string, string>>("unit-9-flora:meer", {});
  const [meerChecked, setMeerChecked] = useState(false);
  const [meerShow, setMeerShow] = useState(false);

  const setMeerGap = (id: string, value: string) => {
    setMeerChecked(false);
    setMeer((current) => ({ ...current, [id]: value }));
  };

  const skinOk = (() => {
    const parts = skin
      .split(/[,;/]+|\s+and\s+/i)
      .map((part) => norm(part))
      .filter(Boolean);
    if (parts.length !== UNIT_9_SKIN_WORDS.length) return false;
    const needed = new Set(UNIT_9_SKIN_WORDS.map((word) => norm(word)));
    return parts.every((part) => needed.has(part)) && new Set(parts).size === needed.size;
  })();

  return (
    <section id={CV_U9.flora} className="chapter">
      <p className="lead">
        <span className="cv-wash">Flora and fauna</span>
      </p>

      {/* Book: 1.1 prompts left; flora/fauna collage right. */}
      <div className="cv-spread cv-u9-flora-opener">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">
                How many plants and animals do you know? Can you name:
              </span>
            </h2>
            <ul className="cv-u9-name-grid">
              {UNIT_9_EX_1_1.map((item) => (
                <li key={item.id}>
                  <span className="cv-u9-name-letter" aria-hidden>
                    {item.id}
                  </span>
                  <div className="cv-u9-name-body">
                    <span className="cv-body">{item.prompt}</span>
                    <input
                      className="cv-gap cv-u9-name-gap"
                      aria-label={`Your answers for ${item.id}`}
                      placeholder="…"
                      value={notes[item.id] ?? ""}
                      onChange={(event) =>
                        setNotes((current) => ({ ...current, [item.id]: event.target.value }))
                      }
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="cv-muted-hint">Self-check — answers vary.</p>
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Flora and fauna illustration">
          <FloraFaunaFigure />
        </aside>
      </div>

      {/* Book: Animals | Plants columns left; Error warning right. */}
      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <span className="cv-instruction">
            Are these words associated with plants or animals? Put the words into the correct
            column. Which word can go in both columns?
          </span>
        </h2>

        <div className="cv-spread cv-spread-note cv-u9-12-spread">
          <div className="cv-spread-main">
            <p className="cv-u9-sort-hint">
              Drag words into <em>Animals</em>, <em>Plants</em>, or <em>Both</em>. On touch: tap a
              word, then tap a column. Drop back on the word strip to remove.
            </p>

            <div
              className="cv-u9-sort-pool"
              role="list"
              aria-label="Words to sort"
              data-over={dropOver === "pool" ? "true" : undefined}
              onDragOver={(event) => allowDrop(event, "pool")}
              onDragLeave={() => setDropOver((current) => (current === "pool" ? null : current))}
              onDrop={(event) => onZoneDrop(event, "pool")}
              onClick={() => onZoneClick("pool")}
            >
              {UNIT_9_CLASSIFY.filter((item) => !(group[item.word] ?? "")).map((item) => (
                <button
                  key={item.word}
                  type="button"
                  className="cv-u9-sort-chip"
                  role="listitem"
                  draggable
                  data-dragging={dragWord === item.word ? "true" : undefined}
                  data-picked={pickedWord === item.word ? "true" : undefined}
                  aria-label={`${item.word}. Drag into a column, or tap then tap a column`}
                  onDragStart={(event) => onChipDragStart(event, item.word)}
                  onDragEnd={onChipDragEnd}
                  onClick={(event) => {
                    event.stopPropagation();
                    setPickedWord((current) => (current === item.word ? null : item.word));
                  }}
                >
                  {item.word}
                </button>
              ))}
              {UNIT_9_CLASSIFY.every((item) => group[item.word]) ? (
                <span className="cv-u9-sort-empty">All words placed — drop here to remove</span>
              ) : null}
            </div>

            <div className="cv-u9-sort-table" aria-label="Animals, Plants, and Both columns">
              {renderSortCol("Animals")}
              {renderSortCol("Plants")}
              {renderSortCol("Both")}
            </div>

            {groupShow && (
              <ul className="cv-list">
                <li className="cv-feedback" data-tone="ok">
                  Animals: beak, claw, coat, fauna, feathers, fur, hide, horn, paw, predator,
                  scales, trunk
                </li>
                <li className="cv-feedback" data-tone="ok">
                  Plants: branch, flora, petal, root, thorn, twig, trunk, vegetation
                </li>
                <li className="cv-feedback" data-tone="ok">
                  Both: trunk
                </li>
              </ul>
            )}
            <ExerciseActions
              letter="1.2"
              checked={groupChecked}
              show={groupShow}
              onToggleCheck={() => setGroupChecked((value) => !value)}
              onToggleShow={() => setGroupShow((value) => !value)}
            />

            <p className="cv-q-line cv-u9-skin-q">
              Which five words in the animal column are connected to their skin or covering?
            </p>
            <input
              className="cv-gap cv-u9-skin-gap"
              aria-label="Skin or covering words"
              placeholder="coat, feathers, fur, hide, scales"
              value={skin}
              data-result={skinChecked ? (skinOk ? "correct" : "wrong") : undefined}
              onChange={(event) => {
                setSkinChecked(false);
                setSkin(event.target.value);
              }}
            />
            {skinShow && (
              <p className="cv-feedback" data-tone="ok">
                Answer: {UNIT_9_SKIN_WORDS.join(", ")}
              </p>
            )}
            <ExerciseActions
              letter="1.2b"
              checked={skinChecked}
              show={skinShow}
              onToggleCheck={() => setSkinChecked((value) => !value)}
              onToggleShow={() => setSkinShow((value) => !value)}
            />
          </div>

          <aside className="cv-spread-margin" aria-label="Error warning">
            <div className="cv-note" data-kind="error">
              <p className="cv-note-title">Error warning</p>
              <p className="cv-body">
                We say we must take care of <em>nature</em>. NOT{" "}
                <s className="cv-strike">
                  <em>We must take care of the nature</em>
                </s>
                . <em>Natural</em> is the adjective form:{" "}
                <em>
                  It is a <u className="cv-ul">natural</u> process
                </em>
                . NOT{" "}
                <s className="cv-strike">
                  <em>It is a nature process</em>
                </s>
                .
              </p>
            </div>
          </aside>
        </div>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <span className="cv-instruction">
            COMPOUND NOUNS Complete the sentences by adding one of these words animal, human,
            nature, natural.
          </span>
        </h2>
        <div className="cv-word-box" role="list" aria-label="Word box">
          {UNIT_9_EX_1_3_BANK.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>
        <ol className="cv-list">
          {UNIT_9_EX_1_3.map((item, index) => {
            const id = `u9-13-${index + 1}`;
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0] : (comp[id] ?? "");
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.before}
                  {isExample ? (
                    <span className="cv-exam-example">{item.answers[0]}</span>
                  ) : (
                    <ChoiceGap
                      aria-label={`Compound noun ${index + 1}`}
                      value={value}
                      choices={UNIT_9_EX_1_3_BANK}
                      result={compChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setCompChecked(false);
                        setComp((current) => ({ ...current, [id]: next }));
                      }}
                    />
                  )}
                  {item.after}
                </span>
                {compShow && !isExample && (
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
          checked={compChecked}
          show={compShow}
          onToggleCheck={() => setCompChecked((value) => !value)}
          onToggleShow={() => setCompShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <TrackAudio track="9a" />
          <span className="cv-instruction">
            Listen to a description of an animal called a meerkat and complete the table.
          </span>
        </h2>
        {/* Book: Habitat/Diet table left; meerkat photo right. */}
        <div className="cv-spread cv-u9-meerkat-spread">
          <div className="cv-spread-main">
            <table className="cv-table cv-u9-meerkat">
              <thead>
                <tr>
                  <th scope="col">Habitat</th>
                  <th scope="col">Diet</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <ul className="cv-u9-meerkat-list">
                      <li>
                        Found in South Africa in{" "}
                        <MeerkatGap
                          n={1}
                          value={meer.h1 ?? ""}
                          answers={UNIT_9_MEERKAT_HABITAT[0].answers}
                          checked={meerChecked}
                          onChange={(value) => setMeerGap("h1", value)}
                        />{" "}
                        areas.
                      </li>
                      <li>
                        Avoids woodland and thick{" "}
                        <MeerkatGap
                          n={2}
                          value={meer.h2 ?? ""}
                          answers={UNIT_9_MEERKAT_HABITAT[1].answers}
                          checked={meerChecked}
                          onChange={(value) => setMeerGap("h2", value)}
                        />
                        .
                      </li>
                      <li>
                        It sleeps in{" "}
                        <MeerkatGap
                          n={3}
                          value={meer.h3 ?? ""}
                          answers={UNIT_9_MEERKAT_HABITAT[2].answers}
                          checked={meerChecked}
                          onChange={(value) => setMeerGap("h3", value)}
                        />
                        .
                      </li>
                      <li>
                        If necessary, the meerkat will make a{" "}
                        <MeerkatGap
                          n={4}
                          value={meer.h4 ?? ""}
                          answers={UNIT_9_MEERKAT_HABITAT[3].answers}
                          checked={meerChecked}
                          onChange={(value) => setMeerGap("h4", value)}
                        />{" "}
                        between rocks.
                      </li>
                    </ul>
                  </td>
                  <td>
                    <ul className="cv-u9-meerkat-list">
                      <li>
                        Meerkats mostly eat{" "}
                        <MeerkatGap
                          n={5}
                          value={meer.d5 ?? ""}
                          answers={UNIT_9_MEERKAT_DIET[0].answers}
                          checked={meerChecked}
                          onChange={(value) => setMeerGap("d5", value)}
                        />
                        ,{" "}
                        <MeerkatGap
                          n={6}
                          value={meer.d6 ?? ""}
                          answers={UNIT_9_MEERKAT_DIET[1].answers}
                          checked={meerChecked}
                          onChange={(value) => setMeerGap("d6", value)}
                        />{" "}
                        and{" "}
                        <MeerkatGap
                          n={7}
                          value={meer.d7 ?? ""}
                          answers={UNIT_9_MEERKAT_DIET[2].answers}
                          checked={meerChecked}
                          onChange={(value) => setMeerGap("d7", value)}
                        />
                        .
                      </li>
                      <li>
                        They occasionally eat small rodents and the{" "}
                        <MeerkatGap
                          n={8}
                          value={meer.d8 ?? ""}
                          answers={UNIT_9_MEERKAT_DIET[3].answers}
                          checked={meerChecked}
                          onChange={(value) => setMeerGap("d8", value)}
                        />{" "}
                        of certain plants.
                      </li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <aside className="cv-spread-margin" aria-label="Meerkat">
            <MeerkatFigure />
          </aside>
        </div>
        {meerShow && (
          <ul className="cv-list">
            <li className="cv-feedback" data-tone="ok">
              1 semi-arid · 2 vegetation · 3 burrows/dens · 4 den
            </li>
            <li className="cv-feedback" data-tone="ok">
              5–7 insects / spiders / snails (any order) · 8 roots
            </li>
          </ul>
        )}
        <ExerciseActions
          letter="1.4"
          checked={meerChecked}
          show={meerShow}
          onToggleCheck={() => setMeerChecked((value) => !value)}
          onToggleShow={() => setMeerShow((value) => !value)}
        />
      </div>
    </section>
  );
}
