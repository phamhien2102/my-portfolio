/**
 * Every page that is not in `SITE.nav`, and how a visitor gets in. This is a hand-kept list, so
 * adding an unlisted page means adding it here too (CLAUDE.md says so next to the route table).
 *
 * Deliberately left out: the `/dating?jump=` and `?skip=` shortcuts. They bypass the passenger
 * name and booking code, and this page is a public URL.
 */

export type Group = "Personal" | "Learning" | "Play";

export interface HiddenPage {
  path: string;
  title: string;
  blurb: string;
  group: Group;
  /** How someone reaches it without being told the URL. */
  access: string;
  /** `robots: noindex` in the page metadata, so search engines are asked to skip it. */
  noindex: boolean;
  /** Extra ways in, such as a demo link that is already public elsewhere on the site. */
  alsoOpen?: readonly { label: string; href: string }[];
}

export const HIDDEN_PAGES: readonly HiddenPage[] = [
  {
    path: "/resume",
    title: "Resume",
    blurb: "The full CV as a printable sheet, in a classic and a creative layout.",
    group: "Personal",
    access: "Resume button in the navigation",
    noindex: true,
  },
  {
    path: "/dating",
    title: "Date Airways",
    blurb:
      "A date invite staged as an airport check-in: passenger, booking code, seat, boarding pass.",
    group: "Play",
    access: "Needs the passenger name and booking code, or the guest demo link",
    noindex: true,
    // The same demo link is already on the Projects section of the home page.
    alsoOpen: [{ label: "Guest demo", href: "/dating?passenger=guest&code=DEMO2026" }],
  },
  {
    path: "/bloom-pool",
    title: "Bloom Pool",
    blurb: "A light, calm page built around the Bloom Pool scene.",
    group: "Play",
    access: "Direct URL only",
    noindex: false,
  },
  {
    path: "/products",
    title: "Products",
    blurb: "The entry point of the pages that are live: Design System, Algo Lab, Custom Resume.",
    group: "Learning",
    access: "Direct URL only",
    noindex: false,
  },
  {
    path: "/design-system",
    title: "Design System course",
    blurb:
      "An interactive system design course: animated diagrams you step through, from one server to a URL shortener.",
    group: "Learning",
    access: "Direct URL only",
    noindex: false,
  },
  {
    path: "/algo-lab",
    title: "Algo Lab",
    blurb:
      "An interactive data structures and algorithms course: animated, step-by-step diagrams from arrays to graphs.",
    group: "Learning",
    access: "Direct URL only",
    noindex: false,
  },
  {
    path: "/custom-resume",
    title: "Custom Resume",
    blurb:
      "A CV builder: six templates, live A4 preview, drag-to-reorder sections, PDF export that can be imported back.",
    group: "Personal",
    access: "Card on /products (desktop only)",
    noindex: false,
  },
  {
    path: "/bookmarks",
    title: "Link Manager",
    blurb:
      "Personal bookmark dashboard: quick-save with metadata, collections, tags, favorites, read later, notes, and JSON/HTML import-export. Lives in localStorage.",
    group: "Personal",
    access: "Direct URL only",
    noindex: true,
  },
  {
    path: "/algorithms",
    title: "Algorithm patterns",
    blurb:
      "LeetCode patterns, each walked through step by step. Every card opens /algorithms/<pattern>.",
    group: "Learning",
    access: "Direct URL only",
    noindex: false,
  },
  {
    path: "/native",
    title: "Going native",
    blurb: "A SwiftUI and Kotlin roadmap that grows one Weather app, with progress ticks.",
    group: "Learning",
    access: "Direct URL only",
    noindex: true,
    alsoOpen: [{ label: "Weather design", href: "/native/weather-design" }],
  },
  {
    path: "/ielts-hub",
    title: "IELTS Hub",
    blurb:
      "Entry hall into Practice Lab, Official Academic papers, the four-week Study course, and Destination B1 or C1 & C2.",
    group: "Learning",
    access: "Direct URL + password (IELTS_HUB_PASSWORD); cookie remembers until cleared",
    noindex: true,
    alsoOpen: [
      { label: "Practice Lab", href: "/ielts-hub/practice" },
      { label: "Official Tests", href: "/ielts-hub/official" },
      { label: "Study Course", href: "/ielts-hub/study" },
      { label: "Destination B1", href: "/ielts-hub/destination-b1" },
      { label: "Destination B2", href: "/ielts-hub/destination-b2" },
      { label: "Destination C1 & C2", href: "/ielts-hub/destination-c1-c2" },
      { label: "Cambridge Vocabulary", href: "/ielts-hub/cambridge-vocab" },
    ],
  },
  {
    path: "/ielts-hub/destination-b1",
    title: "Destination B1",
    blurb: "Destination B1 grammar and vocabulary practice for Units 1–42 and Reviews 1–14.",
    group: "Learning",
    access: "Hub card on /ielts-hub or direct URL (password gate)",
    noindex: true,
  },
  {
    path: "/ielts-hub/cambridge-vocab",
    title: "Cambridge Vocabulary for IELTS",
    blurb:
      "Topic vocabulary course (Pauline Cullen); Units 1–2 interactive, Units 3–25 coming soon.",
    group: "Learning",
    access: "Hub card on /ielts-hub or direct URL (password gate)",
    noindex: true,
  },
  {
    path: "/ielts-hub/destination-b2",
    title: "Destination B2",
    blurb:
      "Destination B2 grammar and vocabulary; full course with Units 1–28, Reviews 1–14, Progress Tests 1–2, Reference, and Revision Tests 1–7.",
    group: "Learning",
    access: "Hub card on /ielts-hub or direct URL (password gate)",
    noindex: true,
  },
  {
    path: "/ielts-hub/destination-c1-c2",
    title: "Destination C1 & C2",
    blurb: "Advanced English grammar and vocabulary course.",
    group: "Learning",
    access: "Hub card on /ielts-hub or direct URL (password gate)",
    noindex: true,
  },
  {
    path: "/ielts-hub/study",
    title: "IELTS Study Course",
    blurb:
      "A four-week IELTS course as a reader: a course tree, one chapter at a time, audio, and a mock exam.",
    group: "Learning",
    access: "Hub card on /ielts-hub or direct URL",
    noindex: true,
    alsoOpen: [
      { label: "Mock · Band 5–6", href: "/ielts-hub/mock/56" },
      { label: "Mock · Band 6–7", href: "/ielts-hub/mock/67" },
      { label: "Mock · Band 7–8", href: "/ielts-hub/mock/78" },
    ],
  },
  {
    path: "/ielts-hub/official",
    title: "Academic Practice · Full IELTS Tests",
    blurb:
      "Private practice room for full IELTS Academic tests: Listening audio and transcripts, split-screen Reading, Writing examiner samples and Speaking recording.",
    group: "Learning",
    access: "Direct URL only (desktop only)",
    noindex: true,
    alsoOpen: [
      { label: "Academic Practice 1 · Test 1", href: "/ielts-hub/official/test-1" },
      { label: "Academic Practice 1 · Test 2", href: "/ielts-hub/official/test-2" },
      { label: "Academic Practice 1 · Test 3", href: "/ielts-hub/official/test-3" },
      { label: "Academic Practice 1 · Test 4", href: "/ielts-hub/official/test-4" },
      { label: "Academic Practice 2 · Test 1", href: "/ielts-hub/official/ap2-test-1" },
      { label: "Academic Practice 2 · Test 2", href: "/ielts-hub/official/ap2-test-2" },
      { label: "Academic Practice 2 · Test 3", href: "/ielts-hub/official/ap2-test-3" },
      { label: "Academic Practice 2 · Test 4", href: "/ielts-hub/official/ap2-test-4" },
      { label: "Academic Practice 3 · Test 1", href: "/ielts-hub/official/ap3-test-1" },
      { label: "Academic Practice 3 · Test 2", href: "/ielts-hub/official/ap3-test-2" },
      { label: "Academic Practice 3 · Test 3", href: "/ielts-hub/official/ap3-test-3" },
      { label: "Academic Practice 3 · Test 4", href: "/ielts-hub/official/ap3-test-4" },
      { label: "Academic Practice 4 · Test 1", href: "/ielts-hub/official/ap4-test-1" },
      { label: "Academic Practice 4 · Test 2", href: "/ielts-hub/official/ap4-test-2" },
      { label: "Academic Practice 4 · Test 3", href: "/ielts-hub/official/ap4-test-3" },
      { label: "Academic Practice 4 · Test 4", href: "/ielts-hub/official/ap4-test-4" },
    ],
  },
  {
    path: "/ielts-hub/practice",
    title: "Shadowing & Dictation Lab · IELTS",
    blurb:
      "Active ear-and-voice drill studio built on all 64 Official IELTS Listening transcripts: 4-stage Shadowing with mic recording, Smart Cloze blanks, and Word-Diff Sentence Dictation.",
    group: "Learning",
    access: "Button in /ielts-hub/official topbar or direct URL",
    noindex: true,
  },
  {
    path: "/ai-workflow",
    title: "One workflow, built in layers",
    blurb: "A Claude Code roadmap: context, skills, hooks, subagents, MCP and CI.",
    group: "Learning",
    access: "Direct URL only",
    noindex: true,
    alsoOpen: [
      { label: "No-code with n8n", href: "/ai-workflow/no-code" },
      { label: "From a mobile feature", href: "/ai-workflow/mobile-feature" },
    ],
  },
];

export const GROUPS: readonly Group[] = ["Personal", "Learning", "Play"];
