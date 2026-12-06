/**
 * The learning rooms on /ielts-hub. Plain copy, not JSX — the hub renders one tile per entry.
 */

export type HubLogoId =
  | "practice"
  | "official"
  | "study"
  | "destination-c1"
  | "destination-b2"
  | "destination-b1"
  | "cambridge-vocab";

export interface HubEntry {
  path: string;
  title: string;
  blurb: string;
  cta: string;
  tone: "mint" | "yellow" | "sky" | "lavender";
  logo: HubLogoId;
}

export const HUB_ENTRIES: readonly HubEntry[] = [
  {
    path: "/ielts-hub/practice",
    title: "Practice Lab",
    blurb:
      "Shadowing and dictation drills built on official Listening transcripts — cloze blanks, sentence typing, and mic recording.",
    cta: "Open Practice",
    tone: "mint",
    logo: "practice",
  },
  {
    path: "/ielts-hub/official",
    title: "Official Tests",
    blurb:
      "Sit full Academic papers at a laptop: Listening audio, split-screen Reading, Writing models, and Speaking recording.",
    cta: "Open Official",
    tone: "yellow",
    logo: "official",
  },
  {
    path: "/ielts-hub/study",
    title: "Study Course",
    blurb:
      "A four-week Band 6–8 course: weekly units with answers, transcripts, notes, flashcards, and mock exams.",
    cta: "Open Study",
    tone: "sky",
    logo: "study",
  },
  {
    path: "/ielts-hub/destination-c1-c2",
    title: "Destination C1 & C2",
    blurb: "Advanced grammar and vocabulary, beginning with Unit 1: Present time.",
    cta: "Open Destination",
    tone: "sky",
    logo: "destination-c1",
  },
  {
    path: "/ielts-hub/destination-b2",
    title: "Destination B2",
    blurb:
      "Full B2 grammar and vocabulary course: Units 1–28, Reviews 1–14, Progress Tests 1–2, Reference, and Revision Tests 1–7.",
    cta: "Open Destination",
    tone: "mint",
    logo: "destination-b2",
  },
  {
    path: "/ielts-hub/destination-b1",
    title: "Destination B1",
    blurb: "Interactive grammar and vocabulary practice for Units 1–42 and Reviews 1–14.",
    cta: "Open Destination",
    tone: "lavender",
    logo: "destination-b1",
  },
  {
    path: "/ielts-hub/cambridge-vocab",
    title: "Cambridge Vocab",
    blurb:
      "Topic vocabulary and exam practice from Pauline Cullen — Units 1–10 and Tests 1–2 are interactive in this build.",
    cta: "Open Vocabulary",
    tone: "yellow",
    logo: "cambridge-vocab",
  },
];
