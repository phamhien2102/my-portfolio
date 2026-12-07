"use client";

import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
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
import {
  clearAllCvAnswers,
  clearCvAnswersForTest,
  clearCvAnswersForUnit,
  cvAnswerKeyBelongsToTest,
  cvAnswerKeyBelongsToUnit,
} from "./answers-store";
import { clearAllCvRecordings, clearCvRecordingsMatching } from "./recordings-store";
import { audioStore } from "./audio-store";
import { ComingSoon } from "./coming-soon";
import { cambridgeVocabTranscript } from "./unit-1-transcripts";
import {
  CV_PARTS,
  CV_TITLE,
  CV_U1,
  CV_U10,
  CV_U11,
  CV_U12,
  CV_U13,
  CV_U14,
  CV_U15,
  CV_U16,
  CV_U17,
  CV_U18,
  CV_U19,
  CV_U2,
  CV_U20,
  CV_U21,
  CV_U22,
  CV_U23,
  CV_U24,
  CV_U25,
  CV_U3,
  CV_U4,
  CV_U5,
  CV_U6,
  CV_U7,
  CV_U8,
  CV_U9,
  cvUnitSubtitle,
  type CvChapterMeta,
  type CvPart,
} from "./data";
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
import { Unit8Time } from "./unit-8-time";
import { Unit8History } from "./unit-8-history";
import { Unit8Test } from "./unit-8-test";
import { Unit9Flora } from "./unit-9-flora";
import { Unit9Agriculture } from "./unit-9-agriculture";
import { Unit9Test } from "./unit-9-test";
import { Unit10Space } from "./unit-10-space";
import { Unit10Planets } from "./unit-10-planets";
import { Unit10Test } from "./unit-10-test";
import { Unit11Building } from "./unit-11-building";
import { Unit11Engineering } from "./unit-11-engineering";
import { Unit11Test } from "./unit-11-test";
import { Unit12Telecom } from "./unit-12-telecom";
import { Unit12Computers } from "./unit-12-computers";
import { Unit12Test } from "./unit-12-test";
import { Unit13Globalisation } from "./unit-13-globalisation";
import { Unit13Trends } from "./unit-13-trends";
import { Unit13Test } from "./unit-13-test";
import { Unit14Problems } from "./unit-14-problems";
import { Unit14City } from "./unit-14-city";
import { Unit14Test } from "./unit-14-test";
import { Unit15Environment } from "./unit-15-environment";
import { Unit15Climate } from "./unit-15-climate";
import { Unit15Test } from "./unit-15-test";
import { Unit16Resources } from "./unit-16-resources";
import { Unit16Fuels } from "./unit-16-fuels";
import { Unit16Test } from "./unit-16-test";
import { Unit17Employment } from "./unit-17-employment";
import { Unit17Marketing } from "./unit-17-marketing";
import { Unit17Test } from "./unit-17-test";
import { Unit18Crime } from "./unit-18-crime";
import { Unit18Punishment } from "./unit-18-punishment";
import { Unit18Test } from "./unit-18-test";
import { Unit19News } from "./unit-19-news";
import { Unit19Fame } from "./unit-19-fame";
import { Unit19Test } from "./unit-19-test";
import { Unit20Appreciation } from "./unit-20-appreciation";
import { Unit20Performing } from "./unit-20-performing";
import { Unit20Test } from "./unit-20-test";
import { Unit21UsingDictionary } from "./unit-21-using-a-dictionary";
import { Unit21WordFamilies } from "./unit-21-word-families";
import { Unit22Learning } from "./unit-22-learning";
import { Unit22Collocation } from "./unit-22-collocation";
import { Unit23Data } from "./unit-23-data";
import { Unit23Diagrams } from "./unit-23-diagrams";
import { Unit24Linking } from "./unit-24-linking";
import { Unit24Opinion } from "./unit-24-opinion";
import { Unit24Register } from "./unit-24-register";
import { Unit25Letters } from "./unit-25-letters";
import { Unit25Essays } from "./unit-25-essays";
import { Test1 } from "./test-1";
import { Test2 } from "./test-2";
import { Test3 } from "./test-3";
import { Test4 } from "./test-4";
import { Test5 } from "./test-5";

/** Only the active chapter mounts — keeps other sections out of the DOM. */
const CHAPTER_VIEWS: Readonly<Record<string, () => ReactNode>> = {
  [CV_U1.relationships]: () => <Unit1Relationships />,
  [CV_U1.families]: () => <Unit1Families />,
  [CV_U1.test]: () => <Unit1Test />,
  [CV_U2.body]: () => <Unit2Body />,
  [CV_U2.mind]: () => <Unit2Mind />,
  [CV_U2.test]: () => <Unit2Test />,
  [CV_U3.diet]: () => <Unit3Diet />,
  [CV_U3.health]: () => <Unit3Health />,
  [CV_U3.test]: () => <Unit3Test />,
  [CV_U4.life]: () => <Unit4Life />,
  [CV_U4.leisure]: () => <Unit4Leisure />,
  [CV_U4.test]: () => <Unit4Test />,
  [CV_U5.study]: () => <Unit5Study />,
  [CV_U5.education]: () => <Unit5Education />,
  [CV_U5.research]: () => <Unit5Research />,
  [CV_U5.test]: () => <Unit5Test />,
  "cv-t1": () => <Test1 />,
  [CV_U6.language]: () => <Unit6Language />,
  [CV_U6.linguistics]: () => <Unit6Linguistics />,
  [CV_U6.test]: () => <Unit6Test />,
  [CV_U7.tourism]: () => <Unit7Tourism />,
  [CV_U7.travel]: () => <Unit7Travel />,
  [CV_U7.test]: () => <Unit7Test />,
  [CV_U8.time]: () => <Unit8Time />,
  [CV_U8.history]: () => <Unit8History />,
  [CV_U8.test]: () => <Unit8Test />,
  [CV_U9.flora]: () => <Unit9Flora />,
  [CV_U9.agriculture]: () => <Unit9Agriculture />,
  [CV_U9.test]: () => <Unit9Test />,
  [CV_U10.space]: () => <Unit10Space />,
  [CV_U10.planets]: () => <Unit10Planets />,
  [CV_U10.test]: () => <Unit10Test />,
  "cv-t2": () => <Test2 />,
  [CV_U11.building]: () => <Unit11Building />,
  [CV_U11.engineering]: () => <Unit11Engineering />,
  [CV_U11.test]: () => <Unit11Test />,
  [CV_U12.telecom]: () => <Unit12Telecom />,
  [CV_U12.computers]: () => <Unit12Computers />,
  [CV_U12.test]: () => <Unit12Test />,
  [CV_U13.globalisation]: () => <Unit13Globalisation />,
  [CV_U13.trends]: () => <Unit13Trends />,
  [CV_U13.test]: () => <Unit13Test />,
  [CV_U14.problems]: () => <Unit14Problems />,
  [CV_U14.city]: () => <Unit14City />,
  [CV_U14.test]: () => <Unit14Test />,
  [CV_U15.environment]: () => <Unit15Environment />,
  [CV_U15.climate]: () => <Unit15Climate />,
  [CV_U15.test]: () => <Unit15Test />,
  "cv-t3": () => <Test3 />,
  [CV_U16.resources]: () => <Unit16Resources />,
  [CV_U16.fuels]: () => <Unit16Fuels />,
  [CV_U16.test]: () => <Unit16Test />,
  [CV_U17.employment]: () => <Unit17Employment />,
  [CV_U17.marketing]: () => <Unit17Marketing />,
  [CV_U17.test]: () => <Unit17Test />,
  [CV_U18.crime]: () => <Unit18Crime />,
  [CV_U18.punishment]: () => <Unit18Punishment />,
  [CV_U18.test]: () => <Unit18Test />,
  [CV_U19.news]: () => <Unit19News />,
  [CV_U19.fame]: () => <Unit19Fame />,
  [CV_U19.test]: () => <Unit19Test />,
  [CV_U20.appreciation]: () => <Unit20Appreciation />,
  [CV_U20.performing]: () => <Unit20Performing />,
  [CV_U20.test]: () => <Unit20Test />,
  [CV_U21.usingDictionary]: () => <Unit21UsingDictionary />,
  [CV_U21.wordFamilies]: () => <Unit21WordFamilies />,
  "cv-t4": () => <Test4 />,
  [CV_U22.learning]: () => <Unit22Learning />,
  [CV_U22.collocation]: () => <Unit22Collocation />,
  [CV_U23.data]: () => <Unit23Data />,
  [CV_U23.diagrams]: () => <Unit23Diagrams />,
  [CV_U24.linking]: () => <Unit24Linking />,
  [CV_U24.opinion]: () => <Unit24Opinion />,
  [CV_U24.register]: () => <Unit24Register />,
  [CV_U25.letters]: () => <Unit25Letters />,
  [CV_U25.essays]: () => <Unit25Essays />,
  "cv-t5": () => <Test5 />,
};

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

/** False on the server / hydration; true once the real URL hash can drive the active chapter. */
function subscribeMount() {
  return () => {};
}
const clientMounted = () => true;
const serverMounted = () => false;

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

  // SSR + hydration always see an empty hash, so without this gate Unit 1 flashes before the
  // real `#cv-u…` target. Hold the lesson behind a loader until the client snapshot is live.
  const routeReady = useSyncExternalStore(subscribeMount, clientMounted, serverMounted);
  const hash = useSyncExternalStore(subscribeHash, readHash, serverHash);
  const raw = routeReady ? safeDecode(hash.slice(1)) : "";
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
  const [resetTarget, setResetTarget] = useState<null | "all" | "part">(null);
  const [answersEpoch, setAnswersEpoch] = useState(0);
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
  const partReset = useMemo(() => {
    if (active.locked) return null;
    const chapterIds = active.part.chapters
      .filter((chapter) => !chapter.locked)
      .map((chapter) => chapter.id);
    if (active.part.kind === "Unit") {
      const number = Number(active.part.number);
      if (!Number.isFinite(number)) return null;
      return { kind: "unit" as const, number, label: `Unit ${number}`, chapterIds };
    }
    if (active.part.kind === "Test") {
      const number = Number(active.part.number.replace(/^T/i, ""));
      if (!Number.isFinite(number)) return null;
      return { kind: "test" as const, number, label: active.part.name, chapterIds };
    }
    return null;
  }, [active.locked, active.part]);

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

  useEffect(() => {
    if (!routeReady || active.locked) return;
    document.getElementById(active.id)?.scrollIntoView({ block: "start" });
  }, [routeReady, active.id, active.locked]);

  const activeView = CHAPTER_VIEWS[active.id];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && resetTarget) {
        setResetTarget(null);
        return;
      }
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
  }, [menuOpen, nextChapter, prevChapter, resetTarget]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const unitLabel = active.part.kind === "Test" ? active.part.number : `Unit ${active.part.number}`;

  if (!routeReady) {
    return (
      <div
        data-page-theme="light"
        className={cn("ielts-app", "d1-app", "cv-app", "cv-app-booting", sans.variable)}
        aria-busy="true"
      >
        <div className="cv-route-loading" role="status" aria-live="polite">
          <div className="cv-boot-cube" aria-hidden="true">
            <span className="cv-boot-face cv-boot-face-front" />
            <span className="cv-boot-face cv-boot-face-back" />
            <span className="cv-boot-face cv-boot-face-right" />
            <span className="cv-boot-face cv-boot-face-left" />
            <span className="cv-boot-face cv-boot-face-top" />
            <span className="cv-boot-face cv-boot-face-bottom" />
          </div>
          <p className="cv-route-loading-label">Opening lesson</p>
        </div>
      </div>
    );
  }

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
            const readable = part.chapters.filter((chapter) => !chapter.locked);
            const done = readable.filter((chapter) => progress.isDone(chapter.id)).length;
            // Keep units with a ✓ expanded so Course Progress is findable in the tree.
            const open = expanded[part.id] ?? (part.id === active.part.id || done > 0);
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
                  <span className={cn("count", done > 0 && "has-done")}>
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

        <div className="cv-drawer-foot">
          <div className="progress">
            <span>MARKED AS READ</span>
            <strong>
              {doneTotal} / {lessonIds.length}
            </strong>
          </div>

          <button type="button" className="cv-reset-all" onClick={() => setResetTarget("all")}>
            Reset all
          </button>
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

          <div className="cv-page-tools">
            <p className="cv-page-crumb crumbs">
              <span>{unitLabel}</span> · <span>{active.label}</span>
            </p>
            {partReset && (
              <button
                type="button"
                className="cv-unit-reset"
                aria-label={`Reset answers for ${partReset.label}`}
                onClick={() => setResetTarget("part")}
              >
                Reset {partReset.kind === "test" ? "test" : "unit"}
              </button>
            )}
          </div>

          <div ref={stageRef} className="stage">
            {activeView ? (
              <Fragment key={`${active.id}-${answersEpoch}`}>{activeView()}</Fragment>
            ) : (
              <section id={active.id} className="chapter" key={`${active.id}-${answersEpoch}`}>
                <ComingSoon title={`${active.part.name} · ${active.label}`} />
              </section>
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

      {resetTarget && (
        <div className="cv-reset-overlay" role="presentation">
          <div
            className="cv-reset-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="cv-reset-title"
            aria-describedby="cv-reset-desc"
          >
            <h2 id="cv-reset-title">
              {resetTarget === "all"
                ? "Reset all progress?"
                : `Reset ${partReset?.label ?? "this section"}?`}
            </h2>
            <p id="cv-reset-desc">
              {resetTarget === "all"
                ? "This clears every saved exercise answer, voice recording, and marked-as-read chapter in Cambridge Vocabulary for IELTS. Notes and flashcards are kept. This cannot be undone."
                : `This clears saved answers, voice recordings, and marked-as-read chapters for ${partReset?.label ?? "this section"} only. Notes and flashcards are kept. This cannot be undone.`}
            </p>
            <div className="cv-reset-actions">
              <button type="button" className="btn" onClick={() => setResetTarget(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn primary"
                onClick={() => {
                  void (async () => {
                    if (resetTarget === "all") {
                      clearAllCvAnswers();
                      await clearAllCvRecordings();
                      progress.clear();
                    } else if (partReset?.kind === "unit") {
                      clearCvAnswersForUnit(partReset.number);
                      await clearCvRecordingsMatching((id) =>
                        cvAnswerKeyBelongsToUnit(id, partReset.number),
                      );
                      progress.setMany(partReset.chapterIds, false);
                    } else if (partReset?.kind === "test") {
                      clearCvAnswersForTest(partReset.number);
                      await clearCvRecordingsMatching((id) =>
                        cvAnswerKeyBelongsToTest(id, partReset.number),
                      );
                      progress.setMany(partReset.chapterIds, false);
                    }
                    setAnswersEpoch((value) => value + 1);
                    setResetTarget(null);
                    setMenuOpen(false);
                  })();
                }}
              >
                {resetTarget === "all"
                  ? "Reset all"
                  : `Reset ${partReset?.kind === "test" ? "test" : "unit"}`}
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="colophon">
        Based on Cambridge Vocabulary for IELTS by Pauline Cullen (Cambridge University Press).
        Units 1–25 and Tests 1–5 are interactive in this build.
      </p>

      <FloatingAudioPlayer
        store={audioStore}
        className="cv-floating-audio"
        formatTitle={(label) => `Track ${label}`}
        regionLabel="Cambridge Vocab audio player"
        resolveCaptions={(label) => {
          const script = cambridgeVocabTranscript(label);
          if (!script) return null;
          return { title: script.title, lines: script.lines };
        }}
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
