/**
 * The learning rooms on /ielts-hub. Plain copy, not JSX — the hub renders one card per entry.
 */

export interface HubEntry {
  path: string;
  eyebrow: string;
  title: string;
  blurb: string;
  cta: string;
  tone: "mint" | "yellow" | "sky" | "lavender";
}

export const HUB_ENTRIES: readonly HubEntry[] = [
  {
    path: "/ielts-hub/practice",
    eyebrow: "Ear & voice",
    title: "Practice Lab",
    blurb:
      "Shadowing and dictation drills built on official Listening transcripts — cloze blanks, sentence typing, and mic recording.",
    cta: "Open Practice",
    tone: "mint",
  },
  {
    path: "/ielts-hub/official",
    eyebrow: "Full papers",
    title: "Official Tests",
    blurb:
      "Sit full Academic papers at a laptop: Listening audio, split-screen Reading, Writing models, and Speaking recording.",
    cta: "Open Official",
    tone: "yellow",
  },
  {
    path: "/ielts-hub/study",
    eyebrow: "Course reader",
    title: "Study Course",
    blurb:
      "A four-week Band 6–8 course: weekly units with answers, transcripts, notes, flashcards, and mock exams.",
    cta: "Open Study",
    tone: "sky",
  },
  {
    path: "/ielts-hub/destination-c1-c2",
    eyebrow: "Advanced grammar",
    title: "Destination C1 & C2",
    blurb: "Advanced grammar and vocabulary, beginning with Unit 1: Present time.",
    cta: "Open Destination",
    tone: "sky",
  },
  {
    path: "/ielts-hub/destination-b2",
    eyebrow: "Upper-intermediate",
    title: "Destination B2",
    blurb:
      "Full B2 grammar and vocabulary course: Units 1–28, Reviews 1–14, Progress Tests 1–2, Reference, and Revision Tests 1–7.",
    cta: "Open Destination",
    tone: "mint",
  },
  {
    path: "/ielts-hub/destination-b1",
    eyebrow: "Grammar book",
    title: "Destination B1",
    blurb: "Interactive grammar and vocabulary practice for Units 1–42 and Reviews 1–14.",
    cta: "Open Destination",
    tone: "lavender",
  },
  {
    path: "/ielts-hub/cambridge-vocab",
    eyebrow: "Topic vocabulary",
    title: "Cambridge Vocabulary for IELTS",
    blurb:
      "Topic vocabulary and exam practice from Pauline Cullen — Unit 1 Growing up is live; more units unlock next.",
    cta: "Open Vocabulary",
    tone: "yellow",
  },
];
