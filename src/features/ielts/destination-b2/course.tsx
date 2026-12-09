"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { JetBrains_Mono } from "next/font/google";
import { createChecklist } from "@/lib/checklist";

import { CourseBookIcon, FlashcardsStackIcon } from "../official/official-icons";
import { FlashcardsPanel } from "../components/flashcards-panel";
import { NotesPanel } from "../components/notes-panel";
import { StudyTools } from "../components/study-tools";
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
import { Unit20Overview } from "./unit-20-overview";
import { Unit20Practice } from "./unit-20-practice";
import { Unit21Overview } from "./unit-21-overview";
import { Unit21Practice } from "./unit-21-practice";
import { Unit22Overview } from "./unit-22-overview";
import { Unit22Practice } from "./unit-22-practice";
import { Unit23Overview } from "./unit-23-overview";
import { Unit23Practice } from "./unit-23-practice";
import { Unit24Overview } from "./unit-24-overview";
import { Unit24Practice } from "./unit-24-practice";
import { Unit25Overview } from "./unit-25-overview";
import { Unit25Practice } from "./unit-25-practice";
import { Unit26Overview } from "./unit-26-overview";
import { Unit26Practice } from "./unit-26-practice";
import { Unit27Overview } from "./unit-27-overview";
import { Unit27Practice } from "./unit-27-practice";
import { Unit28Overview } from "./unit-28-overview";
import { Unit28Practice } from "./unit-28-practice";
import { Review1 } from "./review-1";
import { Review2 } from "./review-2";
import { Review3 } from "./review-3";
import { Review4 } from "./review-4";
import { Review5 } from "./review-5";
import { Review6 } from "./review-6";
import { Review7 } from "./review-7";
import { Review8 } from "./review-8";
import { Review9 } from "./review-9";
import { Review10 } from "./review-10";
import { Review11 } from "./review-11";
import { Review12 } from "./review-12";
import { Review13 } from "./review-13";
import { Review14 } from "./review-14";
import { ProgressTest1 } from "./progress-test-1";
import { ProgressTest2 } from "./progress-test-2";
import {
  ReferenceIrregular,
  ReferenceInfinitiveIng,
  ReferenceReporting,
  ReferenceGlossary,
  ReferencePhrasal,
  ReferencePhrases,
  ReferencePatterns,
  ReferenceFormation,
  ReferenceUsUk,
} from "./reference";
import { RevisionTest1 } from "./revision-test-1";
import { RevisionTest2 } from "./revision-test-2";
import { RevisionTest3 } from "./revision-test-3";
import { RevisionTest4 } from "./revision-test-4";
import { RevisionTest5 } from "./revision-test-5";
import { RevisionTest6 } from "./revision-test-6";
import { RevisionTest7 } from "./revision-test-7";
import { clearDestinationAnswerStore } from "../destination/workbook-exercise";
import "../ielts.css";
import "../destination/destination.css";
import "../destination-c1-c2/course.css";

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
  | 26
  | 27
  | 28;
type ReviewId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14;
type ProgressTestId = 1 | 2;
type ReferenceId =
  | "irregular"
  | "infinitive-ing"
  | "reporting"
  | "glossary"
  | "phrasal"
  | "phrases"
  | "patterns"
  | "formation"
  | "us-uk";
type RevisionId = 1 | 2 | 3 | 4 | 5 | 6 | 7;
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
  20: {
    kicker: "Unit 20 · Vocabulary",
    title: "Weather and the environment",
    overviewMin: 10,
    practiceMin: 28,
  },
  21: {
    kicker: "Unit 21 · Grammar",
    title: "Reported speech / reported questions / reporting verbs",
    overviewMin: 14,
    practiceMin: 32,
  },
  22: {
    kicker: "Unit 22 · Vocabulary",
    title: "Money and shopping",
    overviewMin: 10,
    practiceMin: 28,
  },
  23: {
    kicker: "Unit 23 · Grammar",
    title: "Relative clauses / participles",
    overviewMin: 14,
    practiceMin: 32,
  },
  24: {
    kicker: "Unit 24 · Vocabulary",
    title: "Entertainment",
    overviewMin: 10,
    practiceMin: 28,
  },
  25: {
    kicker: "Unit 25 · Grammar",
    title: "Unreal past, wishes / contrast",
    overviewMin: 14,
    practiceMin: 32,
  },
  26: {
    kicker: "Unit 26 · Vocabulary",
    title: "Fashion and design",
    overviewMin: 10,
    practiceMin: 28,
  },
  27: {
    kicker: "Unit 27 · Grammar",
    title: "Inversions / possessives",
    overviewMin: 14,
    practiceMin: 32,
  },
  28: {
    kicker: "Unit 28 · Vocabulary",
    title: "Work and business",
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
  10: {
    label: "Review 10 · Units 19 and 20",
    crumb: "Review 10 / Units 19 and 20",
    unit: 20,
    minutes: 35,
  },
  11: {
    label: "Review 11 · Units 21 and 22",
    crumb: "Review 11 / Units 21 and 22",
    unit: 22,
    minutes: 35,
  },
  12: {
    label: "Review 12 · Units 23 and 24",
    crumb: "Review 12 / Units 23 and 24",
    unit: 24,
    minutes: 35,
  },
  13: {
    label: "Review 13 · Units 25 and 26",
    crumb: "Review 13 / Units 25 and 26",
    unit: 26,
    minutes: 35,
  },
  14: {
    label: "Review 14 · Units 27 and 28",
    crumb: "Review 14 / Units 27 and 28",
    unit: 28,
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
  2: {
    label: "Progress Test 2 · Units 15–28",
    crumb: "Progress Test 2 / Units 15–28",
    minutes: 50,
    unit: 28,
  },
};

const referenceMeta: Record<
  ReferenceId,
  { label: string; crumb: string; minutes: number; hash: string; unit: UnitId }
> = {
  irregular: {
    label: "Irregular verbs",
    crumb: "Reference / Irregular verbs",
    minutes: 15,
    hash: "b2-ref-irregular",
    unit: 28,
  },
  "infinitive-ing": {
    label: "Verbs + infinitive / -ing",
    crumb: "Reference / Verbs + infinitive / -ing",
    minutes: 15,
    hash: "b2-ref-infinitive-ing",
    unit: 28,
  },
  reporting: {
    label: "Reporting verb patterns",
    crumb: "Reference / Reporting verb patterns",
    minutes: 10,
    hash: "b2-ref-reporting",
    unit: 28,
  },
  glossary: {
    label: "Glossary",
    crumb: "Reference / Glossary",
    minutes: 20,
    hash: "b2-ref-glossary",
    unit: 28,
  },
  phrasal: {
    label: "Phrasal verbs",
    crumb: "Reference / Phrasal verbs",
    minutes: 15,
    hash: "b2-ref-phrasal",
    unit: 28,
  },
  phrases: {
    label: "Phrases and collocations",
    crumb: "Reference / Phrases and collocations",
    minutes: 15,
    hash: "b2-ref-phrases",
    unit: 28,
  },
  patterns: {
    label: "Word patterns",
    crumb: "Reference / Word patterns",
    minutes: 15,
    hash: "b2-ref-patterns",
    unit: 28,
  },
  formation: {
    label: "Word formation",
    crumb: "Reference / Word formation",
    minutes: 10,
    hash: "b2-ref-formation",
    unit: 28,
  },
  "us-uk": {
    label: "US vs UK English",
    crumb: "Reference / US vs UK English",
    minutes: 10,
    hash: "b2-ref-us-uk",
    unit: 28,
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
  7: {
    label: "Revision Test 7 · Units 25–28",
    crumb: "Revision Test 7 / Units 25–28",
    minutes: 30,
    unit: 28,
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
  { unit: 20, view: "overview", label: "Overview" },
  { unit: 20, view: "practice", label: "Practice" },
  { unit: 20, view: "overview", label: "Review 10", review: 10 },
  { unit: 21, view: "overview", label: "Overview" },
  { unit: 21, view: "practice", label: "Practice" },
  { unit: 22, view: "overview", label: "Overview" },
  { unit: 22, view: "practice", label: "Practice" },
  { unit: 22, view: "overview", label: "Review 11", review: 11 },
  { unit: 23, view: "overview", label: "Overview" },
  { unit: 23, view: "practice", label: "Practice" },
  { unit: 24, view: "overview", label: "Overview" },
  { unit: 24, view: "practice", label: "Practice" },
  { unit: 24, view: "overview", label: "Review 12", review: 12 },
  { unit: 25, view: "overview", label: "Overview" },
  { unit: 25, view: "practice", label: "Practice" },
  { unit: 26, view: "overview", label: "Overview" },
  { unit: 26, view: "practice", label: "Practice" },
  { unit: 26, view: "overview", label: "Review 13", review: 13 },
  { unit: 27, view: "overview", label: "Overview" },
  { unit: 27, view: "practice", label: "Practice" },
  { unit: 28, view: "overview", label: "Overview" },
  { unit: 28, view: "practice", label: "Practice" },
  { unit: 28, view: "overview", label: "Review 14", review: 14 },
  { unit: 28, view: "overview", label: "Progress Test 2", progressTest: 2 },
  { unit: 28, view: "overview", label: "Irregular verbs", reference: "irregular" },
  {
    unit: 28,
    view: "overview",
    label: "Verbs + infinitive / -ing",
    reference: "infinitive-ing",
  },
  {
    unit: 28,
    view: "overview",
    label: "Reporting verb patterns",
    reference: "reporting",
  },
  { unit: 28, view: "overview", label: "Glossary", reference: "glossary" },
  { unit: 28, view: "overview", label: "Phrasal verbs", reference: "phrasal" },
  {
    unit: 28,
    view: "overview",
    label: "Phrases and collocations",
    reference: "phrases",
  },
  { unit: 28, view: "overview", label: "Word patterns", reference: "patterns" },
  { unit: 28, view: "overview", label: "Word formation", reference: "formation" },
  { unit: 28, view: "overview", label: "US vs UK English", reference: "us-uk" },
  { unit: 4, view: "overview", label: "Revision Test 1", revision: 1 },
  { unit: 8, view: "overview", label: "Revision Test 2", revision: 2 },
  { unit: 12, view: "overview", label: "Revision Test 3", revision: 3 },
  { unit: 16, view: "overview", label: "Revision Test 4", revision: 4 },
  { unit: 20, view: "overview", label: "Revision Test 5", revision: 5 },
  { unit: 24, view: "overview", label: "Revision Test 6", revision: 6 },
  { unit: 28, view: "overview", label: "Revision Test 7", revision: 7 },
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
  "b2-u20-overview",
  "b2-u20-practice",
  "b2-r10",
  "b2-u21-overview",
  "b2-u21-practice",
  "b2-u22-overview",
  "b2-u22-practice",
  "b2-r11",
  "b2-u23-overview",
  "b2-u23-practice",
  "b2-u24-overview",
  "b2-u24-practice",
  "b2-r12",
  "b2-u25-overview",
  "b2-u25-practice",
  "b2-u26-overview",
  "b2-u26-practice",
  "b2-r13",
  "b2-u27-overview",
  "b2-u27-practice",
  "b2-u28-overview",
  "b2-u28-practice",
  "b2-r14",
  "b2-pt2",
  "b2-ref-irregular",
  "b2-ref-infinitive-ing",
  "b2-ref-reporting",
  "b2-ref-glossary",
  "b2-ref-phrasal",
  "b2-ref-phrases",
  "b2-ref-patterns",
  "b2-ref-formation",
  "b2-ref-us-uk",
  "b2-rt1",
  "b2-rt2",
  "b2-rt3",
  "b2-rt4",
  "b2-rt5",
  "b2-rt6",
  "b2-rt7",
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
  "b2-u20-overview": "Unit 20 · Overview",
  "b2-u20-practice": "Unit 20 · Practice",
  "b2-r10": "Review 10",
  "b2-u21-overview": "Unit 21 · Overview",
  "b2-u21-practice": "Unit 21 · Practice",
  "b2-u22-overview": "Unit 22 · Overview",
  "b2-u22-practice": "Unit 22 · Practice",
  "b2-r11": "Review 11",
  "b2-u23-overview": "Unit 23 · Overview",
  "b2-u23-practice": "Unit 23 · Practice",
  "b2-u24-overview": "Unit 24 · Overview",
  "b2-u24-practice": "Unit 24 · Practice",
  "b2-r12": "Review 12",
  "b2-u25-overview": "Unit 25 · Overview",
  "b2-u25-practice": "Unit 25 · Practice",
  "b2-u26-overview": "Unit 26 · Overview",
  "b2-u26-practice": "Unit 26 · Practice",
  "b2-r13": "Review 13",
  "b2-u27-overview": "Unit 27 · Overview",
  "b2-u27-practice": "Unit 27 · Practice",
  "b2-u28-overview": "Unit 28 · Overview",
  "b2-u28-practice": "Unit 28 · Practice",
  "b2-r14": "Review 14",
  "b2-pt2": "Progress Test 2",
  "b2-ref-irregular": "Reference · Irregular verbs",
  "b2-ref-infinitive-ing": "Reference · Verbs + infinitive / -ing",
  "b2-ref-reporting": "Reference · Reporting verb patterns",
  "b2-ref-glossary": "Reference · Glossary",
  "b2-ref-phrasal": "Reference · Phrasal verbs",
  "b2-ref-phrases": "Reference · Phrases and collocations",
  "b2-ref-patterns": "Reference · Word patterns",
  "b2-ref-formation": "Reference · Word formation",
  "b2-ref-us-uk": "Reference · US vs UK English",
  "b2-rt1": "Revision Test 1",
  "b2-rt2": "Revision Test 2",
  "b2-rt3": "Revision Test 3",
  "b2-rt4": "Revision Test 4",
  "b2-rt5": "Revision Test 5",
  "b2-rt6": "Revision Test 6",
  "b2-rt7": "Revision Test 7",
};

function sectionHref(section: CourseSection) {
  if (section.progressTest) return `#b2-pt${section.progressTest}`;
  if (section.revision) return `#b2-rt${section.revision}`;
  if (section.reference) return `#${referenceMeta[section.reference].hash}`;
  if (section.review) return `#b2-r${section.review}`;
  return `#b2-u${section.unit}-${section.view}`;
}

export function DestinationB2Course() {
  const [view, setView] = useState<View>("overview");
  const [unit, setUnit] = useState<UnitId>(1);
  const [review, setReview] = useState<ReviewId | null>(null);
  const [progressTest, setProgressTest] = useState<ProgressTestId | null>(null);
  const [reference, setReference] = useState<ReferenceId | null>(null);
  const [revision, setRevision] = useState<RevisionId | null>(null);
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
    u27: true,
    u28: true,
    r14: true,
    pt2: true,
    ref: true,
    rt1: true,
    rt2: true,
    rt3: true,
    rt4: true,
    rt5: true,
    rt6: true,
    rt7: true,
  });
  const stageRef = useRef<HTMLDivElement>(null);
  const resetRefs = useRef<Record<string, () => void>>({});
  const [answersEpoch, setAnswersEpoch] = useState(0);
  const [resetTarget, setResetTarget] = useState<null | "all" | "section">(null);
  const progress = useProgress();
  const flashcards = useFlashcards();
  const notes = useNotes();
  const activeId = progressTest
    ? (`b2-pt${progressTest}` as (typeof lessonIds)[number])
    : revision
      ? (`b2-rt${revision}` as (typeof lessonIds)[number])
      : reference
        ? (referenceMeta[reference].hash as (typeof lessonIds)[number])
        : review
          ? (`b2-r${review}` as (typeof lessonIds)[number])
          : (`b2-u${unit}-${view}` as (typeof lessonIds)[number]);
  const isRead = progress.isDone(activeId);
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

  const currentIndex = courseSections.findIndex(
    (s) =>
      s.unit === unit &&
      s.view === view &&
      (s.review ?? null) === review &&
      (s.progressTest ?? null) === progressTest &&
      (s.reference ?? null) === reference &&
      (s.revision ?? null) === revision,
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
    setReference(section.reference ?? null);
    setRevision(section.revision ?? null);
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
          setRevision(null);
          setReference(null);
          setReview(null);
          setUnit(progressTestMeta[id].unit);
          setView("overview");
          return;
        }
      }
      const revisionMatch = /^b2-rt(\d+)$/.exec(hash);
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
      const referenceMatch = /^b2-ref-([a-z0-9-]+)$/.exec(hash);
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
      const reviewMatch = /^b2-r(\d+)$/.exec(hash);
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
      const match = /^b2-u(\d+)-(overview|practice)$/.exec(hash);
      if (!match) return;
      const nextUnit = Number(match[1]) as UnitId;
      if (!unitMeta[nextUnit]) return;
      setProgressTest(null);
      setRevision(null);
      setReference(null);
      setReview(null);
      setUnit(nextUnit);
      setView(match[2] as View);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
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

  const openNote = (note: Note) => {
    const target = courseSections.find((section) =>
      section.progressTest
        ? note.chapterId === `b2-pt${section.progressTest}`
        : section.revision
          ? note.chapterId === `b2-rt${section.revision}`
          : section.reference
            ? note.chapterId === referenceMeta[section.reference].hash
            : section.review
              ? note.chapterId === `b2-r${section.review}`
              : note.chapterId === `b2-u${section.unit}-${section.view}`,
    );
    if (target) openSection(target);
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
            className={`count${progress.countOf([overviewId, practiceId]) > 0 ? "has-done" : ""}${progress.countOf([overviewId, practiceId]) === 2 ? "is-complete" : ""}`}
          >
            {progress.countOf([overviewId, practiceId])}/2
          </span>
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
                  className={`leaf ${!review && !progressTest && !reference && !revision && unit === id && view === leaf ? "is-active" : ""}`}
                  aria-current={
                    !review &&
                    !progressTest &&
                    !reference &&
                    !revision &&
                    unit === id &&
                    view === leaf
                      ? "page"
                      : undefined
                  }
                  onClick={(event) => {
                    event.preventDefault();
                    openSection({ unit: id, view: leaf, label });
                  }}
                >
                  <span className="d1-leaf-label">{label}</span>
                  {progress.isDone(lessonId) && (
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
                className={`leaf ${review === id && !progressTest && !reference && !revision ? "is-active" : ""}`}
                aria-current={
                  review === id && !progressTest && !reference && !revision ? "page" : undefined
                }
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
    const lessonId = `b2-rt${id}` as const;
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

  function renderStage() {
    if (progressTest === 1) return <ProgressTest1 onResetReady={registerReset("pt1")} />;
    if (progressTest === 2) return <ProgressTest2 onResetReady={registerReset("pt2")} />;
    if (revision === 1) return <RevisionTest1 onResetReady={registerReset("rt1")} />;
    if (revision === 2) return <RevisionTest2 onResetReady={registerReset("rt2")} />;
    if (revision === 3) return <RevisionTest3 onResetReady={registerReset("rt3")} />;
    if (revision === 4) return <RevisionTest4 onResetReady={registerReset("rt4")} />;
    if (revision === 5) return <RevisionTest5 onResetReady={registerReset("rt5")} />;
    if (revision === 6) return <RevisionTest6 onResetReady={registerReset("rt6")} />;
    if (revision === 7) return <RevisionTest7 onResetReady={registerReset("rt7")} />;
    if (reference === "irregular") return <ReferenceIrregular />;
    if (reference === "infinitive-ing") return <ReferenceInfinitiveIng />;
    if (reference === "reporting") return <ReferenceReporting />;
    if (reference === "glossary") return <ReferenceGlossary />;
    if (reference === "phrasal") return <ReferencePhrasal />;
    if (reference === "phrases") return <ReferencePhrases />;
    if (reference === "patterns") return <ReferencePatterns />;
    if (reference === "formation") return <ReferenceFormation />;
    if (reference === "us-uk") return <ReferenceUsUk />;
    if (review === 1) return <Review1 onResetReady={registerReset("r1")} />;
    if (review === 2) return <Review2 onResetReady={registerReset("r2")} />;
    if (review === 3) return <Review3 onResetReady={registerReset("r3")} />;
    if (review === 4) return <Review4 onResetReady={registerReset("r4")} />;
    if (review === 5) return <Review5 onResetReady={registerReset("r5")} />;
    if (review === 6) return <Review6 onResetReady={registerReset("r6")} />;
    if (review === 7) return <Review7 onResetReady={registerReset("r7")} />;
    if (review === 8) return <Review8 onResetReady={registerReset("r8")} />;
    if (review === 9) return <Review9 onResetReady={registerReset("r9")} />;
    if (review === 10) return <Review10 onResetReady={registerReset("r10")} />;
    if (review === 11) return <Review11 onResetReady={registerReset("r11")} />;
    if (review === 12) return <Review12 onResetReady={registerReset("r12")} />;
    if (review === 13) return <Review13 onResetReady={registerReset("r13")} />;
    if (review === 14) return <Review14 onResetReady={registerReset("r14")} />;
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
      20: <Unit20Overview />,
      21: <Unit21Overview />,
      22: <Unit22Overview />,
      23: <Unit23Overview />,
      24: <Unit24Overview />,
      25: <Unit25Overview />,
      26: <Unit26Overview />,
      27: <Unit27Overview />,
      28: <Unit28Overview />,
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
      20: <Unit20Practice onResetReady={registerReset("u20")} />,
      21: <Unit21Practice onResetReady={registerReset("u21")} />,
      22: <Unit22Practice onResetReady={registerReset("u22")} />,
      23: <Unit23Practice onResetReady={registerReset("u23")} />,
      24: <Unit24Practice onResetReady={registerReset("u24")} />,
      25: <Unit25Practice onResetReady={registerReset("u25")} />,
      26: <Unit26Practice onResetReady={registerReset("u26")} />,
      27: <Unit27Practice onResetReady={registerReset("u27")} />,
      28: <Unit28Practice onResetReady={registerReset("u28")} />,
    } as const;
    return view === "overview" ? overviews[unit] : practices[unit];
  }

  const crumbs = progressTest
    ? progressTestMeta[progressTest].crumb
    : revision
      ? revisionMeta[revision].crumb
      : reference
        ? referenceMeta[reference].crumb
        : review
          ? reviewMeta[review].crumb
          : `Unit ${unit} / ${unitMeta[unit].title}`;
  const resetKey = progressTest
    ? `pt${progressTest}`
    : revision
      ? `rt${revision}`
      : review
        ? `r${review}`
        : `u${unit}`;
  const showReset =
    Boolean(progressTest) || Boolean(revision) || Boolean(review) || view === "practice";
  const resetSectionLabel = progressTest
    ? `Progress Test ${progressTest}`
    : revision
      ? `Revision Test ${revision}`
      : review
        ? `Review ${review}`
        : `Unit ${unit}`;

  return (
    <div data-page-theme="light" className={`ielts-app d1-app c1-app ${mono.variable}`}>
      <header className="topbar">
        <div className="topbar-left">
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
          <button
            type="button"
            className="d1-contents-btn"
            aria-label={menuOpen ? "Close contents" : "Open contents"}
            aria-expanded={menuOpen}
            aria-controls="b2-course-menu"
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
        id="b2-course-menu"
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
          {renderUnitFolder(27, "u27")}
          {renderUnitFolder(28, "u28")}
          {renderReviewFolder(14, "r14")}
          {renderProgressTestFolder(2, "pt2")}
          {renderReferenceGroup()}
          {renderRevisionFolder(1, "rt1")}
          {renderRevisionFolder(2, "rt2")}
          {renderRevisionFolder(3, "rt3")}
          {renderRevisionFolder(4, "rt4")}
          {renderRevisionFolder(5, "rt5")}
          {renderRevisionFolder(6, "rt6")}
          {renderRevisionFolder(7, "rt7")}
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
            <p className="crumbs">{crumbs}</p>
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
              {showReset && (
                <button
                  type="button"
                  className="d1-btn d1-unit-reset"
                  aria-label={`Reset answers for ${resetSectionLabel}`}
                  onClick={() => setResetTarget("section")}
                >
                  Reset answers
                </button>
              )}
            </div>
          </div>
          <div ref={stageRef} className="stage" key={answersEpoch}>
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
      {resetTarget && (
        <div className="d1-reset-overlay" role="presentation">
          <div
            className="d1-reset-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="b2-reset-title"
            aria-describedby="b2-reset-desc"
          >
            <h2 id="b2-reset-title">
              {resetTarget === "all"
                ? "Reset all progress?"
                : `Reset ${resetSectionLabel} answers?`}
            </h2>
            <p id="b2-reset-desc">
              {resetTarget === "all"
                ? "This clears every saved exercise answer and marked-as-read chapter in Destination B2. Notes and flashcards are kept. This cannot be undone."
                : `This clears saved exercise answers for ${resetSectionLabel} only. Marked-as-read, notes, and flashcards are kept. This cannot be undone.`}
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
                    clearDestinationAnswerStore("destination-b2:", "destination-b2:answers");
                    progress.clear();
                    setAnswersEpoch((value) => value + 1);
                    setMenuOpen(false);
                  } else {
                    resetRefs.current[resetKey]?.();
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
