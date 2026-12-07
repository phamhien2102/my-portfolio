"use client";

import { ProgressTest } from "./progress-test";
import { TEST_3_MCQ } from "./test-3-content";

/** Progress Test Three — Units 11–15 (book pp. 82–83). */
export function Test3() {
  return <ProgressTest sectionId="cv-t3" title="Test Three (Units 11–15)" items={TEST_3_MCQ} />;
}
