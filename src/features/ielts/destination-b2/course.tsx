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
import { Unit5Overview } from "./unit-5-overview";
import { Unit5Practice } from "./unit-5-practice";
import { Unit6Overview } from "./unit-6-overview";
import { Unit6Practice } from "./unit-6-practice";
import { Unit7Overview } from "./unit-7-overview";
import { Unit7Practice } from "./unit-7-practice";
import { Unit8Overview } from "./unit-8-overview";
import { Unit8Practice } from "./unit-8-practice";
import { Unit9Overview } from "./unit-9-overview";
import { Unit9Practice } from "./unit-9-practice";
import { Unit10Overview } from "./unit-10-overview";
import { Unit10Practice } from "./unit-10-practice";
import { Unit11Overview } from "./unit-11-overview";
import { Unit11Practice } from "./unit-11-practice";
import { Unit12Overview } from "./unit-12-overview";
import { Unit12Practice } from "./unit-12-practice";
import { Review1 } from "./review-1";
import { Review2 } from "./review-2";
import { Review3 } from "./review-3";
import { Review4 } from "./review-4";
import { Review5 } from "./review-5";
import "../ielts.css";
import "../destination/destination.css";
import "../destination-c1-c2/course.css";

const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbm",
  display: "swap",
});

type View = "overview" | "practice";
type UnitId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
type ReviewId = 1 | 2 | 3 | 4 | 5;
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
  5: {
    kicker: "Unit 5 · Grammar",
    title: "Future time",
    overviewMin: 14,
    practiceMin: 32,
  },
  6: {
    kicker: "Unit 6 · Vocabulary",
    title: "Science and technology",
    overviewMin: 10,
    practiceMin: 28,
  },
  7: {
    kicker: "Unit 7 · Grammar",
    title: "Articles, countable nouns and quantifiers",
    overviewMin: 14,
    practiceMin: 32,
  },
  8: {
    kicker: "Unit 8 · Vocabulary",
    title: "The media",
    overviewMin: 10,
    practiceMin: 28,
  },
  9: {
    kicker: "Unit 9 · Grammar",
    title: "Conditionals",
    overviewMin: 14,
    practiceMin: 32,
  },
  10: {
    kicker: "Unit 10 · Vocabulary",
    title: "People and society",
    overviewMin: 10,
    practiceMin: 28,
  },
  11: {
    kicker: "Unit 11 · Grammar",
    title: "Comparatives, so, such, enough, too",
    overviewMin: 14,
    practiceMin: 32,
  },
  12: {
    kicker: "Unit 12 · Vocabulary",
    title: "The law and crime",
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
  3: {
    label: "Review 3 · Units 5 and 6",
    crumb: "Review 3 / Units 5 and 6",
    unit: 6,
    minutes: 35,
  },
  4: {
    label: "Review 4 · Units 7 and 8",
    crumb: "Review 4 / Units 7 and 8",
    unit: 8,
    minutes: 35,
  },
  5: {
    label: "Review 5 · Units 9 and 10",
    crumb: "Review 5 / Units 9 and 10",
    unit: 10,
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
  { unit: 5, view: "overview", label: "Overview" },
  { unit: 5, view: "practice", label: "Practice" },
  { unit: 6, view: "overview", label: "Overview" },
  { unit: 6, view: "practice", label: "Practice" },
  { unit: 6, view: "overview", label: "Review 3", review: 3 },
  { unit: 7, view: "overview", label: "Overview" },
  { unit: 7, view: "practice", label: "Practice" },
  { unit: 8, view: "overview", label: "Overview" },
  { unit: 8, view: "practice", label: "Practice" },
  { unit: 8, view: "overview", label: "Review 4", review: 4 },
  { unit: 9, view: "overview", label: "Overview" },
  { unit: 9, view: "practice", label: "Practice" },
  { unit: 10, view: "overview", label: "Overview" },
  { unit: 10, view: "practice", label: "Practice" },
  { unit: 10, view: "overview", label: "Review 5", review: 5 },
  { unit: 11, view: "overview", label: "Overview" },
  { unit: 11, view: "practice", label: "Practice" },
  { unit: 12, view: "overview", label: "Overview" },
  { unit: 12, view: "practice", label: "Practice" },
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
  "b2-u5-overview",
  "b2-u5-practice",
  "b2-u6-overview",
  "b2-u6-practice",
  "b2-r3",
  "b2-u7-overview",
  "b2-u7-practice",
  "b2-u8-overview",
  "b2-u8-practice",
  "b2-r4",
  "b2-u9-overview",
  "b2-u9-practice",
  "b2-u10-overview",
  "b2-u10-practice",
  "b2-r5",
  "b2-u11-overview",
  "b2-u11-practice",
  "b2-u12-overview",
  "b2-u12-practice",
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
  "b2-u5-overview": "Unit 5 · Overview",
  "b2-u5-practice": "Unit 5 · Practice",
  "b2-u6-overview": "Unit 6 · Overview",
  "b2-u6-practice": "Unit 6 · Practice",
  "b2-r3": "Review 3",
  "b2-u7-overview": "Unit 7 · Overview",
  "b2-u7-practice": "Unit 7 · Practice",
  "b2-u8-overview": "Unit 8 · Overview",
  "b2-u8-practice": "Unit 8 · Practice",
  "b2-r4": "Review 4",
  "b2-u9-overview": "Unit 9 · Overview",
  "b2-u9-practice": "Unit 9 · Practice",
  "b2-u10-overview": "Unit 10 · Overview",
  "b2-u10-practice": "Unit 10 · Practice",
  "b2-r5": "Review 5",
  "b2-u11-overview": "Unit 11 · Overview",
  "b2-u11-practice": "Unit 11 · Practice",
  "b2-u12-overview": "Unit 12 · Overview",
  "b2-u12-practice": "Unit 12 · Practice",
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
    u5: true,
    u6: true,
    r3: true,
    u7: true,
    u8: true,
    r4: true,
    u9: true,
    u10: true,
    r5: true,
    u11: true,
    u12: true,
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
    if (review === 3) return <Review3 onResetReady={registerReset("r3")} />;
    if (review === 4) return <Review4 onResetReady={registerReset("r4")} />;
    if (review === 5) return <Review5 onResetReady={registerReset("r5")} />;
    const overviews = {
      1: <Unit1Overview />,
      2: <Unit2Overview />,
      3: <Unit3Overview />,
      4: <Unit4Overview />,
      5: <Unit5Overview />,
      6: <Unit6Overview />,
      7: <Unit7Overview />,
      8: <Unit8Overview />,
      9: <Unit9Overview />,
      10: <Unit10Overview />,
      11: <Unit11Overview />,
      12: <Unit12Overview />,
    } as const;
    const practices = {
      1: <Unit1Practice onResetReady={registerReset("u1")} />,
      2: <Unit2Practice onResetReady={registerReset("u2")} />,
      3: <Unit3Practice onResetReady={registerReset("u3")} />,
      4: <Unit4Practice onResetReady={registerReset("u4")} />,
      5: <Unit5Practice onResetReady={registerReset("u5")} />,
      6: <Unit6Practice onResetReady={registerReset("u6")} />,
      7: <Unit7Practice onResetReady={registerReset("u7")} />,
      8: <Unit8Practice onResetReady={registerReset("u8")} />,
      9: <Unit9Practice onResetReady={registerReset("u9")} />,
      10: <Unit10Practice onResetReady={registerReset("u10")} />,
      11: <Unit11Practice onResetReady={registerReset("u11")} />,
      12: <Unit12Practice onResetReady={registerReset("u12")} />,
    } as const;
    return view === "overview" ? overviews[unit] : practices[unit];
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
          <span className="d1-top-hint">Units 1–12 published</span>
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
            {renderUnitFolder(5, "u5")}
            {renderUnitFolder(6, "u6")}
            {renderReviewFolder(3, "r3")}
            {renderUnitFolder(7, "u7")}
            {renderUnitFolder(8, "u8")}
            {renderReviewFolder(4, "r4")}
            {renderUnitFolder(9, "u9")}
            {renderUnitFolder(10, "u10")}
            {renderReviewFolder(5, "r5")}
            {renderUnitFolder(11, "u11")}
            {renderUnitFolder(12, "u12")}
          </ul>
          <p className="c1-reference-note" style={{ padding: "0.75rem 1rem", margin: 0 }}>
            Coming soon: Units 13–28, Reviews 6–14, Progress Tests, Reference and Revision Tests.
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
