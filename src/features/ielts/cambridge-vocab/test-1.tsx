"use client";

import { ProgressTest } from "./progress-test";
import { TEST_1_MCQ } from "./test-1-content";

/** Progress Test One — Units 1–5. */
export function Test1() {
  return (
    <ProgressTest
      sectionId="cv-t1"
      title="Test One (Units 1–5)"
      range="Units 1–5"
      items={TEST_1_MCQ}
    />
  );
}
