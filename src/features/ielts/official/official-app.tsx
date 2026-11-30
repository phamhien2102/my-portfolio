"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/cn";

import { FlashcardsPanel } from "../components/flashcards-panel";
import { NotesPanel } from "../components/notes-panel";
import { useFlashcards, useNotes, type Note } from "../lib/study-store";
import { usePersisted } from "../mock/store";
import { OFFICIAL_PAPERS, UPCOMING_PAPERS } from "./data";
import {
  displayPaperTitle,
  displayScopeLabel,
  formatAttemptDate,
  formatAttemptDuration,
  formatAttemptScore,
  matchesHistorySearch,
  resolvePaperSlug,
  useHistoryReviewTarget,
  useOfficialHistory,
  type OfficialHistoryItem,
} from "./history";
import { HistorySearchBox, OfficialHistoryModal } from "./history-ui";
import { OfficialListeningTest } from "./official-listening";
import {
  OFFICIAL_NOTE_LABELS,
  OFFICIAL_NOTE_ORDER,
  canOpenNote,
  useSyncOfficialNotes,
} from "./official-notes";
import { OfficialReadingTest } from "./official-reading";
import { EMPTY_SPEAKING_STATE, OfficialSpeakingTest, speakingStateKey } from "./official-speaking";
import { OfficialWritingTest } from "./official-writing";
import type { OfficialPaper, OfficialSkill } from "./types";

const START: { skill: OfficialSkill } = { skill: "listening" };

const SKILLS: { id: OfficialSkill; label: string; time: string }[] = [
  { id: "listening", label: "Listening", time: "40 min · Full / Part 1–4" },
  { id: "reading", label: "Reading", time: "60 min · Full / Passage 1–3" },
  { id: "writing", label: "Writing", time: "60 min · Full / Task 1–2" },
  { id: "speaking", label: "Speaking", time: "11–14 min · Part 1–3" },
];

function DoneCheckIcon() {
  return (
    <span className="of-done-check" aria-label="Completed">
      <svg
        viewBox="0 0 16 16"
        width="12"
        height="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 8.5 6.4 12 13 4.5" />
      </svg>
    </span>
  );
}

function OfficialNotesIcon() {
  return (
    <svg className="notes-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TopbarActions({
  onOpenNotes,
  onOpenCards,
  onOpenHistory,
}: {
  onOpenNotes: () => void;
  onOpenCards: () => void;
  onOpenHistory: (host: Element) => void;
}) {
  const notes = useNotes();
  const flashcards = useFlashcards();
  const { items } = useOfficialHistory();
  const noteCount = notes.items.length;
  const cardCount = flashcards.items.length;
  const historyCount = items.length;
  return (
    <div className="topbar-right">
      <button
        type="button"
        className="cards-btn"
        data-testid="of-topbar-history"
        onClick={(e) => onOpenHistory(e.currentTarget.closest(".mx-app") ?? document.body)}
      >
        History{historyCount > 0 && <span>{historyCount}</span>}
      </button>
      <button
        type="button"
        className="cards-btn notes-btn"
        aria-label={noteCount > 0 ? `Notes, ${noteCount}` : "Notes"}
        data-testid="of-topbar-notes"
        onClick={onOpenNotes}
      >
        <OfficialNotesIcon />
        <b className="btn-label">Notes</b>
        {noteCount > 0 && <span>{noteCount}</span>}
      </button>
      <button type="button" className="cards-btn" onClick={onOpenCards}>
        Flashcards{cardCount > 0 && <span>{cardCount}</span>}
      </button>
      <Link className="cards-btn" href="/ielts">
        Course reader
      </Link>
    </div>
  );
}

function PaperStatusCard({
  paper,
  paperHistory,
}: {
  paper: OfficialPaper;
  paperHistory: OfficialHistoryItem[];
}) {
  const [speakingState] = usePersisted(speakingStateKey(paper.slug), EMPTY_SPEAKING_STATE);
  const [, setSkill] = usePersisted("ielts.official.skill", START);
  const [, setReviewTarget] = useHistoryReviewTarget();

  const bestFor = (s: "listening" | "reading" | "writing") =>
    paperHistory.find((x) => x.skill === s && x.scope === "full") ??
    paperHistory.find((x) => x.skill === s);

  const lastL = bestFor("listening");
  const lastR = bestFor("reading");
  const lastW = bestFor("writing");

  const statuses: { id: OfficialSkill; label: string; done: boolean; hint?: string }[] = [
    {
      id: "listening",
      label: "Listening",
      done: Boolean(lastL),
      hint: lastL ? formatAttemptScore(lastL) : undefined,
    },
    {
      id: "reading",
      label: "Reading",
      done: Boolean(lastR),
      hint: lastR ? formatAttemptScore(lastR) : undefined,
    },
    {
      id: "writing",
      label: "Writing",
      done: Boolean(lastW),
      hint: lastW ? formatAttemptScore(lastW) : undefined,
    },
    {
      id: "speaking",
      label: "Speaking",
      done: speakingState.done,
      hint: speakingState.done ? "Completed" : undefined,
    },
  ];

  const doneCount = statuses.filter((s) => s.done).length;

  const openSkill = (s: OfficialSkill) => {
    setSkill(() => ({ skill: s }));
    setReviewTarget(() => ({ attemptId: null }));
  };

  return (
    <article className="of-paper-card">
      <div>
        <div className="of-paper-top">
          <span className="mx-eyebrow">{paper.book}</span>
          <span className={cn("of-badge", doneCount === 4 && "is-complete")}>
            {doneCount === 4 ? "✓ Completed" : doneCount > 0 ? `${doneCount} / 4 done` : "Ready"}
          </span>
        </div>
        <h2>{paper.title}</h2>
        <p className="of-paper-sub">{paper.subtitle}</p>
      </div>

      <div className="of-skill-pills">
        {statuses.map((st) => (
          <Link
            key={st.id}
            href={`/ielts/official/${paper.slug}`}
            className={cn("of-skill-pill", st.done && "is-done")}
            data-testid={`of-pill-${paper.slug}-${st.id}`}
            title={st.hint ? `${st.label}: ${st.hint}` : st.label}
            onClick={() => openSkill(st.id)}
          >
            <span>{st.label}</span>
            {st.done && <DoneCheckIcon />}
          </Link>
        ))}
      </div>

      <div>
        <Link
          href={`/ielts/official/${paper.slug}`}
          className="mx-btn primary"
          onClick={() => setReviewTarget(() => ({ attemptId: null }))}
        >
          Open {paper.title} →
        </Link>
      </div>
    </article>
  );
}

/** Shown below 1024px — full computer-delivered IELTS papers require a laptop/desktop viewport. */
function LaptopOnlyNotice({ fontClassName }: { fontClassName: string }) {
  return (
    <main
      data-page-theme="light"
      data-testid="mobile-notice"
      className={`ielts-app mx-app of-laptop-only ${fontClassName}`}
    >
      <div className="of-notice-card">
        <div className="of-notice-icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="12" rx="2" />
            <path d="M2 20h20" />
          </svg>
        </div>
        <h1 className="brand-name of-notice-brand">
          Academic <span>Practice</span>
        </h1>
        <p className="of-notice-lead">Laptop / Desktop only</p>
        <p className="of-notice-copy">
          Full computer-delivered IELTS Academic tests — split-screen Reading passages, Listening
          audio &amp; 40-question palettes, and side-by-side Writing review — require a laptop or
          desktop screen (at least 1024 px wide).
        </p>
        <p className="of-notice-copy">
          Open this link on your laptop to take full tests or practice individual parts.
        </p>
        <Link href="/ielts" className="mx-btn primary of-notice-btn">
          Open Course Reader →
        </Link>
      </div>
    </main>
  );
}

/** Unlisted index of full IELTS Academic practice papers (/ielts/official). */
export function OfficialHubApp({ fontClassName }: { fontClassName: string }) {
  const router = useRouter();
  const [notesOpen, setNotesOpen] = useState(false);
  const [cardsOpen, setCardsOpen] = useState(false);
  const [historyHost, setHistoryHost] = useState<Element | null>(null);
  const [historyQuery, setHistoryQuery] = useState("");
  const { items, deleteAttempt } = useOfficialHistory();
  const [, setSkill] = usePersisted("ielts.official.skill", START);
  const [, setReviewTarget] = useHistoryReviewTarget();
  useSyncOfficialNotes();

  const openNoteFromHub = useCallback(
    (note: Note) => {
      setNotesOpen(false);
      router.push(`/ielts#${encodeURIComponent(note.chapterId)}`);
    },
    [router],
  );

  useEffect(() => {
    setReviewTarget(() => ({ attemptId: null }));
  }, [setReviewTarget]);

  const filteredHistory = useMemo(
    () => items.filter((x) => matchesHistorySearch(x, historyQuery)),
    [items, historyQuery],
  );

  const historyByPaper = useMemo(() => {
    const map = new Map<string, OfficialHistoryItem[]>();
    for (const item of items) {
      const key = resolvePaperSlug(item.paperSlug);
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return map;
  }, [items]);

  const papersByBook = useMemo(() => {
    const groups: { book: string; papers: OfficialPaper[] }[] = [];
    for (const paper of OFFICIAL_PAPERS) {
      const existing = groups.find((g) => g.book === paper.book);
      if (existing) {
        existing.papers.push(paper);
      } else {
        groups.push({ book: paper.book, papers: [paper] });
      }
    }
    return groups;
  }, []);

  return (
    <>
      <div data-page-theme="light" className={`ielts-app mx-app of-desktop-shell ${fontClassName}`}>
        <header className="topbar">
          <div className="topbar-left">
            <Link className="brand" href="/ielts">
              <span className="brand-name">
                <span>IELTS Practice</span>
              </span>
            </Link>
          </div>
          <TopbarActions
            onOpenNotes={() => setNotesOpen(true)}
            onOpenCards={() => setCardsOpen(true)}
            onOpenHistory={(host) => setHistoryHost(host)}
          />
        </header>

        <main className="mx-main">
          <p className="mx-eyebrow">Private practice room · IELTS Academic</p>
          <h1>Academic Practice Tests</h1>
          <p className="mx-note">
            Take full computer-delivered papers or practice individual parts, with integrated
            Listening audio and transcripts, split-screen Reading, colour bold-highlighting,
            Flashcards &amp; Notes, Writing examiner commentary, Speaking recording, and saved
            result history.
          </p>

          {papersByBook.map((group) => (
            <section key={group.book} className="of-book-section">
              <div className="of-book-head">
                <h2>{group.book}</h2>
                <span className="of-count-pill">
                  {group.papers.length} {group.papers.length === 1 ? "test" : "tests"}
                </span>
              </div>
              <div className="of-hub-grid">
                {group.papers.map((paper) => (
                  <PaperStatusCard
                    key={paper.slug}
                    paper={paper}
                    paperHistory={historyByPaper.get(paper.slug) ?? []}
                  />
                ))}
              </div>
            </section>
          ))}
          {UPCOMING_PAPERS.length > 0 && (
            <div className="of-hub-grid">
              {UPCOMING_PAPERS.map((u) => (
                <article key={u.testNumber} className="of-paper-card is-upcoming">
                  <div>
                    <div className="of-paper-top">
                      <span className="mx-eyebrow">Academic Practice</span>
                      <span className="of-badge muted">Queued</span>
                    </div>
                    <h2>{u.title}</h2>
                    <p className="of-paper-sub">{u.subtitle}</p>
                  </div>
                  <p className="mx-note">Ready to add next practice paper.</p>
                </article>
              ))}
            </div>
          )}

          <section className="mx-card of-history-card" data-testid="of-hub-history">
            <div className="of-history-head">
              <div>
                <span className="mx-eyebrow">Saved in this browser</span>
                <h2>
                  Practice &amp; exam history{" "}
                  {items.length > 0 && <span className="of-count-pill">{items.length}</span>}
                </h2>
              </div>

              <HistorySearchBox
                value={historyQuery}
                onChange={setHistoryQuery}
                placeholder="Search test, skill, part, score…"
                ariaLabel="Search practice and exam history"
              />
            </div>

            {items.length === 0 ? (
              <p className="mx-note">
                No completed parts or full tests yet. Finish any part inside Test 1–4 and your
                results will appear here so you can review or delete them anytime.
              </p>
            ) : filteredHistory.length === 0 ? (
              <p className="mx-note">No saved results match &ldquo;{historyQuery.trim()}&rdquo;.</p>
            ) : (
              <ul className="of-history-list">
                {filteredHistory.map((item) => {
                  const paperLabel = displayPaperTitle(item);
                  const targetSlug = resolvePaperSlug(item.paperSlug);
                  return (
                    <li key={item.id} className="of-history-row" data-testid="of-hub-history-row">
                      <div className="of-history-info">
                        <div className="of-history-title">
                          <span className="of-scope-tag">{paperLabel}</span>
                          <span className="of-scope-tag muted">
                            {item.skill[0].toUpperCase() + item.skill.slice(1)}
                          </span>
                          <b>{displayScopeLabel(item)}</b>
                        </div>
                        <div className="of-history-meta">
                          <span className="of-score-pill">{formatAttemptScore(item)}</span>
                          <span>{formatAttemptDuration(item)}</span>
                          {item.finishedAt > 0 && <span>{formatAttemptDate(item.finishedAt)}</span>}
                        </div>
                      </div>
                      <div className="of-history-actions">
                        <Link
                          href={`/ielts/official/${targetSlug}`}
                          className="mx-btn"
                          data-testid="of-hub-history-view"
                          onClick={() => {
                            setSkill(() => ({ skill: item.skill }));
                            setReviewTarget(() => ({ attemptId: item.id }));
                          }}
                        >
                          View result
                        </Link>
                        <button
                          type="button"
                          className="mx-tool of-del-btn"
                          aria-label={`Delete ${paperLabel} ${displayScopeLabel(item)} result`}
                          data-testid="of-hub-history-delete"
                          onClick={() => deleteAttempt(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </main>

        {notesOpen && (
          <NotesPanel
            labels={OFFICIAL_NOTE_LABELS}
            order={OFFICIAL_NOTE_ORDER}
            onOpen={openNoteFromHub}
            canOpen={canOpenNote}
            onClose={() => setNotesOpen(false)}
          />
        )}
        {cardsOpen && <FlashcardsPanel onClose={() => setCardsOpen(false)} />}
        {historyHost && (
          <OfficialHistoryModal host={historyHost} onClose={() => setHistoryHost(null)} />
        )}
      </div>
      <LaptopOnlyNotice fontClassName={fontClassName} />
    </>
  );
}

/** Full 4-skill exam screen for one official paper (/ielts/official/[slug]). */
export function OfficialExamApp({
  paper,
  fontClassName,
}: {
  paper: OfficialPaper;
  fontClassName: string;
}) {
  const router = useRouter();
  const [{ skill }, setPick] = usePersisted("ielts.official.skill", START);
  const { items } = useOfficialHistory();
  const [speakingState] = usePersisted(speakingStateKey(paper.slug), EMPTY_SPEAKING_STATE);
  const [, setReviewTarget] = useHistoryReviewTarget();
  const setSkill = (s: OfficialSkill) => {
    setPick(() => ({ skill: s }));
    setReviewTarget(() => ({ attemptId: null }));
  };
  const [notesOpen, setNotesOpen] = useState(false);
  const [cardsOpen, setCardsOpen] = useState(false);
  const [historyHost, setHistoryHost] = useState<Element | null>(null);
  useSyncOfficialNotes();

  const openNoteFromExam = useCallback(
    (note: Note) => {
      setNotesOpen(false);
      router.push(`/ielts#${encodeURIComponent(note.chapterId)}`);
    },
    [router],
  );

  const doneSkills = useMemo(() => {
    const paperItems = items.filter((x) => resolvePaperSlug(x.paperSlug) === paper.slug);
    return {
      listening: paperItems.some((x) => x.skill === "listening"),
      reading: paperItems.some((x) => x.skill === "reading"),
      writing: paperItems.some((x) => x.skill === "writing"),
      speaking: speakingState.done,
    };
  }, [items, paper.slug, speakingState.done]);

  return (
    <>
      <div data-page-theme="light" className={`ielts-app mx-app of-desktop-shell ${fontClassName}`}>
        <header className="topbar">
          <div className="topbar-left">
            <Link
              className="brand"
              href="/ielts/official"
              onClick={() => setReviewTarget(() => ({ attemptId: null }))}
            >
              <span className="brand-name">
                <span>← Official Tests</span>
              </span>
            </Link>
          </div>
          <TopbarActions
            onOpenNotes={() => setNotesOpen(true)}
            onOpenCards={() => setCardsOpen(true)}
            onOpenHistory={(host) => setHistoryHost(host)}
          />
        </header>

        <main className="mx-main">
          <p className="mx-eyebrow">{paper.book} · Unlisted</p>
          <h1>{paper.title}</h1>

          <div className="mx-skills" role="tablist" aria-label="Skill">
            {SKILLS.map((s) => {
              const isDone = doneSkills[s.id];
              return (
                <button
                  key={s.id}
                  role="tab"
                  type="button"
                  className={cn(isDone && "is-done")}
                  aria-selected={skill === s.id}
                  onClick={() => setSkill(s.id)}
                  data-testid={`of-skill-${s.id}`}
                >
                  {s.label}
                  <small>{s.time}</small>
                  {isDone && <DoneCheckIcon />}
                </button>
              );
            })}
          </div>

          {skill === "listening" && (
            <OfficialListeningTest
              key={paper.slug}
              slug={paper.slug}
              title={paper.title}
              test={paper.listening}
            />
          )}
          {skill === "reading" && (
            <OfficialReadingTest
              key={paper.slug}
              slug={paper.slug}
              title={paper.title}
              test={paper.reading}
            />
          )}
          {skill === "writing" && (
            <OfficialWritingTest
              key={paper.slug}
              slug={paper.slug}
              title={paper.title}
              test={paper.writing}
            />
          )}
          {skill === "speaking" && (
            <OfficialSpeakingTest
              key={paper.slug}
              slug={paper.slug}
              title={paper.title}
              test={paper.speaking}
            />
          )}
        </main>

        {notesOpen && (
          <NotesPanel
            labels={OFFICIAL_NOTE_LABELS}
            order={OFFICIAL_NOTE_ORDER}
            onOpen={openNoteFromExam}
            canOpen={canOpenNote}
            onClose={() => setNotesOpen(false)}
          />
        )}
        {cardsOpen && <FlashcardsPanel onClose={() => setCardsOpen(false)} />}
        {historyHost && (
          <OfficialHistoryModal host={historyHost} onClose={() => setHistoryHost(null)} />
        )}
      </div>
      <LaptopOnlyNotice fontClassName={fontClassName} />
    </>
  );
}
