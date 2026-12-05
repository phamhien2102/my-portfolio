import type { Metadata } from "next";

import { CambridgeVocabCourse } from "@/features/ielts";

export const metadata: Metadata = {
  title: "Cambridge Vocabulary for IELTS · ielts-hub",
  description:
    "Interactive Cambridge Vocabulary for IELTS course — topic vocabulary, practice exercises, and listening where audio is available.",
  robots: { index: false, follow: false },
};

export default function CambridgeVocabPage() {
  return <CambridgeVocabCourse />;
}
