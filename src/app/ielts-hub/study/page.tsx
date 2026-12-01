import type { Metadata } from "next";

import { IeltsBook } from "@/features/ielts";

export const metadata: Metadata = {
  title: "Study Course · ielts-hub",
  description:
    "A four-week IELTS course: practice websites, weekly units with answers and transcripts, and a mock exam.",
  robots: { index: false, follow: false },
};

export default function IeltsStudyPage() {
  return <IeltsBook />;
}
