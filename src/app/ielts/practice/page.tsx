import type { Metadata } from "next";

import { PracticeStudio } from "@/features/ielts";

export const metadata: Metadata = {
  title: "Shadowing & Dictation Lab · IELTS",
  description:
    "Active IELTS Listening & Speaking drill studio: 4-step Shadowing with mic recording and Cloze / Full-Sentence Dictation across 64 Official IELTS transcripts.",
  // Unlisted practice lab: shares Official IELTS recordings & scripts, kept out of search indexes.
  robots: { index: false, follow: false },
};

export default function IeltsPracticePage() {
  return <PracticeStudio />;
}
