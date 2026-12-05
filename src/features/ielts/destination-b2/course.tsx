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
import { Unit13Overview } from "./unit-13-overview";
import { Unit13Practice } from "./unit-13-practice";
import { Unit14Overview } from "./unit-14-overview";
import { Unit14Practice } from "./unit-14-practice";
import { Unit15Overview } from "./unit-15-overview";
import { Unit15Practice } from "./unit-15-practice";
import { Unit16Overview } from "./unit-16-overview";
import { Unit16Practice } from "./unit-16-practice";
import { Unit17Overview } from "./unit-17-overview";
import { Unit17Practice } from "./unit-17-practice";
import { Unit18Overview } from "./unit-18-overview";
import { Unit18Practice } from "./unit-18-practice";
import { Unit19Overview } from "./unit-19-overview";
import { Unit19Practice } from "./unit-19-practice";
import { Review1 } from "./review-1";
import { Review2 } from "./review-2";
import { Review3 } from "./review-3";
import { Review4 } from "./review-4";
import { Review5 } from "./review-5";
import { Review6 } from "./review-6";
import { Review7 } from "./review-7";
import { Review8 } from "./review-8";
import { Review9 } from "./review-9";
import { ProgressTest1 } from "./progress-test-1";
import "../ielts.css";
import "../destination/destination.css";
import "../destination-c1-c2/course.css";

const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbm",
  display: "swap",
});

type View = "overview" | "practice";
type UnitId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19;
type ReviewId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
type ProgressTestId = 1;
type CourseSection = {
  unit: UnitId;
  view: View;
  label: string;
  review?: ReviewId;
  progressTest?: ProgressTestId;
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
  13: {
    kicker: "Unit 13 · Grammar",
    title: "Modals",
    overviewMin: 14,
    practiceMin: 32,
  },
  14: {
    kicker: "Unit 14 · Vocabulary",
    title: "Health and fitness",
    overviewMin: 10,
    practiceMin: 28,
  },
  15: {
    kicker: "Unit 15 · Grammar",
    title: "The passive / the causative / objects",
    overviewMin: 14,
    practiceMin: 32,
  },
  16: {
    kicker: "Unit 16 · Vocabulary",
    title: "Food and drink",
    overviewMin: 10,
    practiceMin: 28,
  },
  17: {
    kicker: "Unit 17 · Grammar",
    title: "-ing form or infinitive / prefer / purpose",
    overviewMin: 14,
    practiceMin: 32,
  },
  18: {
    kicker: "Unit 18 · Vocabulary",
    title: "Education and learning",
    overviewMin: 10,
    practiceMin: 28,
  },
  19: {
    kicker: "Unit 19 · Grammar",
    title: "Questions / question tags / indirect questions",
    overviewMin: 14,
    practiceMin: 32,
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
  6: {
    label: "Review 6 · Units 11 and 12",
    crumb: "Review 6 / Units 11 and 12",
    unit: 12,
    minutes: 35,
  },
  7: {
    label: "Review 7 · Units 13 and 14",
    crumb: "Review 7 / Units 13 and 14",
    unit: 14,
    minutes: 35,
  },
  8: {
    label: "Review 8 · Units 15 and 16",
    crumb: "Review 8 / Units 15 and 16",
    unit: 16,
    minutes: 35,
  },
  9: {
    label: "Review 9 · Units 17 and 18",
    crumb: "Review 9 / Units 17 and 18",
    unit: 18,
    minutes: 35,
  },
};

const progressTestMeta: Record<
  ProgressTestId,
  { label: string; crumb: string; minutes: number; unit: UnitId }
> = {
  1: {
    label: "Progress Test 1 · Units 1–14",
    crumb: "Progress Test 1 / Units 1–14",
    minutes: 50,
    unit: 14,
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
  { unit: 12, view: "overview", label: "Review 6", review: 6 },
  { unit: 13, view: "overview", label: "Overview" },
  { unit: 13, view: "practice", label: "Practice" },
  { unit: 14, view: "overview", label: "Overview" },
  { unit: 14, view: "practice", label: "Practice" },
  { unit: 14, view: "overview", label: "Review 7", review: 7 },
  { unit: 14, view: "overview", label: "Progress Test 1", progressTest: 1 },
  { unit: 15, view: "overview", label: "Overview" },
  { unit: 15, view: "practice", label: "Practice" },
  { unit: 16, view: "overview", label: "Overview" },
  { unit: 16, view: "practice", label: "Practice" },
  { unit: 16, view: "overview", label: "Review 8", review: 8 },
  { unit: 17, view: "overview", label: "Overview" },
  { unit: 17, view: "practice", label: "Practice" },
  { unit: 18, view: "overview", label: "Overview" },
  { unit: 18, view: "practice", label: "Practice" },
  { unit: 18, view: "overview", label: "Review 9", review: 9 },
  { unit: 19, view: "overview", label: "Overview" },
  { unit: 19, view: "practice", label: "Practice" },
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
  "b2-r6",
  "b2-u13-overview",
  "b2-u13-practice",
  "b2-u14-overview",
  "b2-u14-practice",
  "b2-r7",
  "b2-pt1",
  "b2-u15-overview",
  "b2-u15-practice",
  "b2-u16-overview",
  "b2-u16-practice",
  "b2-r8",
  "b2-u17-overview",
  "b2-u17-practice",
  "b2-u18-overview",
  "b2-u18-practice",
  "b2-r9",
  "b2-u19-overview",
  "b2-u19-practice",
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
  "b2-r6": "Review 6",
  "b2-u13-overview": "Unit 13 · Overview",
  "b2-u13-practice": "Unit 13 · Practice",
  "b2-u14-overview": "Unit 14 · Overview",
  "b2-u14-practice": "Unit 14 · Practice",
  "b2-r7": "Review 7",
  "b2-pt1": "Progress Test 1",
  "b2-u15-overview": "Unit 15 · Overview",
  "b2-u15-practice": "Unit 15 · Practice",
  "b2-u16-overview": "Unit 16 · Overview",
  "b2-u16-practice": "Unit 16 · Practice",
  "b2-r8": "Review 8",
  "b2-u17-overview": "Unit 17 · Overview",
  "b2-u17-practice": "Unit 17 · Practice",
  "b2-u18-overview": "Unit 18 · Overview",
  "b2-u18-practice": "Unit 18 · Practice",
  "b2-r9": "Review 9",
  "b2-u19-overview": "Unit 19 · Overview",
  "b2-u19-practice": "Unit 19 · Practice",
};

function sectionHref(section: CourseSection) {
  if (section.progressTest) return `#b2-pt${section.progressTest}`;
  if (section.review) return `#b2-r${section.review}`;
  return `#b2-u${section.unit}-${section.view}`;
}

export function DestinationB2Course() {
  const [view, setView] = useState<View>("overview");
  const [unit, setUnit] = useState<UnitId>(1);
  const [review, setReview] = useState<ReviewId | null>(null);
  const [progressTest, setProgressTest] = useState<ProgressTestId | null>(null);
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
    r6: true,
    u13: true,
    u14: true,
    r7: true,
    pt1: true,
    u15: true,
    u16: true,
    r8: true,
    u17: true,
    u18: true,
    r9: true,
    u19: true,
  });
  const stageRef = useRef<HTMLDivElement>(null);
  const resetRefs = useRef<Record<string, () => void>>({});
  const progress = useProgress();
  const flashcards = useFlashcards();
  const notes = useNotes();
  const { collapsed, toggle: toggleSide } = useSideCollapsed();

  const activeId = progressTest
    ? (`b2-pt${progressTest}` as (typeof lessonIds)[number])
    : review
      ? (`b2-r${review}` as (typeof lessonIds)[number])
      : (`b2-u${unit}-${view}` as (typeof lessonIds)[number]);
  const isRead = progress.isDone(activeId);
  const estimatedMinutes = progressTest
    ? progressTestMeta[progressTest].minutes
    : review
      ? reviewMeta[review].minutes
      : view === "overview"
        ? unitMeta[unit].overviewMin
        : unitMeta[unit].practiceMin;

  const currentIndex = courseSections.findIndex(
    (s) =>
      s.unit === unit &&
      s.view === view &&
      (s.review ?? null) === review &&
      (s.progressTest ?? null) === progressTest,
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
    setProgressTest(section.progressTest ?? null);
    setMenuOpen(false);
    window.location.hash = sectionHref(section).slice(1);
  }, []);

  const registerReset = (key: string) => (reset: () => void) => {
    resetRefs.current[key] = reset;
  };

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace(/^#/, "");
      const progressMatch = /^b2-pt(\d+)$/.exec(hash);
      if (progressMatch) {
        const id = Number(progressMatch[1]) as ProgressTestId;
        if (progressTestMeta[id]) {
          setProgressTest(id);
          setReview(null);
          setUnit(progressTestMeta[id].unit);
          setView("overview");
          return;
        }
      }
      const reviewMatch = /^b2-r(\d+)$/.exec(hash);
      if (reviewMatch) {
        const id = Number(reviewMatch[1]) as ReviewId;
        if (reviewMeta[id]) {
          setProgressTest(null);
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
      setProgressTest(null);
      setReview(null);
      setUnit(nextUnit);
      setView(match[2] as View);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const openNote = (note: Note) => {
    const progressMatch = /^b2-pt(\d+)$/.exec(note.chapterId);
    if (progressMatch) {
      const id = Number(progressMatch[1]) as ProgressTestId;
      if (progressTestMeta[id]) {
        openSection({
          unit: progressTestMeta[id].unit,
          view: "overview",
          label: `Progress Test ${id}`,
          progressTest: id,
        });
      }
      return;
    }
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
                  className={`leaf ${!review && !progressTest && unit === id && view === leaf ? "is-active" : ""}`}
                  aria-current={
                    !review && !progressTest && unit === id && view === leaf ? "page" : undefined
                  }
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
                className={`leaf ${review === id && !progressTest ? "is-active" : ""}`}
                aria-current={review === id && !progressTest ? "page" : undefined}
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

  function renderProgressTestFolder(id: ProgressTestId, folderKey: string) {
    const meta = progressTestMeta[id];
    const open = openFolders[folderKey];
    const lessonId = `b2-pt${id}` as const;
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
            <span className="d1-part-kicker">Progress Test {id}</span>
            <span>{meta.label.replace(/^Progress Test \d+ · /, "")}</span>
          </span>
          <span className="count">{progress.countOf([lessonId])}/1</span>
        </button>
        {open && (
          <ul className="tree">
            <li>
              <a
                href={`#${lessonId}`}
                className={`leaf ${progressTest === id ? "is-active" : ""}`}
                aria-current={progressTest === id ? "page" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  openSection({
                    unit: meta.unit,
                    view: "overview",
                    label: `Progress Test ${id}`,
                    progressTest: id,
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
    if (progressTest === 1) return <ProgressTest1 onResetReady={registerReset("pt1")} />;
    if (review === 1) return <Review1 onResetReady={registerReset("r1")} />;
    if (review === 2) return <Review2 onResetReady={registerReset("r2")} />;
    if (review === 3) return <Review3 onResetReady={registerReset("r3")} />;
    if (review === 4) return <Review4 onResetReady={registerReset("r4")} />;
    if (review === 5) return <Review5 onResetReady={registerReset("r5")} />;
    if (review === 6) return <Review6 onResetReady={registerReset("r6")} />;
    if (review === 7) return <Review7 onResetReady={registerReset("r7")} />;
    if (review === 8) return <Review8 onResetReady={registerReset("r8")} />;
    if (review === 9) return <Review9 onResetReady={registerReset("r9")} />;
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
      13: <Unit13Overview />,
      14: <Unit14Overview />,
      15: <Unit15Overview />,
      16: <Unit16Overview />,
      17: <Unit17Overview />,
      18: <Unit18Overview />,
      19: <Unit19Overview />,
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
      13: <Unit13Practice onResetReady={registerReset("u13")} />,
      14: <Unit14Practice onResetReady={registerReset("u14")} />,
      15: <Unit15Practice onResetReady={registerReset("u15")} />,
      16: <Unit16Practice onResetReady={registerReset("u16")} />,
      17: <Unit17Practice onResetReady={registerReset("u17")} />,
      18: <Unit18Practice onResetReady={registerReset("u18")} />,
      19: <Unit19Practice onResetReady={registerReset("u19")} />,
    } as const;
    return view === "overview" ? overviews[unit] : practices[unit];
  }

  const crumbs = progressTest
    ? progressTestMeta[progressTest].crumb
    : review
      ? reviewMeta[review].crumb
      : `Unit ${unit} / ${unitMeta[unit].title}`;
  const resetKey = progressTest ? `pt${progressTest}` : review ? `r${review}` : `u${unit}`;
  const showReset = Boolean(progressTest) || Boolean(review) || view === "practice";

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
          <span className="d1-top-hint">Units 1–19 published</span>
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
            {renderReviewFolder(6, "r6")}
            {renderUnitFolder(13, "u13")}
            {renderUnitFolder(14, "u14")}
            {renderReviewFolder(7, "r7")}
            {renderProgressTestFolder(1, "pt1")}
            {renderUnitFolder(15, "u15")}
            {renderUnitFolder(16, "u16")}
            {renderReviewFolder(8, "r8")}
            {renderUnitFolder(17, "u17")}
            {renderUnitFolder(18, "u18")}
            {renderReviewFolder(9, "r9")}
            {renderUnitFolder(19, "u19")}
          </ul>
          <p className="c1-reference-note" style={{ padding: "0.75rem 1rem", margin: 0 }}>
            Coming soon: Units 20–28, Reviews 10–14, Progress Test 2, Reference and Revision Tests.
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
                  {progressTest
                    ? "Progress Test"
                    : review
                      ? "Review"
                      : view === "overview"
                        ? "Overview"
                        : "Practice"}
                </li>
              </ul>
              {showReset && (
                <button
                  type="button"
                  className="d1-btn d1-unit-reset"
                  aria-label={
                    progressTest
                      ? `Reset answers for Progress Test ${progressTest}`
                      : review
                        ? `Reset answers for Review ${review}`
                        : `Reset answers for Unit ${unit}`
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
