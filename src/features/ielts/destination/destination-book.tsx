import { JetBrains_Mono } from "next/font/google";

import { DESTINATION_PARTS, DESTINATION_TITLE } from "./data";
import { DestinationApp } from "./destination-app";
import { REST_SPECS, UnitFromSpec } from "./content/index";
import { BookMapChapter, Unit1Chapters } from "./unit-1";
import { Unit2Chapters } from "./unit-2";
import { Unit3Chapters } from "./unit-3";
import { Unit4Chapters } from "./unit-4";
import { Unit5Chapters } from "./unit-5";
import { Unit6Chapters } from "./unit-6";
import "../ielts.css";

const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbm",
  display: "swap",
});

/**
 * /ielts-hub/destination-1: Destination B1 course reader — full book + book map.
 */
export function DestinationBook() {
  return (
    <DestinationApp
      title={DESTINATION_TITLE}
      outline={DESTINATION_PARTS}
      fontClassName={mono.variable}
    >
      <Unit1Chapters />
      <Unit2Chapters />
      <Unit3Chapters />
      <Unit4Chapters />
      <Unit5Chapters />
      <Unit6Chapters />
      {REST_SPECS.map((spec) => (
        <UnitFromSpec key={String(spec.key)} spec={spec} />
      ))}
      <BookMapChapter />
    </DestinationApp>
  );
}
