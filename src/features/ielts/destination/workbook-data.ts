import practiceData from "./content/workbook-units-2-10.json";
import newUnitData from "./content/workbook-units-11-12.json";
import laterUnitData from "./content/workbook-units-13-15.json";
import latestUnitData from "./content/workbook-units-16-19.json";
import nextUnitData from "./content/workbook-units-20-24.json";
import newNextUnitData from "./content/workbook-units-25-26.json";
import nextBookUnitsData from "./content/workbook-units-27-30.json";
import destinationUnits31to33Data from "./content/workbook-units-31-33.json";
import finalUnitsData from "./content/workbook-units-34-42.json";
import reviewData from "./content/workbook-reviews-1-3.json";
import laterReviewData from "./content/workbook-reviews-4-5.json";
import latestReviewData from "./content/workbook-reviews-6.json";
import nextReviewData from "./content/workbook-reviews-7-8.json";
import newReviewData from "./content/workbook-reviews-9.json";
import nextReviewDataSet from "./content/workbook-reviews-10-11.json";
import finalReviewData from "./content/workbook-reviews-12-14.json";

export type Illustration = {
  image?: string;
  imageDescription?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export type Item = Illustration & {
  number?: string;
  prompt: string;
} & ({ answers: string[][]; grid?: number[] } | { options: string[]; correct: number });

export type ExerciseSpec = Illustration & {
  letter: string;
  storageLetter?: string;
  instruction: string;
  items: Item[];
  bank?: string;
  wordBanks?: { start: number; words: string }[];
  endingBank?: boolean;
  pictureChoices?: boolean;
  start?: number;
  example?: string;
  passageTitle?: string;
  hints?: string[];
  lettered?: boolean;
  marks?: number;
  passage?: boolean;
  select?: boolean;
  selfCheck?: boolean;
  long?: boolean;
};

export const exercises: Record<number, ExerciseSpec[]> = {
  ...practiceData,
  ...newUnitData,
  ...laterUnitData,
  ...latestUnitData,
  ...nextUnitData,
  ...newNextUnitData,
  ...nextBookUnitsData,
  ...destinationUnits31to33Data,
  ...finalUnitsData,
};

export const reviews: Record<string, ExerciseSpec[]> = {
  ...reviewData,
  ...laterReviewData,
  ...latestReviewData,
  ...nextReviewData,
  ...newReviewData,
  ...nextReviewDataSet,
  ...finalReviewData,
};

export function hasWorkbookPractice(section: number | string) {
  return typeof section === "number"
    ? Object.hasOwn(exercises, section)
    : Object.hasOwn(reviews, section);
}
