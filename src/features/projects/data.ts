export interface Project {
  title: string;
  summary: string;
  tags: readonly string[];
  year: string;
  href: string;
  /** Extra places to see the project (store pages, ...), listed on the creative resume. */
  links?: readonly { label: string; href: string }[];
  /**
   * Optional preview image, e.g. "/projects/alpha.png" (file in `public/projects/`, ~16:10).
   * Without it the card shows a generated gradient backdrop.
   */
  image?: string;
  /** Launch date (YYYY-MM-DD). The card shows a NEW badge for 30 days after it. */
  addedAt?: string;
}

export const PROJECTS: readonly Project[] = [
  {
    title: "Raymond’s Products",
    summary:
      "The front door to three hands-on courses: an IELTS course reader with notes and flashcards, an interactive system design course, and a step-by-step data structures and algorithms lab, in English, Vietnamese, French and German.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "Three.js", "SVG", "i18n"],
    year: "Nov 25, 2026",
    href: "/products",
    addedAt: "2026-11-25",
  },
  {
    title: "Date Airways",
    summary:
      "A date invite told as an airport check-in: a split-flap board that cancels every flight but one, a CAPTCHA full of Raymonds, and a hold-to-take-off cockpit. Try it: name guest, code DEMO2026.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "Web Audio", "SVG"],
    year: "Oct 17, 2026",
    // Demo link for portfolio visitors: the check-in hints reveal this name and code.
    href: "/dating?passenger=guest&code=DEMO2026",
    image: "/projects/date-airways.png",
    addedAt: "2026-10-17",
  },
  {
    title: "My Epic (Vail Resorts)",
    summary:
      "Commerce and passes in the My Epic mobile app: pass and lift-ticket browsing, product pages, cart and checkout, driven by CMS content and feature flags.",
    tags: ["React Native", "TypeScript", "Redux", "Contentstack", "LaunchDarkly", "iOS", "Android"],
    year: "2025 — Present",
    href: "https://www.vailresorts.com/",
    links: [
      { label: "Website", href: "https://www.vailresorts.com/" },
      {
        label: "App Store",
        href: "https://apps.apple.com/vn/app/my-epic-skiing-snowboarding/id395375487",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.vailresorts.epicmix&hl=en",
      },
    ],
  },
  {
    title: "The Ring (boxing news app)",
    summary:
      "A boxing app with news and articles, fight schedules, rankings and fighter profiles, plus push notifications, consent management and iPad support.",
    tags: [
      "React Native",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Reanimated",
      "MMKV",
      "Contentful",
      "Firebase",
      "Sentry",
      "iOS",
      "Android",
    ],
    year: "2025",
    href: "https://www.ringmagazine.com/",
    links: [
      { label: "Website", href: "https://www.ringmagazine.com/" },
      { label: "App Store", href: "https://apps.apple.com/us/app/ring-magazine/id1261206136" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.zeen101.ringtv.app.android",
      },
    ],
  },
  {
    title: "AI Chat (ChatGPT-style)",
    summary:
      "A Flutter mobile app and a Next.js website where people chat with AI agents or switch between them.",
    tags: ["Flutter", "Dart", "Next.js", "TypeScript", "AI"],
    year: "2023 — 2024",
    href: "#",
  },
  {
    title: "Blockchain Game Store",
    summary:
      "A game store plus Pikachu, Block Puzzle and Jumps, built in Flutter for Android, iOS and web.",
    tags: ["Flutter", "Dart", "Blockchain", "Android", "iOS", "Web"],
    year: "2022",
    href: "#",
  },
  {
    title: "Autonomous Connect",
    summary:
      "A React Native app (formerly SmartDesk 4) that sets up and controls smart desks, lights and thermals over Bluetooth and MQTT, and sends NFTs to a Raspberry Pi Smart Frame.",
    tags: ["React Native", "Redux Saga", "MQTT", "Bluetooth", "Python", "Raspberry Pi"],
    year: "2020 — 2022",
    href: "#",
  },
];

/**
 * Resolve tech-stack tags for an experience project name.
 * Experience labels can add a parenthetical alias (e.g. "Autonomous Connect (formerly …)").
 */
export function stackForProject(name: string): readonly string[] | undefined {
  const project = PROJECTS.find((item) => item.title === name || name.startsWith(item.title));
  return project?.tags;
}
