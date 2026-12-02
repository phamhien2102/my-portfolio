"use client";

import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { cn } from "@/lib/cn";
import { createChecklist } from "@/lib/checklist";

import { CourseBookIcon, FlashcardsStackIcon } from "../official/official-icons";
import { ChevronsIcon, SideFloat } from "../components/side-float";
import { FlashcardsPanel } from "../components/flashcards-panel";
import { NotesPanel } from "../components/notes-panel";
import { StudyTools } from "../components/study-tools";
import { useSideCollapsed } from "../lib/layout-store";
import { useFlashcards, useNotes, type Note } from "../lib/study-store";
import {
  DESTINATION_CHAPTER_ALIASES,
  DESTINATION_COMING_SOON,
  DESTINATION_LAST_REVIEW,
  DESTINATION_OPEN_THROUGH,
  type DestChapterMeta,
  type DestPart,
} from "./data";
import { resetUnitAnswers } from "./workbook-exercise";
import "./destination.css";

const useProgress = createChecklist("destination-b1-read");

interface Props {
  title: string;
  outline: readonly DestPart[];
  fontClassName: string;
  sections: readonly { key: number | string; content: ReactNode }[];
}

type FlatChapter = DestChapterMeta & { part: DestPart };
type CourseMenuChapter = DestChapterMeta & {
  part: DestPart;
  sectionIds: readonly string[];
};

function isPracticeChapter(chapter: DestChapterMeta) {
  if (chapter.isPractice !== undefined) return chapter.isPractice;
  return /(?:practice|mixed)$/i.test(chapter.id) || /practice/i.test(chapter.label);
}

function courseMenuChapters(part: DestPart): CourseMenuChapter[] {
  if (part.kind !== "Grammar") {
    return part.chapters.map((chapter) => ({ ...chapter, part, sectionIds: [chapter.id] }));
  }

  const overview = part.chapters.filter((chapter) => !isPracticeChapter(chapter));
  const practice = part.chapters.filter(isPracticeChapter);
  if (!overview.length || !practice.length) {
    return part.chapters.map((chapter) => ({ ...chapter, part, sectionIds: [chapter.id] }));
  }

  return [
    {
      ...overview[0],
      label: "Overview",
      hasExercises: false,
      part,
      sectionIds: overview.map(({ id }) => id),
    },
    {
      ...practice[0],
      label: "Practice",
      hasExercises: true,
      part,
      sectionIds: practice.map(({ id }) => id),
    },
  ];
}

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
 * Course shell for Destination B1: hash-routed chapters, foldable tree, mark-as-read.
 * Lighter than the IELTS study app (no notes / flashcards / audio dock).
 */
export function DestinationApp({ title, outline, fontClassName, sections }: Props) {
  const flat = useMemo<FlatChapter[]>(
    () => outline.flatMap((part) => part.chapters.map((chapter) => ({ ...chapter, part }))),
    [outline],
  );
  const courseMenu = useMemo<CourseMenuChapter[]>(
    () => outline.flatMap((part) => courseMenuChapters(part)),
    [outline],
  );
  const unlocked = useMemo(() => flat.filter((c) => !c.locked), [flat]);
  const unlockedMenu = useMemo(() => courseMenu.filter((chapter) => !chapter.locked), [courseMenu]);

  const hash = useSyncExternalStore(subscribeHash, readHash, serverHash);
  const raw = safeDecode(hash.slice(1));

  const { active, anchor } = useMemo(() => {
    const chapterId = Object.hasOwn(DESTINATION_CHAPTER_ALIASES, raw)
      ? DESTINATION_CHAPTER_ALIASES[raw]
      : raw;
    const exact = flat.find((c) => c.id === chapterId);
    if (exact) return { active: exact, anchor: null as string | null };
    const part = outline.find((p) => p.id === raw);
    const first = part && flat.find((c) => c.part.id === part.id && !c.locked);
    if (first) return { active: first, anchor: null };
    const inner = unlocked
      .filter((c) => raw.startsWith(c.id + "-"))
      .sort((a, b) => b.id.length - a.id.length)[0];
    return inner
      ? { active: inner, anchor: raw }
      : { active: unlocked[0] ?? flat[0], anchor: null };
  }, [flat, outline, raw, unlocked]);

  const activeMenu =
    courseMenu.find(
      (chapter) => chapter.part.id === active.part.id && chapter.sectionIds.includes(active.id),
    ) ?? courseMenu[0];
  const menuIndex = unlockedMenu.findIndex((chapter) => chapter === activeMenu);
  const prevChapter = menuIndex > 0 ? unlockedMenu[menuIndex - 1] : undefined;
  const nextChapter =
    menuIndex >= 0 && menuIndex < unlockedMenu.length - 1 ? unlockedMenu[menuIndex + 1] : undefined;

  const stageRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [menuOpen, setMenuOpen] = useState(false);
  const [cardsOpen, setCardsOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [unitResets, setUnitResets] = useState<Record<number, number>>({});
  const resettableUnit =
    active.hasExercises && !active.locked && active.part.kind !== "Review"
      ? Number(active.part.number)
      : null;
  const { collapsed, toggle: toggleSide } = useSideCollapsed();
  const progress = useProgress();
  const flashcards = useFlashcards();
  const notes = useNotes();
  const chapterLabels = useMemo(
    () =>
      Object.fromEntries(
        flat.map((chapter) => [
          chapter.id,
          `${chapter.part.kind === "Review" ? `Review ${chapter.part.number.slice(1)}` : `Unit ${chapter.part.number}`} · ${chapter.label}`,
        ]),
      ),
    [flat],
  );
  const chapterOrder = useMemo(() => flat.map(({ id }) => id), [flat]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const partPrefix =
      active.part.kind === "Review"
        ? `d1-r${active.part.number.slice(1)}-`
        : `d1-u${active.part.number}-`;
    for (const el of stage.querySelectorAll<HTMLElement>(":scope > section.chapter")) {
      const belongsToActivePart = el.id.startsWith(partPrefix);
      const showGrammarSection =
        belongsToActivePart &&
        active.part.kind === "Grammar" &&
        (activeMenu.label === "Practice"
          ? el.classList.contains("d1-practice-chapter")
          : el.classList.contains("d1-grammar-chapter"));
      el.hidden = el.id !== active.id && !showGrammarSection;
    }
  }, [active.id, active.part.kind, active.part.number, activeMenu.label, unitResets]);

  useEffect(() => {
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ block: "start" });
    else if (active.part.kind === "Grammar") {
      document.getElementById(active.id)?.scrollIntoView({ block: "start" });
    } else window.scrollTo({ top: 0 });
  }, [active.id, active.part.kind, anchor, hash]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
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
  }, [nextChapter, prevChapter]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const lessonIds = useMemo(() => unlockedMenu.map((chapter) => chapter.id), [unlockedMenu]);
  const doneTotal = unlockedMenu.filter((chapter) =>
    chapter.sectionIds.every(progress.isDone),
  ).length;
  const isDone = !active.locked && activeMenu.sectionIds.every(progress.isDone);

  function resetAnswers(unit: number) {
    if (!window.confirm(`Reset all answers in Unit ${unit}?`)) return;
    resetUnitAnswers(unit);
    setUnitResets((previous) => ({ ...previous, [unit]: (previous[unit] ?? 0) + 1 }));
  }

  function openNote(note: Note) {
    setNotesOpen(false);
    if (window.location.hash !== `#${note.chapterId}`) window.location.hash = note.chapterId;
    window.setTimeout(() => {
      const target = document.querySelector<HTMLElement>(`[data-note-id="${CSS.escape(note.id)}"]`);
      if (!target) return;
      target.scrollIntoView({ block: "center" });
      target.classList.add("note-flash");
      window.setTimeout(() => target.classList.remove("note-flash"), 1800);
    }, 250);
  }

  return (
    <div data-page-theme="light" className={cn("ielts-app", "d1-app", fontClassName)}>
      <header className="topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? "Close course menu" : "Open course menu"}
            aria-expanded={menuOpen}
            aria-controls="destination-tree"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
          </button>
          <a className="brand" href="/ielts-hub" aria-label="Back to ielts-hub">
            <CourseBookIcon size={22} />
            <span className="brand-name">
              <span>{title}</span>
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
            <DestinationNotesIcon />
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
          <span className="d1-top-hint">
            Units 1–{DESTINATION_OPEN_THROUGH} · Reviews 1–{DESTINATION_LAST_REVIEW}
          </span>
        </div>
      </header>

      {collapsed && <SideFloat onExpand={toggleSide} />}

      <div className={cn("shell", collapsed && "is-collapsed")}>
        {menuOpen && (
          <button
            type="button"
            className="side-backdrop"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
        )}
        <aside
          id="destination-tree"
          className={cn("side", menuOpen && "is-open")}
          aria-label="Destination B1"
        >
          <div className="side-head">
            <FolderIcon color="var(--ink)" />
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
            {outline.map((part) => {
              const open = expanded[part.id] ?? part.id === active.part.id;
              const partChapters = courseMenuChapters(part).filter((chapter) => !chapter.locked);
              const done = partChapters.filter((chapter) =>
                chapter.sectionIds.every(progress.isDone),
              ).length;
              return (
                <li key={part.id}>
                  <button
                    type="button"
                    className="part-toggle"
                    aria-expanded={open}
                    onClick={() => setExpanded((e) => ({ ...e, [part.id]: !open }))}
                  >
                    <Chevron open={open} />
                    <FolderIcon color={part.color} />
                    <span className="part-name">
                      <span className="d1-part-kicker">
                        {part.kind === "Review"
                          ? `Review ${part.number.slice(1)}`
                          : `Unit ${part.number} · ${part.kind}`}
                      </span>
                      <span>{part.name}</span>
                    </span>
                    <span className="count">
                      {done}/{partChapters.length}
                    </span>
                  </button>
                  {open && (
                    <ul className="tree">
                      {partChapters.map((chapter) =>
                        chapter.locked ? (
                          <li key={chapter.id}>
                            <span
                              className="leaf is-locked"
                              title="Coming in a later update"
                              aria-disabled="true"
                            >
                              <LockIcon />
                              <span className="d1-leaf-label">{chapter.label}</span>
                            </span>
                          </li>
                        ) : (
                          <li key={chapter.id}>
                            <a
                              href={`#${chapter.id}`}
                              aria-current={
                                chapter.sectionIds.includes(active.id) ? "page" : undefined
                              }
                              className={cn(
                                "leaf",
                                chapter.sectionIds.includes(active.id) && "is-active",
                              )}
                              onClick={() => setMenuOpen(false)}
                            >
                              <FileIcon />
                              <span className="d1-leaf-label">{chapter.label}</span>
                              {chapter.sectionIds.every(progress.isDone) && (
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

          {DESTINATION_COMING_SOON && (
            <p className="d1-upcoming">
              <strong>Coming soon</strong> · {DESTINATION_COMING_SOON}
            </p>
          )}

          <div className="progress">
            <span>COURSE PROGRESS</span>
            <strong>
              {doneTotal} / {lessonIds.length}
            </strong>
          </div>
        </aside>

        <main className="lesson">
          <div className="lesson-head">
            <p className="crumbs">
              <span>{active.part.kind}</span> / <span>{active.part.name}</span>
            </p>
            <div className="d1-lesson-tools">
              <ul className="chips" aria-label="About this chapter">
                <li className="chip y">{active.minutes} min</li>
                {active.locked ? <li className="chip v">Locked</li> : null}
              </ul>
              {resettableUnit !== null && (
                <button
                  type="button"
                  className="d1-btn d1-unit-reset"
                  aria-label={`Reset answers for Unit ${resettableUnit}`}
                  onClick={() => resetAnswers(resettableUnit)}
                >
                  Reset answers
                </button>
              )}
            </div>
          </div>

          <div ref={stageRef} className="stage">
            {sections.map(({ key, content }) => (
              <Fragment key={`${key}-${typeof key === "number" ? (unitResets[key] ?? 0) : 0}`}>
                {content}
              </Fragment>
            ))}
          </div>
          <StudyTools key={activeMenu.id} stageRef={stageRef} chapterIds={activeMenu.sectionIds} />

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
              onClick={() => progress.setMany(activeMenu.sectionIds, !isDone)}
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
        Exercises in Units 1–42 and Reviews 1–14 are based on Destination B1 Grammar &amp;
        Vocabulary by Malcolm Mann and Steve Taylore-Knowles (Macmillan).
      </p>
    </div>
  );
}

function DestinationNotesIcon() {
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
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FolderIcon({ color }: { color: string }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
        fill={color}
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

function LockIcon() {
  return (
    <svg className="icon file" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M8 11V8a4 4 0 0 1 8 0v3M7 11h10v9H7v-9Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={cn("chevron", open && "is-open")} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="m9 6 6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
