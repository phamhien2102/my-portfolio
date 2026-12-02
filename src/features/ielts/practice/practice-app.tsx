"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/cn";

import { FlashcardsPanel } from "../components/flashcards-panel";
import { NotesPanel } from "../components/notes-panel";
import { useFlashcards, useNotes, type Note } from "../lib/study-store";
import {
  BookVolumeIcon,
  FlashcardsStackIcon,
  ListeningSkillIcon,
} from "../official/official-icons";
import {
  OFFICIAL_NOTE_LABELS,
  OFFICIAL_NOTE_ORDER,
  canOpenNote,
  useSyncOfficialNotes,
} from "../official/official-notes";
import { DictationWorkspace } from "./practice-dictation";
import { ShadowingWorkspace } from "./practice-shadowing";
import { usePracticePrefs, usePracticeProgress } from "./practice-store";
import { NotesBrushIcon, resolveTtsRate } from "./practice-ui";
import { PRACTICE_UNITS, findPracticeUnit, type PracticeMode } from "./practice-utils";

const PRACTICE_NOTE_LABELS: Record<string, string> = (() => {
  const out: Record<string, string> = { ...OFFICIAL_NOTE_LABELS };
  for (const u of PRACTICE_UNITS) {
    const key = `Practice · ${u.paperTitle} · Part ${u.partNumber}`;
    out[key] = `${u.paperTitle} · Part ${u.partNumber} (Drill)`;
  }
  return out;
})();

const PRACTICE_NOTE_ORDER: string[] = [
  ...PRACTICE_UNITS.map((u) => `Practice · ${u.paperTitle} · Part ${u.partNumber}`),
  ...OFFICIAL_NOTE_ORDER,
];

function canOpenPracticeNote(note: Pick<Note, "chapterId">): boolean {
  if (note.chapterId.startsWith("Practice · ")) return false;
  return canOpenNote(note);
}

/* ---- Main /ielts-hub/practice Studio App ---------------------------------------------- */

export function PracticeStudioApp({ fontClassName }: { fontClassName: string }) {
  const router = useRouter();
  const [prefs, setPrefs] = usePracticePrefs();
  const {
    map: progressMap,
    getUnit,
    toggleShadowedTurn,
    markDictatedTurn,
    recordClozeScore,
    setUnitHighlights,
    resetUnitProgress,
  } = usePracticeProgress();
  const notes = useNotes();
  const flashcards = useFlashcards();
  useSyncOfficialNotes();

  const [notesOpen, setNotesOpen] = useState(false);
  const [cardsOpen, setCardsOpen] = useState(false);
  const [browserOpen, setBrowserOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bookFilter, setBookFilter] = useState<string>("all");
  const [partFilter, setPartFilter] = useState<number | "all">("all");
  const [turnState, setTurnState] = useState({ unitId: "", turn: 0 });

  // Support deep links like /ielts-hub/practice?paper=ap4-test-1&part=2&mode=dictation cleanly after mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qPaper = params.get("paper");
    const qPart = Number(params.get("part"));
    const qMode = params.get("mode");

    if (!qPaper && !qPart && !qMode) return;
    setPrefs((prev) => {
      const validUnit = qPaper
        ? PRACTICE_UNITS.find(
            (u) =>
              u.paperSlug === qPaper && (qPart >= 1 && qPart <= 4 ? u.partNumber === qPart : true),
          )
        : undefined;
      return {
        ...prev,
        ...(validUnit
          ? { paperSlug: validUnit.paperSlug, partNumber: validUnit.partNumber }
          : qPart >= 1 && qPart <= 4
            ? { partNumber: qPart as 1 | 2 | 3 | 4 }
            : {}),
        ...(qMode === "shadowing" || qMode === "dictation" ? { mode: qMode } : {}),
      };
    });
  }, [setPrefs]);

  const unit = useMemo(
    () => findPracticeUnit(prefs.paperSlug, prefs.partNumber),
    [prefs.paperSlug, prefs.partNumber],
  );

  const unitProg = getUnit(unit.id);
  const activeTurn = turnState.unitId === unit.id ? turnState.turn : 0;
  const setActiveTurn = (turn: number) => setTurnState({ unitId: unit.id, turn });
  const ttsRate = resolveTtsRate(prefs.ttsRate);
  const setTtsRate = (rate: number) => setPrefs((prev) => ({ ...prev, ttsRate: rate }));

  const selectUnit = (paperSlug: string, partNumber: 1 | 2 | 3 | 4) => {
    setPrefs((prev) => ({ ...prev, paperSlug, partNumber }));
    setBrowserOpen(false);
  };

  const setMode = (mode: PracticeMode) => setPrefs((prev) => ({ ...prev, mode }));

  const globalStats = useMemo(() => {
    let unitsTouched = 0;
    for (const u of Object.values(progressMap)) {
      if (u.shadowedTurns.length > 0 || u.dictatedTurns.length > 0 || u.clozeBestPct !== null) {
        unitsTouched++;
      }
    }
    return { unitsTouched };
  }, [progressMap]);

  const books = useMemo(() => Array.from(new Set(PRACTICE_UNITS.map((u) => u.book))), []);

  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRACTICE_UNITS.filter((u) => {
      if (bookFilter !== "all" && u.book !== bookFilter) return false;
      if (partFilter !== "all" && u.partNumber !== partFilter) return false;
      if (!q) return true;
      return (
        u.partTitle.toLowerCase().includes(q) ||
        u.paperTitle.toLowerCase().includes(q) ||
        u.partKind.toLowerCase().includes(q)
      );
    });
  }, [bookFilter, partFilter, searchQuery]);

  const openNoteFromPractice = useCallback(
    (note: Note) => {
      setNotesOpen(false);
      router.push(`/ielts-hub/study#${encodeURIComponent(note.chapterId)}`);
    },
    [router],
  );

  const hasUnitProgress =
    unitProg.shadowedTurns.length > 0 ||
    unitProg.dictatedTurns.length > 0 ||
    unitProg.clozeBestPct !== null;

  return (
    <div data-page-theme="light" className={`ielts-app mx-app pr-app-shell ${fontClassName}`}>
      <header className="topbar of-topbar pr-topbar">
        <div className="topbar-left pr-topbar-left">
          <Link className="brand of-brand" href="/ielts-hub">
            <ListeningSkillIcon size={22} />
            <span className="brand-name">
              <span>Practice Lab</span>
            </span>
          </Link>
        </div>

        <div className="topbar-right of-topbar-actions">
          <Link className="cards-btn of-top-btn is-yellow" href="/ielts-hub/official">
            <BookVolumeIcon fill="#fef08a" size={18} />
            <span>Official Tests</span>
          </Link>
          <button
            type="button"
            className="cards-btn notes-btn of-top-btn is-mint"
            onClick={() => setNotesOpen(true)}
          >
            <NotesBrushIcon />
            <b className="btn-label">Notes</b>
            {notes.items.length > 0 && <span className="of-top-count">{notes.items.length}</span>}
          </button>
          <button
            type="button"
            className="cards-btn of-top-btn is-lavender"
            onClick={() => setCardsOpen(true)}
          >
            <FlashcardsStackIcon />
            <span>Flashcards</span>
            {flashcards.items.length > 0 && (
              <span className="of-top-count">{flashcards.items.length}</span>
            )}
          </button>
        </div>
      </header>

      <main className="mx-main pr-main">
        <section className="pr-chrome" aria-label="Practice controls">
          <div className="pr-chrome-top">
            <div className="pr-mode-seg" role="tablist" aria-label="Practice mode">
              <button
                type="button"
                role="tab"
                aria-selected={prefs.mode === "shadowing"}
                data-testid="pr-mode-shadowing"
                className={cn("pr-mode-seg-btn", prefs.mode === "shadowing" && "is-active")}
                onClick={() => setMode("shadowing")}
              >
                Shadow
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={prefs.mode === "dictation"}
                data-testid="pr-mode-dictation"
                className={cn("pr-mode-seg-btn", prefs.mode === "dictation" && "is-active")}
                onClick={() => setMode("dictation")}
              >
                Dictate
              </button>
            </div>

            <button
              type="button"
              className={cn("pr-browse-btn", browserOpen && "is-open")}
              onClick={() => setBrowserOpen((v) => !v)}
            >
              <span>{browserOpen ? "Close" : "Library"}</span>
            </button>
          </div>

          <div className="pr-picker-controls">
            <label className="pr-select-field">
              <span>Paper</span>
              <select
                value={unit.paperSlug}
                onChange={(e) => selectUnit(e.target.value, unit.partNumber)}
              >
                {PRACTICE_UNITS.filter((u, i, arr) => {
                  return arr.findIndex((x) => x.paperSlug === u.paperSlug) === i;
                }).map((p) => (
                  <option key={p.paperSlug} value={p.paperSlug}>
                    {p.bookShort} · Test {p.testNumber}
                  </option>
                ))}
              </select>
            </label>

            <div className="pr-part-tabs" role="tablist" aria-label="Listening Part">
              {([1, 2, 3, 4] as const).map((pt) => {
                const ptUnit = findPracticeUnit(unit.paperSlug, pt);
                const ptProg = getUnit(ptUnit.id);
                const touched =
                  ptProg.shadowedTurns.length > 0 ||
                  ptProg.dictatedTurns.length > 0 ||
                  ptProg.clozeBestPct !== null;
                return (
                  <button
                    key={pt}
                    type="button"
                    role="tab"
                    aria-selected={unit.partNumber === pt}
                    className={cn(
                      "pr-part-tab",
                      unit.partNumber === pt && "is-active",
                      touched && "is-touched",
                    )}
                    onClick={() => selectUnit(unit.paperSlug, pt)}
                  >
                    <span>P{pt}</span>
                    {touched && <i aria-hidden="true">✓</i>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pr-unit-summary">
            <div className="pr-unit-title-group">
              <h2>{unit.partTitle}</h2>
            </div>
            {hasUnitProgress && (
              <button
                type="button"
                className="pr-reset-link"
                onClick={() => resetUnitProgress(unit.id)}
              >
                Reset
              </button>
            )}
          </div>

          {browserOpen && (
            <div className="pr-library-drawer">
              <div className="pr-library-head">
                <span>
                  {globalStats.unitsTouched} / {PRACTICE_UNITS.length} practiced
                </span>
              </div>
              <div className="pr-library-filters">
                <input
                  type="search"
                  className="pr-library-search"
                  placeholder="Search topics (e.g. Sailing, Pottery, Museum)…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="pr-seg-pills">
                  <button
                    type="button"
                    className={cn("pr-seg-pill", bookFilter === "all" && "is-active")}
                    onClick={() => setBookFilter("all")}
                  >
                    All Books
                  </button>
                  {books.map((b, idx) => (
                    <button
                      key={b}
                      type="button"
                      className={cn("pr-seg-pill", bookFilter === b && "is-active")}
                      onClick={() => setBookFilter(b)}
                    >
                      AP {idx + 1}
                    </button>
                  ))}
                </div>
                <div className="pr-seg-pills">
                  <button
                    type="button"
                    className={cn("pr-seg-pill", partFilter === "all" && "is-active")}
                    onClick={() => setPartFilter("all")}
                  >
                    All Parts
                  </button>
                  {([1, 2, 3, 4] as const).map((pt) => (
                    <button
                      key={pt}
                      type="button"
                      className={cn("pr-seg-pill", partFilter === pt && "is-active")}
                      onClick={() => setPartFilter(pt)}
                    >
                      P{pt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pr-library-grid">
                {filteredUnits.map((item) => {
                  const prog = getUnit(item.id);
                  const selected = item.id === unit.id;
                  const doneCount = prog.shadowedTurns.length + prog.dictatedTurns.length;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={cn(
                        "pr-library-card",
                        selected && "is-selected",
                        doneCount > 0 && "is-started",
                      )}
                      onClick={() => selectUnit(item.paperSlug, item.partNumber)}
                    >
                      <div className="pr-lib-card-top">
                        <span className="pr-lib-tag">
                          {item.bookShort} · T{item.testNumber} · Part {item.partNumber}
                        </span>
                        {prog.clozeBestPct !== null && (
                          <span className="pr-lib-score">{prog.clozeBestPct}%</span>
                        )}
                      </div>
                      <strong>{item.partTitle}</strong>
                      <small>
                        {item.partKind} · {item.turns.length} turns · {item.totalWords}w
                      </small>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {prefs.mode === "shadowing" ? (
          <ShadowingWorkspace
            unit={unit}
            activeTurn={activeTurn}
            onSelectTurn={setActiveTurn}
            visibility={prefs.shadowVisibility}
            onChangeVisibility={(shadowVisibility) =>
              setPrefs((prev) => ({ ...prev, shadowVisibility }))
            }
            showProsody={prefs.showProsody}
            onToggleProsody={() =>
              setPrefs((prev) => ({ ...prev, showProsody: !prev.showProsody }))
            }
            shadowedTurns={unitProg.shadowedTurns}
            onToggleShadowed={(idx, force) => toggleShadowedTurn(unit.id, idx, force)}
            ttsRate={ttsRate}
            onChangeTtsRate={setTtsRate}
            highlights={unitProg.highlights ?? []}
            onChangeHighlights={(hl) => setUnitHighlights(unit.id, hl)}
          />
        ) : (
          <DictationWorkspace
            unit={unit}
            activeTurn={activeTurn}
            onSelectTurn={setActiveTurn}
            submode={prefs.dictationSubmode}
            onChangeSubmode={(dictationSubmode) =>
              setPrefs((prev) => ({ ...prev, dictationSubmode }))
            }
            difficulty={prefs.clozeDifficulty}
            onChangeDifficulty={(clozeDifficulty) =>
              setPrefs((prev) => ({ ...prev, clozeDifficulty }))
            }
            firstLetterHints={prefs.firstLetterHints}
            onToggleHints={() =>
              setPrefs((prev) => ({ ...prev, firstLetterHints: !prev.firstLetterHints }))
            }
            sentenceInputMode={prefs.sentenceInputMode ?? "plain"}
            onChangeSentenceInputMode={(sentenceInputMode) =>
              setPrefs((prev) => ({ ...prev, sentenceInputMode }))
            }
            dictatedTurns={unitProg.dictatedTurns}
            onMarkDictated={(idx, done) => markDictatedTurn(unit.id, idx, done)}
            clozeBestPct={unitProg.clozeBestPct}
            onRecordClozeScore={(pct) => recordClozeScore(unit.id, pct)}
            ttsRate={ttsRate}
            onChangeTtsRate={setTtsRate}
            highlights={unitProg.highlights ?? []}
            onChangeHighlights={(hl) => setUnitHighlights(unit.id, hl)}
          />
        )}
      </main>

      {notesOpen && (
        <NotesPanel
          labels={PRACTICE_NOTE_LABELS}
          order={PRACTICE_NOTE_ORDER}
          onOpen={openNoteFromPractice}
          canOpen={canOpenPracticeNote}
          onClose={() => setNotesOpen(false)}
        />
      )}
      {cardsOpen && <FlashcardsPanel onClose={() => setCardsOpen(false)} />}
    </div>
  );
}
