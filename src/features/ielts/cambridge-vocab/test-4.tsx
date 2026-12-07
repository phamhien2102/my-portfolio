"use client";

import { ProgressTest } from "./progress-test";
import { TEST_4_MCQ } from "./test-4-content";

/** Progress Test Four — Units 16–20 (book pp. 110–111). */
export function Test4() {
  return <ProgressTest sectionId="cv-t4" title="Test Four (Units 16–20)" items={TEST_4_MCQ} />;
}
