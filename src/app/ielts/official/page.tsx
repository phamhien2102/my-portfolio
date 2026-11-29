import type { Metadata } from "next";

import { OfficialHub } from "@/features/ielts";

export const metadata: Metadata = {
  title: "Academic Practice Tests · IELTS",
  description:
    "Private practice room for full IELTS Academic practice papers with audio, split-screen Reading, Writing samples and Speaking recording.",
  // Unlisted practice room: not in SITE.nav, and out of search engine indexes.
  robots: { index: false, follow: false },
};

export default function OfficialIeltsPage() {
  return <OfficialHub />;
}
