/**
 * The products that are going live, in the order they are shown. Plain copy, not JSX; a card is
 * one entry. The counts are written by hand (a feature may not import another feature's data),
 * so update them when a course grows.
 */

export interface Product {
  path: string;
  name: string;
  tagline: string;
  blurb: string;
  /** Short facts shown as chips, such as how many lessons there are. */
  facts: readonly string[];
  /** What the reader does there, as a few short bullets. */
  highlights: readonly string[];
  /** Which colour family of the page's palette the card wears. */
  tone: "blue" | "teal" | "indigo";
  cta: string;
}

export const PRODUCTS: readonly Product[] = [
  {
    path: "/ielts-hub",
    name: "IELTS",
    tagline: "Practice, Official papers, and Study.",
    blurb:
      "Three rooms in one place: shadowing & dictation drills, full Academic practice papers, and a four-week Band 6–8 course with notes and flashcards.",
    facts: ["Practice Lab", "Official papers", "Study course"],
    highlights: [
      "Drill Listening with cloze, sentence dictation, and mic recording",
      "Sit full Academic papers on a laptop, with history saved here",
      "Work the four-week course chapter by chapter",
    ],
    tone: "teal",
    cta: "Open IELTS",
  },
  {
    path: "/design-system",
    name: "Design System",
    tagline: "System design, one request at a time.",
    blurb:
      "An interactive course that follows a single web request from the address bar to the database and back, one animated step at a time.",
    facts: ["9 modules", "40 lessons", "EN · VI · FR · DE"],
    highlights: [
      "Replay every step on an isometric diagram",
      "See what changed, in numbers, after each step",
      "Search the whole course with ⌘K",
    ],
    tone: "blue",
    cta: "Open Design System",
  },
  {
    path: "/algo-lab",
    name: "Algo Lab",
    tagline: "Data structures and algorithms, step by step.",
    blurb:
      "Eighty-six lessons from Big-O to hard problems. Watch each algorithm run on blocks you can step through, with the pseudocode beside it.",
    facts: ["14 modules", "86 lessons", "EN · VI · FR · DE"],
    highlights: [
      "Step through every algorithm, forwards and back",
      "Pseudocode and complexity next to the animation",
      "Tick lessons off as you learn them",
    ],
    tone: "indigo",
    cta: "Open Algo Lab",
  },
  {
    path: "/custom-resume",
    name: "Custom Resume",
    tagline: "A CV you can edit, preview and re-import.",
    blurb:
      "Pick one of six templates, fill in your details with a live A4 preview beside you, then export a PDF or a Word file. A PDF exported here can be imported back to keep editing.",
    facts: ["6 templates", "PDF + Word", "Desktop only"],
    highlights: [
      "Drag sections and entries into the order you want",
      "Add a photo, icons, custom sections and a watermark",
      "Your draft is saved in this browser",
    ],
    tone: "blue",
    cta: "Open Custom Resume",
  },
];
