"use client";

import { ProgressTest } from "./progress-test";
import { TEST_2_MCQ } from "./test-2-content";

/** Progress Test Two — Units 6–10. */
export function Test2() {
  return (
    <ProgressTest
      sectionId="cv-t2"
      title="Test Two (Units 6–10)"
      range="Units 6–10"
      items={TEST_2_MCQ}
    />
  );
}
