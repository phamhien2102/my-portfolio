"use client";

import { useEffect, useRef, useState } from "react";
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
import "../ielts.css";
import "../destination/destination.css";

const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbm",
  display: "swap",
});

type View = "overview" | "practice";
const useProgress = createChecklist("destination-c1-c2-read");
const lessonIds = ["c1-u1-overview", "c1-u1-practice"] as const;

export function DestinationC1C2Course() {
  const [view, setView] = useState<View>("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cardsOpen, setCardsOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [unitOpen, setUnitOpen] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const { collapsed, toggle: toggleSide } = useSideCollapsed();
  const progress = useProgress();
  const flashcards = useFlashcards();
  const notes = useNotes();
  const activeId = `c1-u1-${view}`;
  const isRead = progress.isDone(activeId);

  useEffect(() => {
    const syncView = () =>
      setView(window.location.hash === "#c1-u1-practice" ? "practice" : "overview");
    syncView();
    window.addEventListener("hashchange", syncView);
    return () => window.removeEventListener("hashchange", syncView);
  }, []);

  function open(next: View) {
    setView(next);
    setMenuOpen(false);
    window.history.replaceState(null, "", `#c1-u1-${next}`);
  }

  function openNote(note: Note) {
    open(note.chapterId === "c1-u1-practice" ? "practice" : "overview");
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
            <span aria-hidden="true">✎</span>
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
          <span className="d1-top-hint">Unit 1 of 26</span>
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
                aria-expanded={unitOpen}
                onClick={() => setUnitOpen(!unitOpen)}
              >
                <svg
                  className={`chevron ${unitOpen ? "is-open" : ""}`}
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
                <span className="count">{progress.countOf(lessonIds)}/2</span>
              </button>
              {unitOpen && (
                <ul className="tree">
                  {(["overview", "practice"] as const).map((item) => (
                    <li key={item}>
                      <a
                        href={`#c1-u1-${item}`}
                        className={`leaf ${view === item ? "is-active" : ""}`}
                        aria-current={view === item ? "page" : undefined}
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
          </ul>
          <p className="d1-upcoming">
            <strong>Coming soon</strong> · Unit 2 Thinking and learning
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
            <p className="crumbs">Unit 1 / Present time</p>
            <ul className="chips">
              <li className="chip y">{view === "overview" ? "Overview" : "Practice"}</li>
            </ul>
          </div>
          <div ref={stageRef} className="stage">
            <Unit1 view={view} />
          </div>
          <StudyTools key={activeId} stageRef={stageRef} chapterIds={[activeId]} />
          <nav className="lesson-foot" aria-label="Lessons">
            <button
              type="button"
              className="btn"
              disabled={view === "overview"}
              onClick={() => open("overview")}
            >
              ← Overview
            </button>
            <button
              type="button"
              className={`btn ${isRead ? "is-on" : ""}`}
              aria-pressed={isRead}
              onClick={() => progress.toggle(activeId)}
            >
              {isRead ? "✓ Read" : "Mark as read"}
            </button>
            <button
              type="button"
              className="btn primary"
              disabled={view === "practice"}
              onClick={() => open("practice")}
            >
              Practice →
            </button>
          </nav>
        </main>
      </div>
      {cardsOpen && <FlashcardsPanel onClose={() => setCardsOpen(false)} />}
      {notesOpen && (
        <NotesPanel
          labels={{ "c1-u1-overview": "Unit 1 · Overview", "c1-u1-practice": "Unit 1 · Practice" }}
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
