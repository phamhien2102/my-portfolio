"use client";

import { ProgressTest } from "./progress-test";
import { TEST_5_MCQ } from "./test-5-content";

/** Progress Test Five — Units 21–25 (book pp. 130–131). */
export function Test5() {
  return <ProgressTest sectionId="cv-t5" title="Test Five (Units 21–25)" items={TEST_5_MCQ} />;
}
