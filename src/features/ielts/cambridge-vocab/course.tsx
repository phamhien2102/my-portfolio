"use client";

import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Montserrat } from "next/font/google";

import { FloatingAudioPlayer } from "@/components/ui/floating-audio-player";
import { createChecklist } from "@/lib/checklist";
import { cn } from "@/lib/cn";

import { FlashcardsPanel } from "../components/flashcards-panel";
import { NotesPanel } from "../components/notes-panel";
import { StudyTools } from "../components/study-tools";
import { useFlashcards, useNotes, type Note } from "../lib/study-store";
import { CourseBookIcon, FlashcardsStackIcon } from "../official/official-icons";
import "../ielts.css";
import "./course.css";
import { audioStore } from "./audio-store";
import { ComingSoon } from "./coming-soon";
import { CV_PARTS, CV_TITLE, cvUnitSubtitle, type CvChapterMeta, type CvPart } from "./data";
import { Unit1Families } from "./unit-1-families";
import { Unit1Relationships } from "./unit-1-relationships";
import { Unit1Test } from "./unit-1-test";
import { Unit2Body } from "./unit-2-body";
import { Unit2Mind } from "./unit-2-mind";
import { Unit2Test } from "./unit-2-test";
import { Unit3Diet } from "./unit-3-diet";
import { Unit3Health } from "./unit-3-health";
import { Unit3Test } from "./unit-3-test";
import { Unit4Leisure } from "./unit-4-leisure";
import { Unit4Life } from "./unit-4-life";
import { Unit4Test } from "./unit-4-test";
import { Unit5Education } from "./unit-5-education";
import { Unit5Research } from "./unit-5-research";
import { Unit5Study } from "./unit-5-study";
import { Unit5Test } from "./unit-5-test";
import { Unit6Language } from "./unit-6-language";
import { Unit6Linguistics } from "./unit-6-linguistics";
import { Unit6Test } from "./unit-6-test";
import { Unit7Tourism } from "./unit-7-tourism";
import { Unit7Travel } from "./unit-7-travel";
import { Unit7Test } from "./unit-7-test";

const sans = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "700", "800"],
  variable: "--font-cv",
  display: "swap",
});

const useProgress = createChecklist("cambridge-vocab-read");

type FlatChapter = CvChapterMeta & { part: CvPart };

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

const readHash = () => window.location.hash;
const serverHash = () => "";

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/**
 * /ielts-hub/cambridge-vocab — Cambridge Vocabulary for IELTS course shell.
 * Book-page layout with a right Contents drawer (no sticky left tree).
 */
export function CambridgeVocabCourse() {
  const outline = CV_PARTS;
  const flat = useMemo<FlatChapter[]>(
    () => outline.flatMap((part) => part.chapters.map((chapter) => ({ ...chapter, part }))),
    [outline],
  );
  const unlocked = useMemo(() => flat.filter((chapter) => !chapter.locked), [flat]);

  const hash = useSyncExternalStore(subscribeHash, readHash, serverHash);
  const raw = safeDecode(hash.slice(1));
  const active = useMemo(() => {
    const exact = flat.find((chapter) => chapter.id === raw);
    if (exact) return exact;
    const part = outline.find((entry) => entry.id === raw);
    const first = part && flat.find((chapter) => chapter.part.id === part.id && !chapter.locked);
    return first ?? unlocked[0] ?? flat[0];
  }, [flat, outline, raw, unlocked]);

  const menuIndex = unlocked.findIndex((chapter) => chapter.id === active.id);
  const prevChapter = menuIndex > 0 ? unlocked[menuIndex - 1] : undefined;
  const nextChapter =
    menuIndex >= 0 && menuIndex < unlocked.length - 1 ? unlocked[menuIndex + 1] : undefined;

  const stageRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [menuOpen, setMenuOpen] = useState(false);
  const [cardsOpen, setCardsOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const progress = useProgress();
  const flashcards = useFlashcards();
  const notes = useNotes();
  const lessonIds = useMemo(() => unlocked.map(({ id }) => id), [unlocked]);
  const chapterOrder = useMemo(() => flat.map(({ id }) => id), [flat]);
  const chapterLabels = useMemo(
    () =>
      Object.fromEntries(
        flat.map((chapter) => [
          chapter.id,
          `${chapter.part.kind === "Test" ? chapter.part.number : `Unit ${chapter.part.number}`} · ${chapter.label}`,
        ]),
      ),
    [flat],
  );
  const doneTotal = lessonIds.filter(progress.isDone).length;
  const isDone = !active.locked && progress.isDone(active.id);

  function openNote(note: Note) {
    setNotesOpen(false);
    if (window.location.hash !== `#${note.chapterId}`) {
      window.location.hash = note.chapterId;
    }
    window.setTimeout(() => {
      const target = document.querySelector<HTMLElement>(`[data-note-id="${CSS.escape(note.id)}"]`);
      if (!target) return;
      target.scrollIntoView({ block: "center" });
      target.classList.add("note-flash");
      window.setTimeout(() => target.classList.remove("note-flash"), 1800);
    }, 250);
  }

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    for (const el of stage.querySelectorAll<HTMLElement>(":scope > section.chapter")) {
      el.hidden = el.id !== active.id;
    }
  }, [active.id]);

  useEffect(() => {
    if (active.locked) return;
    document.getElementById(active.id)?.scrollIntoView({ block: "start" });
  }, [active.id, active.locked]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable], [role=dialog]")) return;
      const to =
        event.key === "ArrowRight"
          ? nextChapter
          : event.key === "ArrowLeft"
            ? prevChapter
            : undefined;
      if (to) window.location.hash = to.id;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, nextChapter, prevChapter]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const unitLabel = active.part.kind === "Test" ? active.part.number : `Unit ${active.part.number}`;

  return (
    <div data-page-theme="light" className={cn("ielts-app", "d1-app", "cv-app", sans.variable)}>
      <header className="topbar">
        <div className="topbar-left">
          <a className="brand" href="/ielts-hub" aria-label="Back to ielts-hub">
            <CourseBookIcon size={22} />
            <span className="brand-name">
              <span>{CV_TITLE}</span>
            </span>
          </a>
        </div>
        <div className="topbar-right">
          <button
            type="button"
            className="cards-btn notes-btn"
            aria-label={notes.items.length ? `Notes, ${notes.items.length}` : "Notes"}
            onClick={() => setNotesOpen(true)}
          >
            <CvNotesIcon />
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
          <span className="d1-top-hint">Units 1–25 · Tests 1–5</span>
          <button
            type="button"
            className="cv-contents-btn"
            aria-label={menuOpen ? "Close contents" : "Open contents"}
            aria-expanded={menuOpen}
            aria-controls="cambridge-vocab-tree"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
            <span>Contents</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <button
          type="button"
          className="cv-drawer-backdrop"
          aria-label="Close contents"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside
        id="cambridge-vocab-tree"
        className={cn("cv-drawer", menuOpen && "is-open")}
        aria-label="Course contents"
        aria-hidden={!menuOpen}
      >
        <div className="side-head">
          <FolderIcon />
          <span>Contents</span>
          <button
            type="button"
            className="cv-drawer-close"
            aria-label="Close contents"
            onClick={() => setMenuOpen(false)}
          >
            <MenuIcon open />
          </button>
        </div>

        <ul className="parts">
          {outline.map((part) => {
            const open = expanded[part.id] ?? part.id === active.part.id;
            const readable = part.chapters.filter((chapter) => !chapter.locked);
            const done = readable.filter((chapter) => progress.isDone(chapter.id)).length;
            return (
              <li key={part.id}>
                <button
                  type="button"
                  className="part-toggle"
                  aria-expanded={open}
                  onClick={() => setExpanded((state) => ({ ...state, [part.id]: !open }))}
                >
                  <Chevron open={open} />
                  <FolderIcon />
                  <span className="part-name">
                    <span className="d1-part-kicker">
                      {part.kind === "Test" ? part.number : `Unit ${part.number}`}
                    </span>
                    <span>{part.name}</span>
                  </span>
                  <span className="count">
                    {done}/{Math.max(readable.length, 1)}
                  </span>
                </button>
                {open && (
                  <ul className="tree">
                    {part.chapters.map((chapter) =>
                      chapter.locked ? (
                        <li key={chapter.id}>
                          <span className="leaf is-locked" title="Coming soon" aria-disabled="true">
                            <LockIcon />
                            <span className="d1-leaf-label">{chapter.label}</span>
                          </span>
                        </li>
                      ) : (
                        <li key={chapter.id}>
                          <a
                            href={`#${chapter.id}`}
                            aria-current={chapter.id === active.id ? "page" : undefined}
                            className={cn("leaf", chapter.id === active.id && "is-active")}
                            onClick={() => setMenuOpen(false)}
                          >
                            <FileIcon />
                            <span className="d1-leaf-label">{chapter.label}</span>
                            {progress.isDone(chapter.id) && (
                              <span className="tick" aria-label="read">
                                ✓
                              </span>
                            )}
                          </a>
                        </li>
                      ),
                    )}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        <p className="d1-upcoming">
          <strong>Coming soon</strong> · Units 8–25 keep topic sections + test practice from the Map
          of the book
        </p>

        <div className="progress">
          <span>COURSE PROGRESS</span>
          <strong>
            {doneTotal} / {lessonIds.length}
          </strong>
        </div>
      </aside>

      <div className="shell cv-shell">
        <main className="lesson cv-page">
          <header className="cv-page-banner">
            <span className="cv-page-number">
              {active.part.kind === "Test"
                ? active.part.number.replace(/^T/, "")
                : active.part.number}
            </span>
            <span className="cv-page-title">{active.part.name}</span>
            {active.part.kind === "Unit" ? (
              <p className="cv-page-subtitle">{cvUnitSubtitle(active.part.number)}</p>
            ) : (
              <p className="cv-page-subtitle">{active.label}</p>
            )}
          </header>

          <p className="cv-page-crumb crumbs">
            <span>{unitLabel}</span> · <span>{active.label}</span>
          </p>

          <div ref={stageRef} className="stage">
            <Unit1Relationships />
            <Unit1Families />
            <Unit1Test />
            <Unit2Body />
            <Unit2Mind />
            <Unit2Test />
            <Unit3Diet />
            <Unit3Health />
            <Unit3Test />
            <Unit4Life />
            <Unit4Leisure />
            <Unit4Test />
            <Unit5Study />
            <Unit5Education />
            <Unit5Research />
            <Unit5Test />
            <Unit6Language />
            <Unit6Linguistics />
            <Unit6Test />
            <Unit7Tourism />
            <Unit7Travel />
            <Unit7Test />
            {outline
              .filter(
                (part) =>
                  part.id !== "cv-unit-1" &&
                  part.id !== "cv-unit-2" &&
                  part.id !== "cv-unit-3" &&
                  part.id !== "cv-unit-4" &&
                  part.id !== "cv-unit-5" &&
                  part.id !== "cv-unit-6" &&
                  part.id !== "cv-unit-7",
              )
              .flatMap((part) =>
                part.chapters.map((chapter) => (
                  <Fragment key={chapter.id}>
                    <section id={chapter.id} className="chapter" hidden>
                      <ComingSoon title={`${part.name} · ${chapter.label}`} />
                    </section>
                  </Fragment>
                )),
              )}
          </div>

          {!active.locked && (
            <StudyTools key={active.id} stageRef={stageRef} chapterIds={[active.id]} />
          )}

          <nav className="lesson-foot" aria-label="Chapters">
            {prevChapter ? (
              <a className="btn" href={`#${prevChapter.id}`}>
                ← Back
              </a>
            ) : (
              <span className="btn is-disabled" aria-disabled="true">
                ← Back
              </span>
            )}
            <button
              type="button"
              className={cn("btn", isDone && "is-on")}
              aria-pressed={isDone}
              disabled={active.locked}
              onClick={() => progress.setMany([active.id], !isDone)}
            >
              {isDone ? "✓ Read" : "Mark as read"}
            </button>
            {nextChapter ? (
              <a className="btn primary" href={`#${nextChapter.id}`}>
                Next: {nextChapter.label} →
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
          labels={chapterLabels}
          order={chapterOrder}
          canOpen={(note) => chapterOrder.includes(note.chapterId)}
          onOpen={openNote}
          onClose={() => setNotesOpen(false)}
        />
      )}

      <p className="colophon">
        Based on Cambridge Vocabulary for IELTS by Pauline Cullen (Cambridge University Press).
        Units 1–7 are interactive in this build; later units unlock as content is added.
      </p>

      <FloatingAudioPlayer
        store={audioStore}
        className="cv-floating-audio"
        formatTitle={(label) => `Track ${label}`}
        regionLabel="Cambridge Vocab audio player"
      />
    </div>
  );
}

function CvNotesIcon() {
  return (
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
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg className="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={cn("chevron", open && "is-open")} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M9 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z"
        fill="none"
        stroke="var(--cv-maroon)"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M8 11V8a4 4 0 1 1 8 0v3M7 11h10v9H7V11Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
