"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { JetBrains_Mono } from "next/font/google";
import { createChecklist } from "@/lib/checklist";

import { CourseBookIcon, FlashcardsStackIcon } from "../official/official-icons";
import { FlashcardsPanel } from "../components/flashcards-panel";
import { NotesPanel } from "../components/notes-panel";
import { StudyTools } from "../components/study-tools";
import { useFlashcards, useNotes, type Note } from "../lib/study-store";
import { Unit1 } from "./unit-1";
import { Unit2Overview } from "./unit-2-overview";
import { Unit2Practice } from "./unit-2-practice";
import { Review1 } from "./review-1";
import { Unit3Overview } from "./unit-3-overview";
import { Unit3Practice } from "./unit-3-practice";
import { Unit4Overview } from "./unit-4-overview";
import { Unit4Practice } from "./unit-4-practice";
import { Review2 } from "./review-2";
import { Unit5Overview } from "./unit-5-overview";
import { Unit5Practice } from "./unit-5-practice";
import { Unit6Overview } from "./unit-6-overview";
import { Unit6Practice } from "./unit-6-practice";
import { Review3 } from "./review-3";
import { Unit7Overview } from "./unit-7-overview";
import { Unit7Practice } from "./unit-7-practice";
import { Unit8Overview } from "./unit-8-overview";
import { Unit8Practice } from "./unit-8-practice";
import { Review4 } from "./review-4";
import { Unit9Overview } from "./unit-9-overview";
import { Unit9Practice } from "./unit-9-practice";
import { Unit10Overview } from "./unit-10-overview";
import { Unit10Practice } from "./unit-10-practice";
import { Review5 } from "./review-5";
import { Unit11Overview } from "./unit-11-overview";
import { Unit11Practice } from "./unit-11-practice";
import { Unit12Overview } from "./unit-12-overview";
import { Unit12Practice } from "./unit-12-practice";
import { Review6 } from "./review-6";
import { ProgressTest1 } from "./progress-test-1";
import { Unit13Overview } from "./unit-13-overview";
import { Unit13Practice } from "./unit-13-practice";
import { Unit14Overview } from "./unit-14-overview";
import { Unit14Practice } from "./unit-14-practice";
import { Review7 } from "./review-7";
import { Unit15Overview } from "./unit-15-overview";
import { Unit15Practice } from "./unit-15-practice";
import { Unit16Overview } from "./unit-16-overview";
import { Unit16Practice } from "./unit-16-practice";
import { Review8 } from "./review-8";
import { Unit17Overview } from "./unit-17-overview";
import { Unit17Practice } from "./unit-17-practice";
import { Unit18Overview } from "./unit-18-overview";
import { Unit18Practice } from "./unit-18-practice";
import { Review9 } from "./review-9";
import { Unit19Overview } from "./unit-19-overview";
import { Unit19Practice } from "./unit-19-practice";
import { Unit20Overview } from "./unit-20-overview";
import { Unit20Practice } from "./unit-20-practice";
import { Review10 } from "./review-10";
import { Unit21Overview } from "./unit-21-overview";
import { Unit21Practice } from "./unit-21-practice";
import { Unit22Overview } from "./unit-22-overview";
import { Unit22Practice } from "./unit-22-practice";
import { Review11 } from "./review-11";
import { Unit23Overview } from "./unit-23-overview";
import { Unit23Practice } from "./unit-23-practice";
import { Unit24Overview } from "./unit-24-overview";
import { Unit24Practice } from "./unit-24-practice";
import { Review12 } from "./review-12";
import { Unit25Overview } from "./unit-25-overview";
import { Unit25Practice } from "./unit-25-practice";
import { Unit26Overview } from "./unit-26-overview";
import { Unit26Practice } from "./unit-26-practice";
import { Review13 } from "./review-13";
import { ProgressTest2 } from "./progress-test-2";
import {
  ReferenceTopicVocabulary,
  ReferencePhrasalVerbs,
  ReferencePhrases,
  ReferenceIdioms,
  ReferenceWordFormation,
} from "./reference";
import { RevisionTest1 } from "./revision-test-1";
import { RevisionTest2 } from "./revision-test-2";
import { RevisionTest3 } from "./revision-test-3";
import { RevisionTest4 } from "./revision-test-4";
import { RevisionTest5 } from "./revision-test-5";
import { RevisionTest6 } from "./revision-test-6";
import { clearDestinationAnswerStore } from "../destination/workbook-exercise";
import "../ielts.css";
import "../destination/destination.css";

const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbm",
  display: "swap",
});

type View = "overview" | "practice";
type UnitId =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 19
  | 20
  | 21
  | 22
  | 23
  | 24
  | 25
  | 26;
type ReviewId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;
type ProgressTestId = 1 | 2;
type ReferenceId = "topic" | "phrasal" | "phrases" | "idioms" | "word-formation";
type RevisionId = 1 | 2 | 3 | 4 | 5 | 6;
type CourseSection = {
  unit: UnitId;
  view: View;
  label: string;
  review?: ReviewId;
  progressTest?: ProgressTestId;
  reference?: ReferenceId;
  revision?: RevisionId;
};

const unitMeta: Record<
  UnitId,
  { kicker: string; title: string; overviewMin: number; practiceMin: number }
> = {
  1: {
    kicker: "Unit 1 · Grammar",
    title: "Present time",
    overviewMin: 12,
    practiceMin: 25,
  },
  2: {
    kicker: "Unit 2 · Vocabulary",
    title: "Thinking and learning",
    overviewMin: 10,
    practiceMin: 30,
  },
  3: {
    kicker: "Unit 3 · Grammar",
    title: "Past time",
    overviewMin: 12,
    practiceMin: 35,
  },
  4: {
    kicker: "Unit 4 · Vocabulary",
    title: "Change and technology",
    overviewMin: 10,
    practiceMin: 35,
  },
  5: {
    kicker: "Unit 5 · Grammar",
    title: "Future time",
    overviewMin: 12,
    practiceMin: 35,
  },
  6: {
    kicker: "Unit 6 · Vocabulary",
    title: "Time and work",
    overviewMin: 10,
    practiceMin: 35,
  },
  7: {
    kicker: "Unit 7 · Grammar",
    title: "Passives and causatives",
    overviewMin: 12,
    practiceMin: 35,
  },
  8: {
    kicker: "Unit 8 · Vocabulary",
    title: "Movement and transport",
    overviewMin: 10,
    practiceMin: 35,
  },
  9: {
    kicker: "Unit 9 · Grammar",
    title: "Modals and semi-modals",
    overviewMin: 12,
    practiceMin: 35,
  },
  10: {
    kicker: "Unit 10 · Vocabulary",
    title: "Communication and the media",
    overviewMin: 10,
    practiceMin: 40,
  },
  11: {
    kicker: "Unit 11 · Grammar",
    title: "Conditionals",
    overviewMin: 12,
    practiceMin: 35,
  },
  12: {
    kicker: "Unit 12 · Vocabulary",
    title: "Chance and nature",
    overviewMin: 10,
    practiceMin: 40,
  },
  13: {
    kicker: "Unit 13 · Grammar",
    title: "Unreal time",
    overviewMin: 12,
    practiceMin: 35,
  },
  14: {
    kicker: "Unit 14 · Vocabulary",
    title: "Quantity and money",
    overviewMin: 10,
    practiceMin: 40,
  },
  15: {
    kicker: "Unit 15 · Grammar",
    title: "Adjectives and adverbs",
    overviewMin: 12,
    practiceMin: 35,
  },
  16: {
    kicker: "Unit 16 · Vocabulary",
    title: "Materials and the built environment",
    overviewMin: 10,
    practiceMin: 40,
  },
  17: {
    kicker: "Unit 17 · Grammar",
    title: "Clauses",
    overviewMin: 12,
    practiceMin: 40,
  },
  18: {
    kicker: "Unit 18 · Vocabulary",
    title: "Reactions and health",
    overviewMin: 10,
    practiceMin: 40,
  },
  19: {
    kicker: "Unit 19 · Grammar",
    title: "Complex sentences",
    overviewMin: 12,
    practiceMin: 40,
  },
  20: {
    kicker: "Unit 20 · Vocabulary",
    title: "Power and social issues",
    overviewMin: 10,
    practiceMin: 40,
  },
  21: {
    kicker: "Unit 21 · Grammar",
    title: "Noun phrases",
    overviewMin: 12,
    practiceMin: 40,
  },
  22: {
    kicker: "Unit 22 · Vocabulary",
    title: "Quality and the arts",
    overviewMin: 10,
    practiceMin: 40,
  },
  23: {
    kicker: "Unit 23 · Grammar",
    title: "Verbal complements",
    overviewMin: 12,
    practiceMin: 40,
  },
  24: {
    kicker: "Unit 24 · Vocabulary",
    title: "Relationships and people",
    overviewMin: 10,
    practiceMin: 40,
  },
  25: {
    kicker: "Unit 25 · Grammar",
    title: "Reporting",
    overviewMin: 12,
    practiceMin: 40,
  },
  26: {
    kicker: "Unit 26 · Vocabulary",
    title: "Preference and leisure activities",
    overviewMin: 10,
    practiceMin: 40,
  },
};

const reviewMeta: Record<
  ReviewId,
  { label: string; crumb: string; minutes: number; unit: UnitId }
> = {
  1: {
    label: "Review 1 · Units 1 and 2",
    crumb: "Review 1 / Units 1 and 2",
    minutes: 25,
    unit: 2,
  },
  2: {
    label: "Review 2 · Units 3 and 4",
    crumb: "Review 2 / Units 3 and 4",
    minutes: 25,
    unit: 4,
  },
  3: {
    label: "Review 3 · Units 5 and 6",
    crumb: "Review 3 / Units 5 and 6",
    minutes: 25,
    unit: 6,
  },
  4: {
    label: "Review 4 · Units 7 and 8",
    crumb: "Review 4 / Units 7 and 8",
    minutes: 25,
    unit: 8,
  },
  5: {
    label: "Review 5 · Units 9 and 10",
    crumb: "Review 5 / Units 9 and 10",
    minutes: 25,
    unit: 10,
  },
  6: {
    label: "Review 6 · Units 11 and 12",
    crumb: "Review 6 / Units 11 and 12",
    minutes: 25,
    unit: 12,
  },
  7: {
    label: "Review 7 · Units 13 and 14",
    crumb: "Review 7 / Units 13 and 14",
    minutes: 25,
    unit: 14,
  },
  8: {
    label: "Review 8 · Units 15 and 16",
    crumb: "Review 8 / Units 15 and 16",
    minutes: 25,
    unit: 16,
  },
  9: {
    label: "Review 9 · Units 17 and 18",
    crumb: "Review 9 / Units 17 and 18",
    minutes: 25,
    unit: 18,
  },
  10: {
    label: "Review 10 · Units 19 and 20",
    crumb: "Review 10 / Units 19 and 20",
    minutes: 25,
    unit: 20,
  },
  11: {
    label: "Review 11 · Units 21 and 22",
    crumb: "Review 11 / Units 21 and 22",
    minutes: 25,
    unit: 22,
  },
  12: {
    label: "Review 12 · Units 23 and 24",
    crumb: "Review 12 / Units 23 and 24",
    minutes: 25,
    unit: 24,
  },
  13: {
    label: "Review 13 · Units 25 and 26",
    crumb: "Review 13 / Units 25 and 26",
    minutes: 25,
    unit: 26,
  },
};

const progressTestMeta: Record<
  ProgressTestId,
  { label: string; crumb: string; minutes: number; unit: UnitId }
> = {
  1: {
    label: "Progress Test 1 · Units 1–12",
    crumb: "Progress Test 1 / Units 1–12",
    minutes: 50,
    unit: 12,
  },
  2: {
    label: "Progress Test 2 · Units 13–26",
    crumb: "Progress Test 2 / Units 13–26",
    minutes: 50,
    unit: 26,
  },
};

const referenceMeta: Record<
  ReferenceId,
  { label: string; crumb: string; minutes: number; hash: string; unit: UnitId }
> = {
  topic: {
    label: "Topic vocabulary",
    crumb: "Reference / Topic vocabulary",
    minutes: 20,
    hash: "c1-ref-topic",
    unit: 26,
  },
  phrasal: {
    label: "Phrasal verbs",
    crumb: "Reference / Phrasal verbs",
    minutes: 15,
    hash: "c1-ref-phrasal",
    unit: 26,
  },
  phrases: {
    label: "Phrases, patterns and collocations",
    crumb: "Reference / Phrases and collocations",
    minutes: 15,
    hash: "c1-ref-phrases",
    unit: 26,
  },
  idioms: {
    label: "Idioms",
    crumb: "Reference / Idioms",
    minutes: 10,
    hash: "c1-ref-idioms",
    unit: 26,
  },
  "word-formation": {
    label: "Word formation",
    crumb: "Reference / Word formation",
    minutes: 10,
    hash: "c1-ref-word-formation",
    unit: 26,
  },
};

const revisionMeta: Record<
  RevisionId,
  { label: string; crumb: string; minutes: number; unit: UnitId }
> = {
  1: {
    label: "Revision Test 1 · Units 1–4",
    crumb: "Revision Test 1 / Units 1–4",
    minutes: 30,
    unit: 4,
  },
  2: {
    label: "Revision Test 2 · Units 5–8",
    crumb: "Revision Test 2 / Units 5–8",
    minutes: 30,
    unit: 8,
  },
  3: {
    label: "Revision Test 3 · Units 9–12",
    crumb: "Revision Test 3 / Units 9–12",
    minutes: 30,
    unit: 12,
  },
  4: {
    label: "Revision Test 4 · Units 13–16",
    crumb: "Revision Test 4 / Units 13–16",
    minutes: 30,
    unit: 16,
  },
  5: {
    label: "Revision Test 5 · Units 17–20",
    crumb: "Revision Test 5 / Units 17–20",
    minutes: 30,
    unit: 20,
  },
  6: {
    label: "Revision Test 6 · Units 21–24",
    crumb: "Revision Test 6 / Units 21–24",
    minutes: 30,
    unit: 24,
  },
};

const courseSections: CourseSection[] = [
  { unit: 1, view: "overview", label: "Overview" },
  { unit: 1, view: "practice", label: "Practice" },
  { unit: 2, view: "overview", label: "Unit 2 Overview" },
  { unit: 2, view: "practice", label: "Practice" },
  { unit: 2, view: "overview", label: "Review 1", review: 1 },
  { unit: 3, view: "overview", label: "Overview" },
  { unit: 3, view: "practice", label: "Practice" },
  { unit: 4, view: "overview", label: "Unit 4 Overview" },
  { unit: 4, view: "practice", label: "Practice" },
  { unit: 4, view: "overview", label: "Review 2", review: 2 },
  { unit: 5, view: "overview", label: "Overview" },
  { unit: 5, view: "practice", label: "Practice" },
  { unit: 6, view: "overview", label: "Unit 6 Overview" },
  { unit: 6, view: "practice", label: "Practice" },
  { unit: 6, view: "overview", label: "Review 3", review: 3 },
  { unit: 7, view: "overview", label: "Overview" },
  { unit: 7, view: "practice", label: "Practice" },
  { unit: 8, view: "overview", label: "Unit 8 Overview" },
  { unit: 8, view: "practice", label: "Practice" },
  { unit: 8, view: "overview", label: "Review 4", review: 4 },
  { unit: 9, view: "overview", label: "Overview" },
  { unit: 9, view: "practice", label: "Practice" },
  { unit: 10, view: "overview", label: "Unit 10 Overview" },
  { unit: 10, view: "practice", label: "Practice" },
  { unit: 10, view: "overview", label: "Review 5", review: 5 },
  { unit: 11, view: "overview", label: "Overview" },
  { unit: 11, view: "practice", label: "Practice" },
  { unit: 12, view: "overview", label: "Unit 12 Overview" },
  { unit: 12, view: "practice", label: "Practice" },
  { unit: 12, view: "overview", label: "Review 6", review: 6 },
  { unit: 12, view: "overview", label: "Progress Test 1", progressTest: 1 },
  { unit: 13, view: "overview", label: "Overview" },
  { unit: 13, view: "practice", label: "Practice" },
  { unit: 14, view: "overview", label: "Unit 14 Overview" },
  { unit: 14, view: "practice", label: "Practice" },
  { unit: 14, view: "overview", label: "Review 7", review: 7 },
  { unit: 15, view: "overview", label: "Overview" },
  { unit: 15, view: "practice", label: "Practice" },
  { unit: 16, view: "overview", label: "Unit 16 Overview" },
  { unit: 16, view: "practice", label: "Practice" },
  { unit: 16, view: "overview", label: "Review 8", review: 8 },
  { unit: 17, view: "overview", label: "Overview" },
  { unit: 17, view: "practice", label: "Practice" },
  { unit: 18, view: "overview", label: "Unit 18 Overview" },
  { unit: 18, view: "practice", label: "Practice" },
  { unit: 18, view: "overview", label: "Review 9", review: 9 },
  { unit: 19, view: "overview", label: "Overview" },
  { unit: 19, view: "practice", label: "Practice" },
  { unit: 20, view: "overview", label: "Unit 20 Overview" },
  { unit: 20, view: "practice", label: "Practice" },
  { unit: 20, view: "overview", label: "Review 10", review: 10 },
  { unit: 21, view: "overview", label: "Overview" },
  { unit: 21, view: "practice", label: "Practice" },
  { unit: 22, view: "overview", label: "Unit 22 Overview" },
  { unit: 22, view: "practice", label: "Practice" },
  { unit: 22, view: "overview", label: "Review 11", review: 11 },
  { unit: 23, view: "overview", label: "Overview" },
  { unit: 23, view: "practice", label: "Practice" },
  { unit: 24, view: "overview", label: "Unit 24 Overview" },
  { unit: 24, view: "practice", label: "Practice" },
  { unit: 24, view: "overview", label: "Review 12", review: 12 },
  { unit: 25, view: "overview", label: "Overview" },
  { unit: 25, view: "practice", label: "Practice" },
  { unit: 26, view: "overview", label: "Unit 26 Overview" },
  { unit: 26, view: "practice", label: "Practice" },
  { unit: 26, view: "overview", label: "Review 13", review: 13 },
  { unit: 26, view: "overview", label: "Progress Test 2", progressTest: 2 },
  { unit: 26, view: "overview", label: "Topic vocabulary", reference: "topic" },
  { unit: 26, view: "overview", label: "Phrasal verbs", reference: "phrasal" },
  { unit: 26, view: "overview", label: "Phrases", reference: "phrases" },
  { unit: 26, view: "overview", label: "Idioms", reference: "idioms" },
  { unit: 26, view: "overview", label: "Word formation", reference: "word-formation" },
  { unit: 4, view: "overview", label: "Revision Test 1", revision: 1 },
  { unit: 8, view: "overview", label: "Revision Test 2", revision: 2 },
  { unit: 12, view: "overview", label: "Revision Test 3", revision: 3 },
  { unit: 16, view: "overview", label: "Revision Test 4", revision: 4 },
  { unit: 20, view: "overview", label: "Revision Test 5", revision: 5 },
  { unit: 24, view: "overview", label: "Revision Test 6", revision: 6 },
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
  "c1-u4-overview",
  "c1-u4-practice",
  "c1-r2",
  "c1-u5-overview",
  "c1-u5-practice",
  "c1-u6-overview",
  "c1-u6-practice",
  "c1-r3",
  "c1-u7-overview",
  "c1-u7-practice",
  "c1-u8-overview",
  "c1-u8-practice",
  "c1-r4",
  "c1-u9-overview",
  "c1-u9-practice",
  "c1-u10-overview",
  "c1-u10-practice",
  "c1-r5",
  "c1-u11-overview",
  "c1-u11-practice",
  "c1-u12-overview",
  "c1-u12-practice",
  "c1-r6",
  "c1-pt1",
  "c1-u13-overview",
  "c1-u13-practice",
  "c1-u14-overview",
  "c1-u14-practice",
  "c1-r7",
  "c1-u15-overview",
  "c1-u15-practice",
  "c1-u16-overview",
  "c1-u16-practice",
  "c1-r8",
  "c1-u17-overview",
  "c1-u17-practice",
  "c1-u18-overview",
  "c1-u18-practice",
  "c1-r9",
  "c1-u19-overview",
  "c1-u19-practice",
  "c1-u20-overview",
  "c1-u20-practice",
  "c1-r10",
  "c1-u21-overview",
  "c1-u21-practice",
  "c1-u22-overview",
  "c1-u22-practice",
  "c1-r11",
  "c1-u23-overview",
  "c1-u23-practice",
  "c1-u24-overview",
  "c1-u24-practice",
  "c1-r12",
  "c1-u25-overview",
  "c1-u25-practice",
  "c1-u26-overview",
  "c1-u26-practice",
  "c1-r13",
  "c1-pt2",
  "c1-ref-topic",
  "c1-ref-phrasal",
  "c1-ref-phrases",
  "c1-ref-idioms",
  "c1-ref-word-formation",
  "c1-rt1",
  "c1-rt2",
  "c1-rt3",
  "c1-rt4",
  "c1-rt5",
  "c1-rt6",
] as const;

const noteLabels: Record<(typeof lessonIds)[number], string> = {
  "c1-u1-overview": "Unit 1 · Overview",
  "c1-u1-practice": "Unit 1 · Practice",
  "c1-u2-overview": "Unit 2 · Overview",
  "c1-u2-practice": "Unit 2 · Practice",
  "c1-r1": "Review 1",
  "c1-u3-overview": "Unit 3 · Overview",
  "c1-u3-practice": "Unit 3 · Practice",
  "c1-u4-overview": "Unit 4 · Overview",
  "c1-u4-practice": "Unit 4 · Practice",
  "c1-r2": "Review 2",
  "c1-u5-overview": "Unit 5 · Overview",
  "c1-u5-practice": "Unit 5 · Practice",
  "c1-u6-overview": "Unit 6 · Overview",
  "c1-u6-practice": "Unit 6 · Practice",
  "c1-r3": "Review 3",
  "c1-u7-overview": "Unit 7 · Overview",
  "c1-u7-practice": "Unit 7 · Practice",
  "c1-u8-overview": "Unit 8 · Overview",
  "c1-u8-practice": "Unit 8 · Practice",
  "c1-r4": "Review 4",
  "c1-u9-overview": "Unit 9 · Overview",
  "c1-u9-practice": "Unit 9 · Practice",
  "c1-u10-overview": "Unit 10 · Overview",
  "c1-u10-practice": "Unit 10 · Practice",
  "c1-r5": "Review 5",
  "c1-u11-overview": "Unit 11 · Overview",
  "c1-u11-practice": "Unit 11 · Practice",
  "c1-u12-overview": "Unit 12 · Overview",
  "c1-u12-practice": "Unit 12 · Practice",
  "c1-r6": "Review 6",
  "c1-pt1": "Progress Test 1",
  "c1-u13-overview": "Unit 13 · Overview",
  "c1-u13-practice": "Unit 13 · Practice",
  "c1-u14-overview": "Unit 14 · Overview",
  "c1-u14-practice": "Unit 14 · Practice",
  "c1-r7": "Review 7",
  "c1-u15-overview": "Unit 15 · Overview",
  "c1-u15-practice": "Unit 15 · Practice",
  "c1-u16-overview": "Unit 16 · Overview",
  "c1-u16-practice": "Unit 16 · Practice",
  "c1-r8": "Review 8",
  "c1-u17-overview": "Unit 17 · Overview",
  "c1-u17-practice": "Unit 17 · Practice",
  "c1-u18-overview": "Unit 18 · Overview",
  "c1-u18-practice": "Unit 18 · Practice",
  "c1-r9": "Review 9",
  "c1-u19-overview": "Unit 19 · Overview",
  "c1-u19-practice": "Unit 19 · Practice",
  "c1-u20-overview": "Unit 20 · Overview",
  "c1-u20-practice": "Unit 20 · Practice",
  "c1-r10": "Review 10",
  "c1-u21-overview": "Unit 21 · Overview",
  "c1-u21-practice": "Unit 21 · Practice",
  "c1-u22-overview": "Unit 22 · Overview",
  "c1-u22-practice": "Unit 22 · Practice",
  "c1-r11": "Review 11",
  "c1-u23-overview": "Unit 23 · Overview",
  "c1-u23-practice": "Unit 23 · Practice",
  "c1-u24-overview": "Unit 24 · Overview",
  "c1-u24-practice": "Unit 24 · Practice",
  "c1-r12": "Review 12",
  "c1-u25-overview": "Unit 25 · Overview",
  "c1-u25-practice": "Unit 25 · Practice",
  "c1-u26-overview": "Unit 26 · Overview",
  "c1-u26-practice": "Unit 26 · Practice",
  "c1-r13": "Review 13",
  "c1-pt2": "Progress Test 2",
  "c1-ref-topic": "Reference · Topic vocabulary",
  "c1-ref-phrasal": "Reference · Phrasal verbs",
  "c1-ref-phrases": "Reference · Phrases",
  "c1-ref-idioms": "Reference · Idioms",
  "c1-ref-word-formation": "Reference · Word formation",
  "c1-rt1": "Revision Test 1",
  "c1-rt2": "Revision Test 2",
  "c1-rt3": "Revision Test 3",
  "c1-rt4": "Revision Test 4",
  "c1-rt5": "Revision Test 5",
  "c1-rt6": "Revision Test 6",
};

function sectionHref(section: CourseSection) {
  if (section.progressTest) return `#c1-pt${section.progressTest}`;
  if (section.revision) return `#c1-rt${section.revision}`;
  if (section.reference) return `#${referenceMeta[section.reference].hash}`;
  if (section.review) return `#c1-r${section.review}`;
  return `#c1-u${section.unit}-${section.view}`;
}

export function DestinationC1C2Course() {
  const [view, setView] = useState<View>("overview");
  const [unit, setUnit] = useState<UnitId>(1);
  const [review, setReview] = useState<ReviewId | null>(null);
  const [progressTest, setProgressTest] = useState<ProgressTestId | null>(null);
  const [reference, setReference] = useState<ReferenceId | null>(null);
  const [revision, setRevision] = useState<RevisionId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cardsOpen, setCardsOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [answersEpoch, setAnswersEpoch] = useState(0);
  const [resetTarget, setResetTarget] = useState<null | "all" | "section">(null);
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
    pt1: true,
    u13: true,
    u14: true,
    r7: true,
    u15: true,
    u16: true,
    r8: true,
    u17: true,
    u18: true,
    r9: true,
    u19: true,
    u20: true,
    r10: true,
    u21: true,
    u22: true,
    r11: true,
    u23: true,
    u24: true,
    r12: true,
    u25: true,
    u26: true,
    r13: true,
    pt2: true,
    ref: true,
    rt1: true,
    rt2: true,
    rt3: true,
    rt4: true,
    rt5: true,
    rt6: true,
  });
  const stageRef = useRef<HTMLDivElement>(null);
  const resetRefs = useRef<Record<UnitId, () => void>>({
    1: () => {},
    2: () => {},
    3: () => {},
    4: () => {},
    5: () => {},
    6: () => {},
    7: () => {},
    8: () => {},
    9: () => {},
    10: () => {},
    11: () => {},
    12: () => {},
    13: () => {},
    14: () => {},
    15: () => {},
    16: () => {},
    17: () => {},
    18: () => {},
    19: () => {},
    20: () => {},
    21: () => {},
    22: () => {},
    23: () => {},
    24: () => {},
    25: () => {},
    26: () => {},
  });
  const registerReset = useCallback(
    (id: UnitId) => (reset: () => void) => {
      resetRefs.current[id] = reset;
    },
    [],
  );
  const progress = useProgress();
  const flashcards = useFlashcards();
  const notes = useNotes();
  const activeId = progressTest
    ? `c1-pt${progressTest}`
    : revision
      ? `c1-rt${revision}`
      : reference
        ? referenceMeta[reference].hash
        : review
          ? `c1-r${review}`
          : `c1-u${unit}-${view}`;
  const isRead = progress.isDone(activeId);
  const activeSectionIndex = courseSections.findIndex(
    (section) =>
      section.unit === unit &&
      section.view === view &&
      (section.review ?? null) === review &&
      (section.progressTest ?? null) === progressTest &&
      (section.reference ?? null) === reference &&
      (section.revision ?? null) === revision,
  );
  const previousSection = courseSections[activeSectionIndex - 1];
  const nextSection = courseSections[activeSectionIndex + 1];
  const estimatedMinutes = progressTest
    ? progressTestMeta[progressTest].minutes
    : revision
      ? revisionMeta[revision].minutes
      : reference
        ? referenceMeta[reference].minutes
        : review
          ? reviewMeta[review].minutes
          : view === "overview"
            ? unitMeta[unit].overviewMin
            : unitMeta[unit].practiceMin;

  useEffect(() => {
    const syncView = () => {
      const hash = window.location.hash;
      const progressMatch = /^#c1-pt(\d+)/.exec(hash);
      if (progressMatch) {
        const id = Number(progressMatch[1]) as ProgressTestId;
        if (progressTestMeta[id]) {
          setProgressTest(id);
          setRevision(null);
          setReference(null);
          setReview(null);
          setUnit(progressTestMeta[id].unit);
          setView("overview");
          return;
        }
      }
      const revisionMatch = /^#c1-rt(\d+)/.exec(hash);
      if (revisionMatch) {
        const id = Number(revisionMatch[1]) as RevisionId;
        if (revisionMeta[id]) {
          setProgressTest(null);
          setRevision(id);
          setReference(null);
          setReview(null);
          setUnit(revisionMeta[id].unit);
          setView("overview");
          return;
        }
      }
      const referenceMatch = /^#c1-ref-([a-z-]+)/.exec(hash);
      if (referenceMatch) {
        const id = referenceMatch[1] as ReferenceId;
        if (referenceMeta[id]) {
          setProgressTest(null);
          setRevision(null);
          setReference(id);
          setReview(null);
          setUnit(referenceMeta[id].unit);
          setView("overview");
          return;
        }
      }
      const reviewMatch = /^#c1-r(\d+)/.exec(hash);
      if (reviewMatch) {
        const id = Number(reviewMatch[1]) as ReviewId;
        if (reviewMeta[id]) {
          setProgressTest(null);
          setRevision(null);
          setReference(null);
          setReview(id);
          setUnit(reviewMeta[id].unit);
          setView("overview");
          return;
        }
      }
      setProgressTest(null);
      setRevision(null);
      setReference(null);
      setReview(null);
      const unitMatch = /^#c1-u(\d+)/.exec(hash);
      const nextUnit = Number(unitMatch?.[1] ?? 1) as UnitId;
      setUnit(unitMeta[nextUnit] ? nextUnit : 1);
      setView(hash.endsWith("-practice") ? "practice" : "overview");
    };
    syncView();
    window.addEventListener("hashchange", syncView);
    return () => window.removeEventListener("hashchange", syncView);
  }, []);

  useEffect(() => {
    if (!menuOpen && !resetTarget) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (resetTarget) {
        setResetTarget(null);
        return;
      }
      setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, resetTarget]);

  function openSection(section: CourseSection) {
    setProgressTest(section.progressTest ?? null);
    setRevision(section.revision ?? null);
    setReference(section.reference ?? null);
    setReview(section.review ?? null);
    setUnit(section.unit);
    setView(section.view);
    setMenuOpen(false);
    window.history.replaceState(null, "", sectionHref(section));
  }

  function toggleFolder(key: string) {
    setOpenFolders((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function openNote(note: Note) {
    const target = courseSections.find((section) =>
      section.progressTest
        ? note.chapterId === `c1-pt${section.progressTest}`
        : section.revision
          ? note.chapterId === `c1-rt${section.revision}`
          : section.reference
            ? note.chapterId === referenceMeta[section.reference].hash
            : section.review
              ? note.chapterId === `c1-r${section.review}`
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

  function renderUnitFolder(id: UnitId, folderKey: string) {
    const meta = unitMeta[id];
    const open = openFolders[folderKey];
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
              d="M9.5 6.5 16 12l-6.5 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="part-name">
            <span className="d1-part-num">{id}</span>
            <span className="d1-part-title">{meta.title}</span>
          </span>
          <span
            className={`count${progress.countOf([`c1-u${id}-overview`, `c1-u${id}-practice`]) > 0 ? "has-done" : ""}${progress.countOf([`c1-u${id}-overview`, `c1-u${id}-practice`]) === 2 ? "is-complete" : ""}`}
          >
            {progress.countOf([`c1-u${id}-overview`, `c1-u${id}-practice`])}/2
          </span>
        </button>
        {open && (
          <ul className="tree">
            {(["overview", "practice"] as const).map((item) => (
              <li key={item}>
                <a
                  href={`#c1-u${id}-${item}`}
                  className={`leaf ${unit === id && view === item && !review && !progressTest ? "is-active" : ""}`}
                  aria-current={
                    unit === id && view === item && !review && !progressTest ? "page" : undefined
                  }
                  onClick={(event) => {
                    event.preventDefault();
                    openSection({
                      unit: id,
                      view: item,
                      label: item === "overview" ? "Overview" : "Practice",
                    });
                  }}
                >
                  <span className="d1-leaf-label">
                    {item === "overview" ? "Overview" : "Practice"}
                  </span>
                  {progress.isDone(`c1-u${id}-${item}`) && (
                    <span className="tick" aria-label="completed">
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
    const lessonId = `c1-r${id}` as const;
    return (
      <li key={`r${id}`}>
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
              d="M9.5 6.5 16 12l-6.5 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="part-name">
            <span className="d1-part-num">R{id}</span>
            <span className="d1-part-title">{meta.label.replace(/^Review \d+ · /, "")}</span>
          </span>
          <span
            className={`count${progress.countOf([lessonId]) > 0 ? "has-done is-complete" : ""}`}
          >
            {progress.countOf([lessonId])}/1
          </span>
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
                <span className="d1-leaf-label">Exercises</span>
                {progress.isDone(lessonId) && (
                  <span className="tick" aria-label="completed">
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
    const lessonId = `c1-pt${id}` as const;
    return (
      <li key={`pt${id}`}>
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
              d="M9.5 6.5 16 12l-6.5 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="part-name">
            <span className="d1-part-num">PT{id}</span>
            <span className="d1-part-title">{meta.label.replace(/^Progress Test \d+ · /, "")}</span>
          </span>
          <span
            className={`count${progress.countOf([lessonId]) > 0 ? "has-done is-complete" : ""}`}
          >
            {progress.countOf([lessonId])}/1
          </span>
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
                <span className="d1-leaf-label">Exercises</span>
                {progress.isDone(lessonId) && (
                  <span className="tick" aria-label="completed">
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

  function renderReferenceGroup() {
    const open = openFolders.ref;
    const ids = Object.keys(referenceMeta) as ReferenceId[];
    const lessonList = ids.map((id) => referenceMeta[id].hash);
    return (
      <li key="ref">
        <button
          type="button"
          className="part-toggle"
          aria-expanded={open}
          onClick={() => toggleFolder("ref")}
        >
          <svg
            className={`chevron ${open ? "is-open" : ""}`}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M9.5 6.5 16 12l-6.5 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="part-name">
            <span className="d1-part-num">Ref</span>
            <span className="d1-part-title">Databases</span>
          </span>
          <span
            className={`count${progress.countOf(lessonList) > 0 ? "has-done" : ""}${progress.countOf(lessonList) === lessonList.length ? "is-complete" : ""}`}
          >
            {progress.countOf(lessonList)}/{lessonList.length}
          </span>
        </button>
        {open && (
          <ul className="tree">
            {ids.map((id) => {
              const meta = referenceMeta[id];
              const lessonId = meta.hash;
              return (
                <li key={id}>
                  <a
                    href={`#${lessonId}`}
                    className={`leaf ${reference === id ? "is-active" : ""}`}
                    aria-current={reference === id ? "page" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      openSection({
                        unit: meta.unit,
                        view: "overview",
                        label: meta.label,
                        reference: id,
                      });
                    }}
                  >
                    <span className="d1-leaf-label">{meta.label}</span>
                    {progress.isDone(lessonId) && (
                      <span className="tick" aria-label="completed">
                        ✓
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </li>
    );
  }

  function renderRevisionFolder(id: RevisionId, folderKey: string) {
    const meta = revisionMeta[id];
    const open = openFolders[folderKey];
    const lessonId = `c1-rt${id}` as const;
    return (
      <li key={`rt${id}`}>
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
              d="M9.5 6.5 16 12l-6.5 5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="part-name">
            <span className="d1-part-num">RT{id}</span>
            <span className="d1-part-title">{meta.label.replace(/^Revision Test \d+ · /, "")}</span>
          </span>
          <span
            className={`count${progress.countOf([lessonId]) > 0 ? "has-done is-complete" : ""}`}
          >
            {progress.countOf([lessonId])}/1
          </span>
        </button>
        {open && (
          <ul className="tree">
            <li>
              <a
                href={`#${lessonId}`}
                className={`leaf ${revision === id ? "is-active" : ""}`}
                aria-current={revision === id ? "page" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  openSection({
                    unit: meta.unit,
                    view: "overview",
                    label: `Revision Test ${id}`,
                    revision: id,
                  });
                }}
              >
                <span className="d1-leaf-label">Exercises</span>
                {progress.isDone(lessonId) && (
                  <span className="tick" aria-label="completed">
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

  return (
    <div data-page-theme="light" className={`ielts-app d1-app c1-app ${mono.variable}`}>
      <header className="topbar">
        <div className="topbar-left">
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
          <button
            type="button"
            className="d1-contents-btn"
            aria-label={menuOpen ? "Close contents" : "Open contents"}
            aria-expanded={menuOpen}
            aria-controls="c1-course-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MenuIcon open={menuOpen} />
            <span>Contents</span>
          </button>
        </div>
      </header>
      {menuOpen && (
        <button
          type="button"
          className="d1-drawer-backdrop"
          aria-label="Close contents"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside
        id="c1-course-menu"
        className={`d1-drawer ${menuOpen ? "is-open" : ""}`}
        aria-label="Course contents"
        aria-hidden={!menuOpen}
      >
        <div className="d1-drawer-head">
          <span>Contents</span>
          <button
            type="button"
            className="d1-drawer-close"
            aria-label="Close contents"
            onClick={() => setMenuOpen(false)}
          >
            <MenuIcon open />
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
          {renderProgressTestFolder(1, "pt1")}
          {renderUnitFolder(13, "u13")}
          {renderUnitFolder(14, "u14")}
          {renderReviewFolder(7, "r7")}
          {renderUnitFolder(15, "u15")}
          {renderUnitFolder(16, "u16")}
          {renderReviewFolder(8, "r8")}
          {renderUnitFolder(17, "u17")}
          {renderUnitFolder(18, "u18")}
          {renderReviewFolder(9, "r9")}
          {renderUnitFolder(19, "u19")}
          {renderUnitFolder(20, "u20")}
          {renderReviewFolder(10, "r10")}
          {renderUnitFolder(21, "u21")}
          {renderUnitFolder(22, "u22")}
          {renderReviewFolder(11, "r11")}
          {renderUnitFolder(23, "u23")}
          {renderUnitFolder(24, "u24")}
          {renderReviewFolder(12, "r12")}
          {renderUnitFolder(25, "u25")}
          {renderUnitFolder(26, "u26")}
          {renderReviewFolder(13, "r13")}
          {renderProgressTestFolder(2, "pt2")}
          {renderReferenceGroup()}
          {renderRevisionFolder(1, "rt1")}
          {renderRevisionFolder(2, "rt2")}
          {renderRevisionFolder(3, "rt3")}
          {renderRevisionFolder(4, "rt4")}
          {renderRevisionFolder(5, "rt5")}
          {renderRevisionFolder(6, "rt6")}
        </ul>
        <div className="d1-drawer-foot">
          <div
            className={`progress${progress.countOf(lessonIds) > 0 ? " has-progress" : ""}${progress.countOf(lessonIds) > 0 && progress.countOf(lessonIds) === lessonIds.length ? " is-complete" : ""}`}
          >
            <span>Progress</span>
            <strong>
              {progress.countOf(lessonIds)}
              <span aria-hidden="true">/</span>
              {lessonIds.length}
            </strong>
          </div>
          <button type="button" className="d1-reset-all" onClick={() => setResetTarget("all")}>
            Reset all
          </button>
        </div>
      </aside>
      <div className="shell">
        <main className="lesson">
          <div className="lesson-head">
            <p className="crumbs">
              {progressTest
                ? progressTestMeta[progressTest].crumb
                : revision
                  ? revisionMeta[revision].crumb
                  : reference
                    ? referenceMeta[reference].crumb
                    : review
                      ? reviewMeta[review].crumb
                      : `Unit ${unit} / ${unitMeta[unit].title}`}
            </p>
            <div className="d1-lesson-tools">
              <ul className="chips" aria-label="About this section">
                <li className="chip y">{estimatedMinutes} min</li>
                <li className="chip y">
                  {progressTest
                    ? "Progress Test"
                    : revision
                      ? "Revision Test"
                      : reference
                        ? "Reference"
                        : review
                          ? "Review"
                          : view === "overview"
                            ? "Overview"
                            : "Practice"}
                </li>
              </ul>
              {view === "practice" && !review && !progressTest && !reference && !revision && (
                <button
                  type="button"
                  className="d1-btn d1-unit-reset"
                  aria-label={`Reset answers for Unit ${unit}`}
                  onClick={() => setResetTarget("section")}
                >
                  Reset answers
                </button>
              )}
            </div>
          </div>
          <div ref={stageRef} className="stage" key={answersEpoch}>
            {progressTest === 1 ? (
              <ProgressTest1 />
            ) : progressTest === 2 ? (
              <ProgressTest2 />
            ) : revision === 1 ? (
              <RevisionTest1 />
            ) : revision === 2 ? (
              <RevisionTest2 />
            ) : revision === 3 ? (
              <RevisionTest3 />
            ) : revision === 4 ? (
              <RevisionTest4 />
            ) : revision === 5 ? (
              <RevisionTest5 />
            ) : revision === 6 ? (
              <RevisionTest6 />
            ) : reference === "topic" ? (
              <ReferenceTopicVocabulary />
            ) : reference === "phrasal" ? (
              <ReferencePhrasalVerbs />
            ) : reference === "phrases" ? (
              <ReferencePhrases />
            ) : reference === "idioms" ? (
              <ReferenceIdioms />
            ) : reference === "word-formation" ? (
              <ReferenceWordFormation />
            ) : review === 1 ? (
              <Review1 />
            ) : review === 2 ? (
              <Review2 />
            ) : review === 3 ? (
              <Review3 />
            ) : review === 4 ? (
              <Review4 />
            ) : review === 5 ? (
              <Review5 />
            ) : review === 6 ? (
              <Review6 />
            ) : review === 7 ? (
              <Review7 />
            ) : review === 8 ? (
              <Review8 />
            ) : review === 9 ? (
              <Review9 />
            ) : review === 10 ? (
              <Review10 />
            ) : review === 11 ? (
              <Review11 />
            ) : review === 12 ? (
              <Review12 />
            ) : review === 13 ? (
              <Review13 />
            ) : unit === 1 ? (
              <Unit1 view={view} onResetReady={registerReset(1)} />
            ) : view === "overview" ? (
              unit === 2 ? (
                <Unit2Overview />
              ) : unit === 3 ? (
                <Unit3Overview />
              ) : unit === 4 ? (
                <Unit4Overview />
              ) : unit === 5 ? (
                <Unit5Overview />
              ) : unit === 6 ? (
                <Unit6Overview />
              ) : unit === 7 ? (
                <Unit7Overview />
              ) : unit === 8 ? (
                <Unit8Overview />
              ) : unit === 9 ? (
                <Unit9Overview />
              ) : unit === 10 ? (
                <Unit10Overview />
              ) : unit === 11 ? (
                <Unit11Overview />
              ) : unit === 12 ? (
                <Unit12Overview />
              ) : unit === 13 ? (
                <Unit13Overview />
              ) : unit === 14 ? (
                <Unit14Overview />
              ) : unit === 15 ? (
                <Unit15Overview />
              ) : unit === 16 ? (
                <Unit16Overview />
              ) : unit === 17 ? (
                <Unit17Overview />
              ) : unit === 18 ? (
                <Unit18Overview />
              ) : unit === 19 ? (
                <Unit19Overview />
              ) : unit === 20 ? (
                <Unit20Overview />
              ) : unit === 21 ? (
                <Unit21Overview />
              ) : unit === 22 ? (
                <Unit22Overview />
              ) : unit === 23 ? (
                <Unit23Overview />
              ) : unit === 24 ? (
                <Unit24Overview />
              ) : unit === 25 ? (
                <Unit25Overview />
              ) : (
                <Unit26Overview />
              )
            ) : unit === 2 ? (
              <Unit2Practice onResetReady={registerReset(2)} />
            ) : unit === 3 ? (
              <Unit3Practice onResetReady={registerReset(3)} />
            ) : unit === 4 ? (
              <Unit4Practice onResetReady={registerReset(4)} />
            ) : unit === 5 ? (
              <Unit5Practice onResetReady={registerReset(5)} />
            ) : unit === 6 ? (
              <Unit6Practice onResetReady={registerReset(6)} />
            ) : unit === 7 ? (
              <Unit7Practice onResetReady={registerReset(7)} />
            ) : unit === 8 ? (
              <Unit8Practice onResetReady={registerReset(8)} />
            ) : unit === 9 ? (
              <Unit9Practice onResetReady={registerReset(9)} />
            ) : unit === 10 ? (
              <Unit10Practice onResetReady={registerReset(10)} />
            ) : unit === 11 ? (
              <Unit11Practice onResetReady={registerReset(11)} />
            ) : unit === 12 ? (
              <Unit12Practice onResetReady={registerReset(12)} />
            ) : unit === 13 ? (
              <Unit13Practice onResetReady={registerReset(13)} />
            ) : unit === 14 ? (
              <Unit14Practice onResetReady={registerReset(14)} />
            ) : unit === 15 ? (
              <Unit15Practice onResetReady={registerReset(15)} />
            ) : unit === 16 ? (
              <Unit16Practice onResetReady={registerReset(16)} />
            ) : unit === 17 ? (
              <Unit17Practice onResetReady={registerReset(17)} />
            ) : unit === 18 ? (
              <Unit18Practice onResetReady={registerReset(18)} />
            ) : unit === 19 ? (
              <Unit19Practice onResetReady={registerReset(19)} />
            ) : unit === 20 ? (
              <Unit20Practice onResetReady={registerReset(20)} />
            ) : unit === 21 ? (
              <Unit21Practice onResetReady={registerReset(21)} />
            ) : unit === 22 ? (
              <Unit22Practice onResetReady={registerReset(22)} />
            ) : unit === 23 ? (
              <Unit23Practice onResetReady={registerReset(23)} />
            ) : unit === 24 ? (
              <Unit24Practice onResetReady={registerReset(24)} />
            ) : unit === 25 ? (
              <Unit25Practice onResetReady={registerReset(25)} />
            ) : (
              <Unit26Practice onResetReady={registerReset(26)} />
            )}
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
      {resetTarget && (
        <div className="d1-reset-overlay" role="presentation">
          <div
            className="d1-reset-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="c1-reset-title"
            aria-describedby="c1-reset-desc"
          >
            <h2 id="c1-reset-title">
              {resetTarget === "all" ? "Reset all progress?" : `Reset Unit ${unit} answers?`}
            </h2>
            <p id="c1-reset-desc">
              {resetTarget === "all"
                ? "This clears every saved exercise answer and marked-as-read chapter in Destination C1 & C2. Notes and flashcards are kept. This cannot be undone."
                : `This clears saved exercise answers for Unit ${unit} only. Marked-as-read, notes, and flashcards are kept. This cannot be undone.`}
            </p>
            <div className="d1-reset-actions">
              <button type="button" className="btn" onClick={() => setResetTarget(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn primary"
                onClick={() => {
                  if (resetTarget === "all") {
                    clearDestinationAnswerStore("destination-c1-c2:", "destination-c1-c2:answers");
                    progress.clear();
                    setAnswersEpoch((value) => value + 1);
                    setMenuOpen(false);
                  } else {
                    resetRefs.current[unit]();
                  }
                  setResetTarget(null);
                }}
              >
                {resetTarget === "all" ? "Reset all" : "Reset answers"}
              </button>
            </div>
          </div>
        </div>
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
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
