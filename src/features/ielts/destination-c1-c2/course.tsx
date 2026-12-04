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
import { Unit1 } from "./unit-1";
import { Unit2Overview } from "./unit-2-overview";
import { Unit2Practice } from "./unit-2-practice";
import { Review1 } from "./review-1";
import { Unit3Overview } from "./unit-3-overview";
import { Unit3Practice } from "./unit-3-practice";
import "../ielts.css";
import "../destination/destination.css";

const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbm",
  display: "swap",
});

type View = "overview" | "practice";
type CourseSection = { unit: 1 | 2 | 3; view: View; label: string; review?: boolean };
const courseSections: CourseSection[] = [
  { unit: 1, view: "overview", label: "Overview" },
  { unit: 1, view: "practice", label: "Practice" },
  { unit: 2, view: "overview", label: "Unit 2 Overview" },
  { unit: 2, view: "practice", label: "Practice" },
  { unit: 2, view: "overview", label: "Review 1", review: true },
  { unit: 3, view: "overview", label: "Overview" },
  { unit: 3, view: "practice", label: "Practice" },
];
const useProgress = createChecklist("destination-c1-c2-read");
const lessonIds = [
  "c1-u1-overview",
  "c1-u1-practice",
  "c1-u2-overview",
  "c1-u2-practice",
  "c1-r1",
  "c1-u3-overview",
  "c1-u3-practice",
] as const;

export function DestinationC1C2Course() {
  const [view, setView] = useState<View>("overview");
  const [unit, setUnit] = useState<1 | 2 | 3>(1);
  const [review, setReview] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cardsOpen, setCardsOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [unit1Open, setUnit1Open] = useState(true);
  const [unit2Open, setUnit2Open] = useState(true);
  const [reviewsOpen, setReviewsOpen] = useState(true);
  const [unit3Open, setUnit3Open] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const unit1ResetRef = useRef<() => void>(() => {});
  const unit2ResetRef = useRef<() => void>(() => {});
  const unit3ResetRef = useRef<() => void>(() => {});
  const registerUnit1Reset = useCallback((reset: () => void) => {
    unit1ResetRef.current = reset;
  }, []);
  const registerUnit2Reset = useCallback((reset: () => void) => {
    unit2ResetRef.current = reset;
  }, []);
  const registerUnit3Reset = useCallback((reset: () => void) => {
    unit3ResetRef.current = reset;
  }, []);
  const { collapsed, toggle: toggleSide } = useSideCollapsed();
  const progress = useProgress();
  const flashcards = useFlashcards();
  const notes = useNotes();
  const activeId = review ? "c1-r1" : `c1-u${unit}-${view}`;
  const isRead = progress.isDone(activeId);
  const activeSectionIndex = courseSections.findIndex(
    (section) =>
      section.unit === unit && section.view === view && Boolean(section.review) === review,
  );
  const previousSection = courseSections[activeSectionIndex - 1];
  const nextSection = courseSections[activeSectionIndex + 1];
  const estimatedMinutes = review
    ? 25
    : unit === 1
      ? view === "overview"
        ? 12
        : 25
      : unit === 2
        ? view === "overview"
          ? 10
          : 30
        : view === "overview"
          ? 12
          : 35;

  useEffect(() => {
    const syncView = () => {
      const hash = window.location.hash;
      setReview(hash === "#c1-r1");
      setUnit(
        hash.startsWith("#c1-u3-") ? 3 : hash === "#c1-r1" || hash.startsWith("#c1-u2-") ? 2 : 1,
      );
      setView(hash.endsWith("-practice") ? "practice" : "overview");
    };
    syncView();
    window.addEventListener("hashchange", syncView);
    return () => window.removeEventListener("hashchange", syncView);
  }, []);

  function open(next: View) {
    setReview(false);
    setUnit(1);
    setView(next);
    setMenuOpen(false);
    window.history.replaceState(null, "", `#c1-u1-${next}`);
  }

  function openUnit2Overview() {
    setReview(false);
    setUnit(2);
    setView("overview");
    setMenuOpen(false);
    window.history.replaceState(null, "", "#c1-u2-overview");
  }

  function openUnit2Practice() {
    setReview(false);
    setUnit(2);
    setView("practice");
    setMenuOpen(false);
    window.history.replaceState(null, "", "#c1-u2-practice");
  }

  function openSection(section: CourseSection) {
    setReview(Boolean(section.review));
    setUnit(section.unit);
    setView(section.view);
    setMenuOpen(false);
    window.history.replaceState(
      null,
      "",
      section.review ? "#c1-r1" : `#c1-u${section.unit}-${section.view}`,
    );
  }

  function openNote(note: Note) {
    const target = courseSections.find((section) =>
      section.review
        ? note.chapterId === "c1-r1"
        : note.chapterId === `c1-u${section.unit}-${section.view}`,
    );
    if (target) openSection(target);
    setNotesOpen(false);
    window.setTimeout(
      () =>
        document
          .querySelector<HTMLElement>(`[data-note-id="${CSS.escape(note.id)}"]`)
          ?.scrollIntoView({ block: "center" }),
      250,
    );
  }

  return (
    <div data-page-theme="light" className={`ielts-app d1-app c1-app ${mono.variable}`}>
      <header className="topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? "Close course menu" : "Open course menu"}
            aria-expanded={menuOpen}
            aria-controls="c1-course-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MenuIcon open={menuOpen} />
          </button>
          <a className="brand" href="/ielts-hub" aria-label="Back to IELTS Hub">
            <CourseBookIcon size={22} />
            <span className="brand-name">Destination C1 &amp; C2</span>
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
          <span className="d1-top-hint">{review ? "Review 1" : `Unit ${unit} of 26`}</span>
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
          id="c1-course-menu"
          className={`side ${menuOpen ? "is-open" : ""}`}
          aria-label="Destination C1 and C2 course"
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
            <li>
              <button
                type="button"
                className="part-toggle"
                aria-expanded={unit1Open}
                onClick={() => setUnit1Open(!unit1Open)}
              >
                <svg
                  className={`chevron ${unit1Open ? "is-open" : ""}`}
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
                  <span className="d1-part-kicker">Unit 1 · Grammar</span>
                  <span>Present time</span>
                </span>
                <span className="count">
                  {progress.countOf(["c1-u1-overview", "c1-u1-practice"])}/2
                </span>
              </button>
              {unit1Open && (
                <ul className="tree">
                  {(["overview", "practice"] as const).map((item) => (
                    <li key={item}>
                      <a
                        href={`#c1-u1-${item}`}
                        className={`leaf ${unit === 1 && view === item ? "is-active" : ""}`}
                        aria-current={unit === 1 && view === item ? "page" : undefined}
                        onClick={(event) => {
                          event.preventDefault();
                          open(item);
                        }}
                      >
                        <FileIcon />
                        <span className="d1-leaf-label">
                          {item === "overview" ? "Overview" : "Practice"}
                        </span>
                        {progress.isDone(`c1-u1-${item}`) && (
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
            <li>
              <button
                type="button"
                className="part-toggle"
                aria-expanded={unit2Open}
                onClick={() => setUnit2Open(!unit2Open)}
              >
                <svg
                  className={`chevron ${unit2Open ? "is-open" : ""}`}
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
                  <span className="d1-part-kicker">Unit 2 · Vocabulary</span>
                  <span>Thinking and learning</span>
                </span>
                <span className="count">
                  {progress.countOf(["c1-u2-overview", "c1-u2-practice"])}/2
                </span>
              </button>
              {unit2Open && (
                <ul className="tree">
                  {(["overview", "practice"] as const).map((item) => (
                    <li key={item}>
                      <a
                        href={`#c1-u2-${item}`}
                        className={`leaf ${unit === 2 && view === item ? "is-active" : ""}`}
                        aria-current={unit === 2 && view === item ? "page" : undefined}
                        onClick={(event) => {
                          event.preventDefault();
                          if (item === "overview") openUnit2Overview();
                          else openUnit2Practice();
                        }}
                      >
                        <FileIcon />
                        <span className="d1-leaf-label">
                          {item === "overview" ? "Overview" : "Practice"}
                        </span>
                        {progress.isDone(`c1-u2-${item}`) && (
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
            <li>
              <button
                type="button"
                className="part-toggle"
                aria-expanded={reviewsOpen}
                onClick={() => setReviewsOpen(!reviewsOpen)}
              >
                <svg
                  className={`chevron ${reviewsOpen ? "is-open" : ""}`}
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
                <span className="part-name">Reviews</span>
                <span className="count">{progress.countOf(["c1-r1"])}/1</span>
              </button>
              {reviewsOpen && (
                <ul className="tree">
                  <li>
                    <a
                      href="#c1-r1"
                      className={`leaf ${review ? "is-active" : ""}`}
                      aria-current={review ? "page" : undefined}
                      onClick={(event) => {
                        event.preventDefault();
                        openSection({ unit: 2, view: "overview", label: "Review 1", review: true });
                      }}
                    >
                      <FileIcon />
                      <span className="d1-leaf-label">Review 1 · Units 1 and 2</span>
                      {progress.isDone("c1-r1") && (
                        <span className="tick" aria-label="read">
                          ✓
                        </span>
                      )}
                    </a>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <button
                type="button"
                className="part-toggle"
                aria-expanded={unit3Open}
                onClick={() => setUnit3Open(!unit3Open)}
              >
                <svg
                  className={`chevron ${unit3Open ? "is-open" : ""}`}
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
                  <span className="d1-part-kicker">Unit 3 · Grammar</span>
                  <span>Past time</span>
                </span>
                <span className="count">
                  {progress.countOf(["c1-u3-overview", "c1-u3-practice"])}/2
                </span>
              </button>
              {unit3Open && (
                <ul className="tree">
                  {(["overview", "practice"] as const).map((item) => (
                    <li key={item}>
                      <a
                        href={`#c1-u3-${item}`}
                        className={`leaf ${unit === 3 && view === item && !review ? "is-active" : ""}`}
                        aria-current={unit === 3 && view === item && !review ? "page" : undefined}
                        onClick={(event) => {
                          event.preventDefault();
                          openSection({
                            unit: 3,
                            view: item,
                            label: item === "overview" ? "Overview" : "Practice",
                          });
                        }}
                      >
                        <FileIcon />
                        <span className="d1-leaf-label">
                          {item === "overview" ? "Overview" : "Practice"}
                        </span>
                        {progress.isDone(`c1-u3-${item}`) && (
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
          </ul>
          <p className="d1-upcoming">
            <strong>Coming soon</strong> · Unit 4 Change and technology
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
            <p className="crumbs">
              {review
                ? "Review 1 / Units 1 and 2"
                : unit === 1
                  ? "Unit 1 / Present time"
                  : unit === 2
                    ? "Unit 2 / Thinking and learning"
                    : "Unit 3 / Past time"}
            </p>
            <div className="d1-lesson-tools">
              <ul className="chips" aria-label="About this section">
                <li className="chip y">{estimatedMinutes} min</li>
                <li className="chip y">
                  {review ? "Review" : view === "overview" ? "Overview" : "Practice"}
                </li>
              </ul>
              {view === "practice" && (
                <button
                  type="button"
                  className="d1-btn d1-unit-reset"
                  aria-label={`Reset answers for Unit ${unit}`}
                  onClick={() =>
                    unit === 1
                      ? unit1ResetRef.current()
                      : unit === 2
                        ? unit2ResetRef.current()
                        : unit3ResetRef.current()
                  }
                >
                  Reset answers
                </button>
              )}
            </div>
          </div>
          <div ref={stageRef} className="stage">
            {review ? (
              <Review1 />
            ) : unit === 1 ? (
              <Unit1 view={view} onResetReady={registerUnit1Reset} />
            ) : view === "overview" ? (
              unit === 2 ? (
                <Unit2Overview />
              ) : (
                <Unit3Overview />
              )
            ) : unit === 2 ? (
              <Unit2Practice onResetReady={registerUnit2Reset} />
            ) : (
              <Unit3Practice onResetReady={registerUnit3Reset} />
            )}
          </div>
          <StudyTools key={activeId} stageRef={stageRef} chapterIds={[activeId]} />
          <nav className="lesson-foot" aria-label="Lessons">
            {previousSection ? (
              <a
                className="btn"
                href={
                  previousSection.review
                    ? "#c1-r1"
                    : `#c1-u${previousSection.unit}-${previousSection.view}`
                }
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
                href={
                  nextSection.review ? "#c1-r1" : `#c1-u${nextSection.unit}-${nextSection.view}`
                }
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
          labels={{
            "c1-u1-overview": "Unit 1 · Overview",
            "c1-u1-practice": "Unit 1 · Practice",
            "c1-u2-overview": "Unit 2 · Overview",
            "c1-u2-practice": "Unit 2 · Practice",
            "c1-r1": "Review 1",
            "c1-u3-overview": "Unit 3 · Overview",
            "c1-u3-practice": "Unit 3 · Practice",
          }}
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
