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
import {
  BookVolumeIcon,
  ChecklistSheetIcon,
  CourseBookIcon,
  ExamLaptopIcon,
  FlashcardsStackIcon,
  HistoryClockIcon,
  LearnerDeskIllustration,
  SkillSketchIcon,
  SketchArrowRight,
  SketchCheckBoxIcon,
  SketchSparkleIcon,
  StudyBotMascot,
  SyncLoopIcon,
} from "./official-icons";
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

type BookTheme = "yellow" | "sky" | "mint" | "lavender";

const BOOK_THEMES: readonly { theme: BookTheme; fill: string }[] = [
  { theme: "yellow", fill: "#fef08a" },
  { theme: "sky", fill: "#bae6fd" },
  { theme: "mint", fill: "#bbf7d0" },
  { theme: "lavender", fill: "#e9d5ff" },
];

function bookThemeAt(index: number): { theme: BookTheme; fill: string } {
  return BOOK_THEMES[index % BOOK_THEMES.length];
}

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
        d="M4 20h4L19 9l-4-4L4 16v4Z"
        fill="#fef08a"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m13.5 6.5 4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TopbarActions({
  onOpenNotes,
  onOpenCards,
  onOpenHistory,
  paperSlug,
}: {
  onOpenNotes: () => void;
  onOpenCards: () => void;
  onOpenHistory: (host: Element) => void;
  paperSlug?: string;
}) {
  const notes = useNotes();
  const flashcards = useFlashcards();
  const { items } = useOfficialHistory();
  const noteCount = notes.items.length;
  const cardCount = flashcards.items.length;
  const historyCount = items.length;
  const practiceHref = paperSlug
    ? `/ielts/practice?paper=${encodeURIComponent(paperSlug)}`
    : "/ielts/practice";
  return (
    <div className="topbar-right of-topbar-actions">
      <Link className="cards-btn of-top-btn is-mint" href={practiceHref}>
        <SkillSketchIcon skill="speaking" size={17} />
        <span>Shadow &amp; Dictate</span>
      </Link>
      <button
        type="button"
        className="cards-btn of-top-btn is-yellow"
        data-testid="of-topbar-history"
        onClick={(e) => onOpenHistory(e.currentTarget.closest(".mx-app") ?? document.body)}
      >
        <HistoryClockIcon />
        <span>History</span>
        {historyCount > 0 && <span className="of-top-count">{historyCount}</span>}
      </button>
      <button
        type="button"
        className="cards-btn notes-btn of-top-btn is-mint"
        aria-label={noteCount > 0 ? `Notes, ${noteCount}` : "Notes"}
        data-testid="of-topbar-notes"
        onClick={onOpenNotes}
      >
        <OfficialNotesIcon />
        <b className="btn-label">Notes</b>
        {noteCount > 0 && <span className="of-top-count">{noteCount}</span>}
      </button>
      <button type="button" className="cards-btn of-top-btn is-lavender" onClick={onOpenCards}>
        <FlashcardsStackIcon />
        <span>Flashcards</span>
        {cardCount > 0 && <span className="of-top-count">{cardCount}</span>}
      </button>
      <Link className="cards-btn of-top-btn is-sky" href="/ielts">
        <CourseBookIcon />
        <span>Course reader</span>
      </Link>
    </div>
  );
}

/** Sketchnote hero infographic banner with pastel workflow cards, mascot, and checkmarks. */
function OfficialSketchHero({ totalPapers }: { totalPapers: number }) {
  return (
    <section className="of-sketch-hero" aria-label="IELTS practice overview">
      <div className="of-hero-top">
        <div className="of-hero-mascot">
          <LearnerDeskIllustration className="of-learner-svg" />
        </div>

        <div className="of-hero-headline-wrap">
          <p className="mx-eyebrow of-hero-eyebrow">Private practice room · IELTS Academic</p>
          <h1 className="of-hero-title">
            <span className="of-brush-line is-yellow">
              <span>Practice Smart First</span>
              <svg
                className="of-burst-rays"
                viewBox="0 0 28 28"
                width="26"
                height="26"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 11 14 3M8 18l14-4M9 25l13 1"
                  stroke="#1b2333"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="of-brush-line is-lavender">
              <span>Score Higher Next</span>
            </span>
          </h1>
          <svg
            className="of-title-swoosh"
            viewBox="0 0 220 18"
            width="190"
            height="16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 11C72 4 148 3 212 6M38 16c52-4 108-5 152-3"
              stroke="#1b2333"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>

          <p className="of-hero-ribbon">
            Train across <mark>{totalPapers} full IELTS papers</mark> in a structured, trackable,
            stress-free study loop.
          </p>
        </div>

        <div className="of-hero-mascot">
          <StudyBotMascot variant="hero" />
        </div>
      </div>

      {/* 3 Pastel Sketchnote Workflow Cards */}
      <div className="of-workflow-wrap">
        <div className="of-workflow-row">
          <div className="of-step-card is-yellow">
            <div className="of-step-rays" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <ChecklistSheetIcon size={52} />
            <span className="of-step-pill is-yellow">1. Pick Scope</span>
            <p>Choose a full 4-skill paper or drill a single Part, Passage, or Task.</p>
          </div>

          <SketchArrowRight className="of-step-arrow" />

          <div className="of-step-card is-sky">
            <ExamLaptopIcon size={52} />
            <span className="of-step-pill is-sky">2. Take Exam</span>
            <p>Gapless audio, split-screen Reading, colour highlights &amp; inline notes.</p>
          </div>

          <SketchArrowRight className="of-step-arrow" />

          <div className="of-step-card is-mint">
            <div className="of-step-rays is-right" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <SyncLoopIcon size={52} />
            <span className="of-step-pill is-mint">3. Review &amp; Sync</span>
            <p>Check answers, transcripts, Writing Band 8+ models, Flashcards &amp; History.</p>
          </div>
        </div>

        {/* Return loop bar */}
        <div className="of-loop-bar" aria-hidden="true">
          <svg viewBox="0 0 120 42" width="110" height="36" fill="none" className="of-loop-curve">
            <path
              d="M112 34C64 38 28 28 14 8M14 8l-2 12M14 8l12 4"
              stroke="#5b21b6"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="of-loop-pill">Continuous IELTS Band-Up Loop</span>
          <svg viewBox="0 0 120 42" width="110" height="36" fill="none" className="of-loop-curve">
            <path
              d="M106 6C94 26 58 36 8 34M8 34l10-7M8 34l9 7"
              stroke="#5b21b6"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <SketchSparkleIcon size={22} fill="#e9d5ff" className="of-loop-sparkle" />
        </div>
      </div>

      {/* Bottom 3 Green Checkmarks Row */}
      <ul className="of-pillars-row">
        <li>
          <SketchCheckBoxIcon size={21} />
          <span className="of-pillar-text">Real Exam Format</span>
        </li>
        <li className="of-pillar-sep" aria-hidden="true">
          /
        </li>
        <li>
          <SketchCheckBoxIcon size={21} />
          <span className="of-pillar-text">Easy Progress Tracking</span>
        </li>
        <li className="of-pillar-sep" aria-hidden="true">
          /
        </li>
        <li>
          <SketchCheckBoxIcon size={21} />
          <span className="of-pillar-text">Notes &amp; Flashcards Sync</span>
        </li>
      </ul>
    </section>
  );
}

function PaperStatusCard({
  paper,
  paperHistory,
  theme,
}: {
  paper: OfficialPaper;
  paperHistory: OfficialHistoryItem[];
  theme: BookTheme;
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

  const statuses: {
    id: OfficialSkill;
    label: string;
    meta: string;
    done: boolean;
    hint?: string;
  }[] = [
    {
      id: "listening",
      label: "Listening",
      meta: "4 parts",
      done: Boolean(lastL),
      hint: lastL ? formatAttemptScore(lastL) : undefined,
    },
    {
      id: "reading",
      label: "Reading",
      meta: "3 passages",
      done: Boolean(lastR),
      hint: lastR ? formatAttemptScore(lastR) : undefined,
    },
    {
      id: "writing",
      label: "Writing",
      meta: "2 tasks",
      done: Boolean(lastW),
      hint: lastW ? formatAttemptScore(lastW) : undefined,
    },
    {
      id: "speaking",
      label: "Speaking",
      meta: "3 parts",
      done: speakingState.done,
      hint: speakingState.done ? "Done" : undefined,
    },
  ];

  const doneCount = statuses.filter((s) => s.done).length;

  const openSkill = (s: OfficialSkill) => {
    setSkill(() => ({ skill: s }));
    setReviewTarget(() => ({ attemptId: null }));
  };

  return (
    <article className={cn("of-paper-card", `theme-${theme}`)}>
      <div className="of-paper-header">
        <div className="of-paper-top">
          <span className="of-book-tag">{paper.book}</span>
          <span className={cn("of-badge", doneCount === 4 && "is-complete")}>
            {doneCount === 4 ? "✓ Completed" : doneCount > 0 ? `${doneCount}/4 done` : "Ready"}
          </span>
        </div>
        <h2>
          <span className="of-sr-only">{paper.book} · </span>
          Test {paper.testNumber}
        </h2>
        <p className="of-paper-sub">40 Listening · 40 Reading · 2 Writing · 3 Speaking</p>
      </div>

      <div className="of-skill-pills">
        {statuses.map((st) => (
          <Link
            key={st.id}
            href={`/ielts/official/${paper.slug}`}
            className={cn("of-skill-pill", st.done && "is-done")}
            data-testid={`of-pill-${paper.slug}-${st.id}`}
            title={st.hint ? `${st.label}: ${st.hint}` : `${st.label} (${st.meta})`}
            onClick={() => openSkill(st.id)}
          >
            <SkillSketchIcon skill={st.id} size={18} className="of-pill-icon" />
            <span className="of-pill-copy">
              <span className="of-pill-label">{st.label}</span>
              <small className="of-pill-sub">{st.hint ?? st.meta}</small>
            </span>
            {st.done && <DoneCheckIcon />}
          </Link>
        ))}
      </div>

      <Link
        href={`/ielts/official/${paper.slug}`}
        className="mx-btn primary of-open-btn"
        onClick={() => setReviewTarget(() => ({ attemptId: null }))}
      >
        <span>Open Test {paper.testNumber}</span>
        <span aria-hidden="true">→</span>
      </Link>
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
          <ExamLaptopIcon size={42} />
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
  const [selectedBook, setSelectedBook] = useState<string>("all");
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

  const visibleBooks = useMemo(
    () =>
      selectedBook === "all" ? papersByBook : papersByBook.filter((g) => g.book === selectedBook),
    [papersByBook, selectedBook],
  );

  return (
    <>
      <div data-page-theme="light" className={`ielts-app mx-app of-desktop-shell ${fontClassName}`}>
        <header className="topbar of-topbar">
          <div className="topbar-left">
            <Link className="brand of-brand" href="/ielts">
              <BookVolumeIcon fill="#fef08a" size={22} />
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

        <main className="mx-main of-hub-main">
          <OfficialSketchHero totalPapers={OFFICIAL_PAPERS.length} />

          {/* Book Filter Shelf Bar */}
          <div className="of-shelf-toolbar" role="tablist" aria-label="Filter by practice book">
            <button
              type="button"
              role="tab"
              aria-selected={selectedBook === "all"}
              className={cn("of-book-tab", selectedBook === "all" && "is-active")}
              onClick={() => setSelectedBook("all")}
            >
              <SketchSparkleIcon size={16} fill="#fef08a" />
              <span>All Collections</span>
              <span className="of-count-pill">{OFFICIAL_PAPERS.length}</span>
            </button>

            {papersByBook.map((group, idx) => {
              const palette = bookThemeAt(idx);
              const isActive = selectedBook === group.book;
              return (
                <button
                  key={group.book}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={cn("of-book-tab", `theme-${palette.theme}`, isActive && "is-active")}
                  onClick={() => setSelectedBook(group.book)}
                >
                  <BookVolumeIcon fill={palette.fill} size={18} />
                  <span>{group.book}</span>
                  <span className="of-count-pill">{group.papers.length}</span>
                </button>
              );
            })}
          </div>

          {visibleBooks.map((group) => {
            const bookIndex = papersByBook.findIndex((g) => g.book === group.book);
            const palette = bookThemeAt(bookIndex >= 0 ? bookIndex : 0);
            return (
              <section key={group.book} className={cn("of-book-section", `theme-${palette.theme}`)}>
                <div className="of-book-head">
                  <div className="of-book-title-group">
                    <BookVolumeIcon fill={palette.fill} size={26} />
                    <h2>
                      <span>{group.book}</span>
                    </h2>
                  </div>
                  <span className="of-count-pill">
                    {group.papers.length} {group.papers.length === 1 ? "test" : "tests"}
                  </span>
                </div>
                <div className="of-hub-grid">
                  {group.papers.map((paper) => (
                    <PaperStatusCard
                      key={paper.slug}
                      paper={paper}
                      theme={palette.theme}
                      paperHistory={historyByPaper.get(paper.slug) ?? []}
                    />
                  ))}
                </div>
              </section>
            );
          })}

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
              <div className="of-history-heading">
                <HistoryClockIcon size={24} className="of-history-heading-icon" />
                <div>
                  <span className="mx-eyebrow">Saved in this browser</span>
                  <h2>
                    Practice &amp; exam history{" "}
                    {items.length > 0 && <span className="of-count-pill">{items.length}</span>}
                  </h2>
                </div>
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
                            <SkillSketchIcon skill={item.skill} size={13} />
                            <span>{item.skill[0].toUpperCase() + item.skill.slice(1)}</span>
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
        <header className="topbar of-topbar">
          <div className="topbar-left">
            <Link
              className="brand of-brand"
              href="/ielts/official"
              onClick={() => setReviewTarget(() => ({ attemptId: null }))}
            >
              <BookVolumeIcon fill="#fef08a" size={21} />
              <span className="brand-name">
                <span>← Official Tests</span>
              </span>
            </Link>
          </div>
          <TopbarActions
            paperSlug={paper.slug}
            onOpenNotes={() => setNotesOpen(true)}
            onOpenCards={() => setCardsOpen(true)}
            onOpenHistory={(host) => setHistoryHost(host)}
          />
        </header>

        <main className="mx-main of-exam-main">
          <div className="of-exam-banner">
            <div>
              <span className="of-exam-book-pill">{paper.book} · Unlisted</span>
              <h1 className="of-exam-title">
                <span>{paper.title}</span>
              </h1>
            </div>
            <StudyBotMascot variant="compact" />
          </div>

          <div className="mx-skills of-skill-tabs" role="tablist" aria-label="Skill">
            {SKILLS.map((s) => {
              const isDone = doneSkills[s.id];
              return (
                <button
                  key={s.id}
                  role="tab"
                  type="button"
                  className={cn("of-skill-tab", `skill-${s.id}`, isDone && "is-done")}
                  aria-selected={skill === s.id}
                  onClick={() => setSkill(s.id)}
                  data-testid={`of-skill-${s.id}`}
                >
                  <span className="of-skill-tab-icon">
                    <SkillSketchIcon skill={s.id} size={24} />
                  </span>
                  <span className="of-skill-tab-copy">
                    <span className="of-skill-tab-label">{s.label}</span>
                    <small>{s.time}</small>
                  </span>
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
