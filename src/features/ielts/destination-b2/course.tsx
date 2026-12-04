"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { JetBrains_Mono } from "next/font/google";
import { createChecklist } from "@/lib/checklist";

import { CourseBookIcon, FlashcardsStackIcon } from "../official/official-icons";
import { ChevronsIcon, SideFloat } from "../components/side-float";
import { FlashcardsPanel } from "../components/flashcards-panel";
import { NotesPanel } from "../components/notes-panel";
import { StudyTools } from "../components/study-tools";
import { useSideCollapsed } from "../lib/layout-store";
import { useFlashcards, useNotes, type Note } from "../lib/study-store";
import { Unit1Overview } from "./unit-1-overview";
import { Unit1Practice } from "./unit-1-practice";
import { Unit2Overview } from "./unit-2-overview";
import { Unit2Practice } from "./unit-2-practice";
import { Unit3Overview } from "./unit-3-overview";
import { Unit3Practice } from "./unit-3-practice";
import { Unit4Overview } from "./unit-4-overview";
import { Unit4Practice } from "./unit-4-practice";
import { Review1 } from "./review-1";
import { Review2 } from "./review-2";
import "../ielts.css";
import "../destination/destination.css";
import "../destination-c1-c2/course.css";

const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbm",
  display: "swap",
});

type View = "overview" | "practice";
type UnitId = 1 | 2 | 3 | 4;
type ReviewId = 1 | 2;
type CourseSection = {
  unit: UnitId;
  view: View;
  label: string;
  review?: ReviewId;
};

const unitMeta: Record<
  UnitId,
  { kicker: string; title: string; overviewMin: number; practiceMin: number }
> = {
  1: {
    kicker: "Unit 1 · Grammar",
    title: "Present time",
    overviewMin: 12,
    practiceMin: 30,
  },
  2: {
    kicker: "Unit 2 · Vocabulary",
    title: "Travel and transport",
    overviewMin: 10,
    practiceMin: 28,
  },
  3: {
    kicker: "Unit 3 · Grammar",
    title: "Past time",
    overviewMin: 14,
    practiceMin: 32,
  },
  4: {
    kicker: "Unit 4 · Vocabulary",
    title: "Hobbies, sport and games",
    overviewMin: 10,
    practiceMin: 28,
  },
};

const reviewMeta: Record<
  ReviewId,
  { label: string; crumb: string; unit: UnitId; minutes: number }
> = {
  1: {
    label: "Review 1 · Units 1 and 2",
    crumb: "Review 1 / Units 1 and 2",
    unit: 2,
    minutes: 35,
  },
  2: {
    label: "Review 2 · Units 3 and 4",
    crumb: "Review 2 / Units 3 and 4",
    unit: 4,
    minutes: 35,
  },
};

const courseSections: CourseSection[] = [
  { unit: 1, view: "overview", label: "Overview" },
  { unit: 1, view: "practice", label: "Practice" },
  { unit: 2, view: "overview", label: "Overview" },
  { unit: 2, view: "practice", label: "Practice" },
  { unit: 2, view: "overview", label: "Review 1", review: 1 },
  { unit: 3, view: "overview", label: "Overview" },
  { unit: 3, view: "practice", label: "Practice" },
  { unit: 4, view: "overview", label: "Overview" },
  { unit: 4, view: "practice", label: "Practice" },
  { unit: 4, view: "overview", label: "Review 2", review: 2 },
];

const useProgress = createChecklist("destination-b2-read");
const lessonIds = [
  "b2-u1-overview",
  "b2-u1-practice",
  "b2-u2-overview",
  "b2-u2-practice",
  "b2-r1",
  "b2-u3-overview",
  "b2-u3-practice",
  "b2-u4-overview",
  "b2-u4-practice",
  "b2-r2",
] as const;

const noteLabels: Record<(typeof lessonIds)[number], string> = {
  "b2-u1-overview": "Unit 1 · Overview",
  "b2-u1-practice": "Unit 1 · Practice",
  "b2-u2-overview": "Unit 2 · Overview",
  "b2-u2-practice": "Unit 2 · Practice",
  "b2-r1": "Review 1",
  "b2-u3-overview": "Unit 3 · Overview",
  "b2-u3-practice": "Unit 3 · Practice",
  "b2-u4-overview": "Unit 4 · Overview",
  "b2-u4-practice": "Unit 4 · Practice",
  "b2-r2": "Review 2",
};

function sectionHref(section: CourseSection) {
  if (section.review) return `#b2-r${section.review}`;
  return `#b2-u${section.unit}-${section.view}`;
}

export function DestinationB2Course() {
  const [view, setView] = useState<View>("overview");
  const [unit, setUnit] = useState<UnitId>(1);
  const [review, setReview] = useState<ReviewId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cardsOpen, setCardsOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    u1: true,
    u2: true,
    r1: true,
    u3: true,
    u4: true,
    r2: true,
  });
  const stageRef = useRef<HTMLDivElement>(null);
  const resetRefs = useRef<Record<string, () => void>>({});
  const progress = useProgress();
  const flashcards = useFlashcards();
  const notes = useNotes();
  const { collapsed, toggle: toggleSide } = useSideCollapsed();

  const activeId = review
    ? (`b2-r${review}` as (typeof lessonIds)[number])
    : (`b2-u${unit}-${view}` as (typeof lessonIds)[number]);
  const isRead = progress.isDone(activeId);
  const estimatedMinutes = review
    ? reviewMeta[review].minutes
    : view === "overview"
      ? unitMeta[unit].overviewMin
      : unitMeta[unit].practiceMin;

  const currentIndex = courseSections.findIndex(
    (s) => s.unit === unit && s.view === view && (s.review ?? null) === review,
  );
  const previousSection = currentIndex > 0 ? courseSections[currentIndex - 1] : null;
  const nextSection =
    currentIndex >= 0 && currentIndex < courseSections.length - 1
      ? courseSections[currentIndex + 1]
      : null;

  const openSection = useCallback((section: CourseSection) => {
    setUnit(section.unit);
    setView(section.view);
    setReview(section.review ?? null);
    setMenuOpen(false);
    window.location.hash = sectionHref(section).slice(1);
  }, []);

  const registerReset = (key: string) => (reset: () => void) => {
    resetRefs.current[key] = reset;
  };

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace(/^#/, "");
      const reviewMatch = /^b2-r(\d+)$/.exec(hash);
      if (reviewMatch) {
        const id = Number(reviewMatch[1]) as ReviewId;
        if (reviewMeta[id]) {
          setReview(id);
          setUnit(reviewMeta[id].unit);
          setView("overview");
          return;
        }
      }
      const match = /^b2-u(\d+)-(overview|practice)$/.exec(hash);
      if (!match) return;
      const nextUnit = Number(match[1]) as UnitId;
      if (!unitMeta[nextUnit]) return;
      setReview(null);
      setUnit(nextUnit);
      setView(match[2] as View);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const openNote = (note: Note) => {
    const reviewMatch = /^b2-r(\d+)$/.exec(note.chapterId);
    if (reviewMatch) {
      const id = Number(reviewMatch[1]) as ReviewId;
      if (reviewMeta[id]) {
        openSection({
          unit: reviewMeta[id].unit,
          view: "overview",
          label: `Review ${id}`,
          review: id,
        });
      }
      return;
    }
    const match = /^b2-u(\d+)-(overview|practice)$/.exec(note.chapterId);
    if (!match) return;
    openSection({
      unit: Number(match[1]) as UnitId,
      view: match[2] as View,
      label: match[2] === "overview" ? "Overview" : "Practice",
    });
  };

  function toggleFolder(key: string) {
    setOpenFolders((current) => ({ ...current, [key]: !current[key] }));
  }

  function renderUnitFolder(id: UnitId, folderKey: string) {
    const meta = unitMeta[id];
    const open = openFolders[folderKey];
    const overviewId = `b2-u${id}-overview` as const;
    const practiceId = `b2-u${id}-practice` as const;
    return (
      <li key={`u${id}`}>
        <button
          type="button"
          className="part-toggle"
          aria-expanded={open}
          onClick={() => toggleFolder(folderKey)}
        >
          <svg
            className={`chevron ${open ? "is-open" : ""}`}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="m9 6 6 6-6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <FolderIcon />
          <span className="part-name">
            <span className="d1-part-kicker">{meta.kicker}</span>
            <span>{meta.title}</span>
          </span>
          <span className="count">{progress.countOf([overviewId, practiceId])}/2</span>
        </button>
        {open && (
          <ul className="tree">
            {(
              [
                ["overview", "Overview", overviewId],
                ["practice", "Practice", practiceId],
              ] as const
            ).map(([leaf, label, lessonId]) => (
              <li key={leaf}>
                <a
                  href={`#${lessonId}`}
                  className={`leaf ${!review && unit === id && view === leaf ? "is-active" : ""}`}
                  aria-current={!review && unit === id && view === leaf ? "page" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    openSection({ unit: id, view: leaf, label });
                  }}
                >
                  <FileIcon />
                  <span className="d1-leaf-label">{label}</span>
                  {progress.isDone(lessonId) && (
                    <span className="tick" aria-label="read">
                      ✓
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        )}
      </li>
    );
  }

  function renderReviewFolder(id: ReviewId, folderKey: string) {
    const meta = reviewMeta[id];
    const open = openFolders[folderKey];
    const lessonId = `b2-r${id}` as const;
    return (
      <li key={lessonId}>
        <button
          type="button"
          className="part-toggle"
          aria-expanded={open}
          onClick={() => toggleFolder(folderKey)}
        >
          <svg
            className={`chevron ${open ? "is-open" : ""}`}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="m9 6 6 6-6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <FolderIcon />
          <span className="part-name">
            <span className="d1-part-kicker">Review {id}</span>
            <span>{meta.label.replace(/^Review \d+ · /, "")}</span>
          </span>
          <span className="count">{progress.countOf([lessonId])}/1</span>
        </button>
        {open && (
          <ul className="tree">
            <li>
              <a
                href={`#${lessonId}`}
                className={`leaf ${review === id ? "is-active" : ""}`}
                aria-current={review === id ? "page" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  openSection({
                    unit: meta.unit,
                    view: "overview",
                    label: `Review ${id}`,
                    review: id,
                  });
                }}
              >
                <FileIcon />
                <span className="d1-leaf-label">Exercises</span>
                {progress.isDone(lessonId) && (
                  <span className="tick" aria-label="read">
                    ✓
                  </span>
                )}
              </a>
            </li>
          </ul>
        )}
      </li>
    );
  }

  function renderStage() {
    if (review === 1) return <Review1 onResetReady={registerReset("r1")} />;
    if (review === 2) return <Review2 onResetReady={registerReset("r2")} />;
    if (unit === 1) {
      return view === "overview" ? (
        <Unit1Overview />
      ) : (
        <Unit1Practice onResetReady={registerReset("u1")} />
      );
    }
    if (unit === 2) {
      return view === "overview" ? (
        <Unit2Overview />
      ) : (
        <Unit2Practice onResetReady={registerReset("u2")} />
      );
    }
    if (unit === 3) {
      return view === "overview" ? (
        <Unit3Overview />
      ) : (
        <Unit3Practice onResetReady={registerReset("u3")} />
      );
    }
    return view === "overview" ? (
      <Unit4Overview />
    ) : (
      <Unit4Practice onResetReady={registerReset("u4")} />
    );
  }

  const crumbs = review ? reviewMeta[review].crumb : `Unit ${unit} / ${unitMeta[unit].title}`;
  const resetKey = review ? `r${review}` : `u${unit}`;
  const showReset = Boolean(review) || view === "practice";

  return (
    <div data-page-theme="light" className={`ielts-app d1-app c1-app ${mono.variable}`}>
      <header className="topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? "Close course menu" : "Open course menu"}
            aria-expanded={menuOpen}
            aria-controls="b2-course-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MenuIcon open={menuOpen} />
          </button>
          <a className="brand" href="/ielts-hub" aria-label="Back to IELTS Hub">
            <CourseBookIcon size={22} />
            <span className="brand-name">Destination B2</span>
          </a>
        </div>
        <div className="topbar-right">
          <button
            type="button"
            className="cards-btn notes-btn"
            aria-label={notes.items.length ? `Notes, ${notes.items.length}` : "Notes"}
            onClick={() => setNotesOpen(true)}
          >
            <svg className="notes-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <b className="btn-label">Notes</b>
            {notes.items.length > 0 && <span>{notes.items.length}</span>}
          </button>
          <button
            type="button"
            className="cards-btn"
            aria-label={
              flashcards.items.length ? `Flashcards, ${flashcards.items.length}` : "Flashcards"
            }
            onClick={() => setCardsOpen(true)}
          >
            <FlashcardsStackIcon />
            <span>Flashcards</span>
            {flashcards.items.length > 0 && <span>{flashcards.items.length}</span>}
          </button>
          <span className="d1-top-hint">Units 1–4 published</span>
        </div>
      </header>
      {collapsed && <SideFloat onExpand={toggleSide} />}
      <div className={`shell ${collapsed ? "is-collapsed" : ""}`}>
        {menuOpen && (
          <button
            type="button"
            className="side-backdrop"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
        )}
        <aside
          id="b2-course-menu"
          className={`side ${menuOpen ? "is-open" : ""}`}
          aria-label="Destination B2 course"
        >
          <div className="side-head">
            <CourseBookIcon size={20} />
            <span>Course</span>
            <button
              type="button"
              className="side-collapse"
              aria-label="Collapse course menu"
              title="Collapse menu"
              onClick={toggleSide}
            >
              <ChevronsIcon flipped={false} />
            </button>
          </div>
          <ul className="parts">
            {renderUnitFolder(1, "u1")}
            {renderUnitFolder(2, "u2")}
            {renderReviewFolder(1, "r1")}
            {renderUnitFolder(3, "u3")}
            {renderUnitFolder(4, "u4")}
            {renderReviewFolder(2, "r2")}
          </ul>
          <p className="c1-reference-note" style={{ padding: "0.75rem 1rem", margin: 0 }}>
            Coming soon: Units 5–28, Reviews 3–14, Progress Tests, Reference and Revision Tests.
          </p>
          <div className="progress">
            <span>COURSE PROGRESS</span>
            <strong>
              {progress.countOf(lessonIds)} / {lessonIds.length}
            </strong>
          </div>
        </aside>
        <main className="lesson">
          <div className="lesson-head">
            <p className="crumbs">{crumbs}</p>
            <div className="d1-lesson-tools">
              <ul className="chips" aria-label="About this section">
                <li className="chip y">{estimatedMinutes} min</li>
                <li className="chip y">
                  {review ? "Review" : view === "overview" ? "Overview" : "Practice"}
                </li>
              </ul>
              {showReset && (
                <button
                  type="button"
                  className="d1-btn d1-unit-reset"
                  aria-label={
                    review ? `Reset answers for Review ${review}` : `Reset answers for Unit ${unit}`
                  }
                  onClick={() => resetRefs.current[resetKey]?.()}
                >
                  Reset answers
                </button>
              )}
            </div>
          </div>
          <div ref={stageRef} className="stage">
            {renderStage()}
          </div>
          <StudyTools key={activeId} stageRef={stageRef} chapterIds={[activeId]} />
          <nav className="lesson-foot" aria-label="Lessons">
            {previousSection ? (
              <a
                className="btn"
                href={sectionHref(previousSection)}
                onClick={(event) => {
                  event.preventDefault();
                  openSection(previousSection);
                }}
              >
                ← Back
              </a>
            ) : (
              <span className="btn is-disabled" aria-disabled="true">
                ← Back
              </span>
            )}
            <button
              type="button"
              className={`btn ${isRead ? "is-on" : ""}`}
              aria-pressed={isRead}
              onClick={() => progress.toggle(activeId)}
            >
              {isRead ? "✓ Read" : "Mark as read"}
            </button>
            {nextSection ? (
              <a
                className="btn primary"
                href={sectionHref(nextSection)}
                onClick={(event) => {
                  event.preventDefault();
                  openSection(nextSection);
                }}
              >
                Next: {nextSection.label} →
              </a>
            ) : (
              <span className="btn primary is-disabled" aria-disabled="true">
                End of available lessons
              </span>
            )}
          </nav>
        </main>
      </div>
      {cardsOpen && <FlashcardsPanel onClose={() => setCardsOpen(false)} />}
      {notesOpen && (
        <NotesPanel
          labels={noteLabels}
          order={lessonIds}
          canOpen={(note) => lessonIds.includes(note.chapterId as (typeof lessonIds)[number])}
          onOpen={openNote}
          onClose={() => setNotesOpen(false)}
        />
      )}
    </div>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg className="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
        fill="var(--green)"
      />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg className="icon file" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 3.5h6.5L18 8v11.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1Z M13 3.5V8.5h5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
