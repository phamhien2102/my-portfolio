import { JetBrains_Mono } from "next/font/google";

import { DESTINATION_PARTS, DESTINATION_TITLE } from "./data";
import { DestinationApp } from "./destination-app";
import { REST_SPECS, UnitFromSpec } from "./content/index";
import { Unit1Chapters } from "./unit-1";
import { Unit2Chapters } from "./unit-2";
import { Unit4Chapters } from "./unit-4";
import { Unit5Chapters } from "./unit-5";
import { VocabularyUnitChapters } from "./workbook-vocabulary";
import "../ielts.css";

const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbm",
  display: "swap",
});

/**
 * /ielts-hub/destination-b1: Destination B1 lessons and workbook practice.
 */
export function DestinationBook() {
  return (
    <DestinationApp
      title={DESTINATION_TITLE}
      outline={DESTINATION_PARTS}
      fontClassName={mono.variable}
      sections={[
        { key: 1, content: <Unit1Chapters /> },
        { key: 2, content: <Unit2Chapters /> },
        { key: 3, content: <VocabularyUnitChapters unit={3} /> },
        { key: 4, content: <Unit4Chapters /> },
        { key: 5, content: <Unit5Chapters /> },
        { key: 6, content: <VocabularyUnitChapters unit={6} /> },
        ...REST_SPECS.map((spec) => ({
          key: spec.key,
          content:
            spec.key === 9 ? <VocabularyUnitChapters unit={9} /> : <UnitFromSpec spec={spec} />,
        })),
      ]}
    />
  );
}
