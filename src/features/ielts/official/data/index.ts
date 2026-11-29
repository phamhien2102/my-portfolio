import type { OfficialPaper } from "../types";
import { cam21Test1Listening } from "./cam21-test1-listening";
import { cam21Test1Reading } from "./cam21-test1-reading";
import { cam21Test1Speaking, cam21Test1Writing } from "./cam21-test1-writing-speaking";
import { cam21Test2Listening } from "./cam21-test2-listening";
import { cam21Test2Reading } from "./cam21-test2-reading";
import { cam21Test2Speaking, cam21Test2Writing } from "./cam21-test2-writing-speaking";
import { cam21Test3Listening } from "./cam21-test3-listening";
import { cam21Test3Reading } from "./cam21-test3-reading";
import { cam21Test3Speaking, cam21Test3Writing } from "./cam21-test3-writing-speaking";
import { cam21Test4Listening } from "./cam21-test4-listening";
import { cam21Test4Reading } from "./cam21-test4-reading";
import { cam21Test4Speaking, cam21Test4Writing } from "./cam21-test4-writing-speaking";

export const cam21Test1: OfficialPaper = {
  slug: "cam21-test1",
  book: "Cambridge IELTS 21 · Academic",
  testNumber: 1,
  title: "Cambridge 21 · Test 1",
  subtitle:
    "Oyster Bay Sailing Club & rubber · The Davies Sisters, Silence & Sugar · US sector jobs & high-rise housing · Hairstyles & tourist info",
  listening: cam21Test1Listening,
  reading: cam21Test1Reading,
  writing: cam21Test1Writing,
  speaking: cam21Test1Speaking,
};

export const cam21Test2: OfficialPaper = {
  slug: "cam21-test2",
  book: "Cambridge IELTS 21 · Academic",
  testNumber: 2,
  title: "Cambridge 21 · Test 2",
  subtitle:
    "Steynford College, Melby Coal Mine & cruise ships · Animal dreams, Mapungubwe & AI solutionism · College café plans & cinemas · Cities & honesty",
  listening: cam21Test2Listening,
  reading: cam21Test2Reading,
  writing: cam21Test2Writing,
  speaking: cam21Test2Speaking,
};

export const cam21Test3: OfficialPaper = {
  slug: "cam21-test3",
  book: "Cambridge IELTS 21 · Academic",
  testNumber: 3,
  title: "Cambridge 21 · Test 3",
  subtitle:
    "Northern Ferries, street food & invasive species · Saiga antelope, Dar es Salaam BRT & human evolution · Rain-shadow deserts & placements · Money & gardens",
  listening: cam21Test3Listening,
  reading: cam21Test3Reading,
  writing: cam21Test3Writing,
  speaking: cam21Test3Speaking,
};

export const cam21Test4: OfficialPaper = {
  slug: "cam21-test4",
  book: "Cambridge IELTS 21 · Academic",
  testNumber: 4,
  title: "Cambridge 21 · Test 4",
  subtitle:
    "Broadbeach survey, business exhibition & music therapy · Water hyacinth biofuel, multilingualism & globemakers · Library survey & primary play · Bread & competition",
  listening: cam21Test4Listening,
  reading: cam21Test4Reading,
  writing: cam21Test4Writing,
  speaking: cam21Test4Speaking,
};

export const OFFICIAL_PAPERS: readonly OfficialPaper[] = [
  cam21Test1,
  cam21Test2,
  cam21Test3,
  cam21Test4,
];

export const UPCOMING_PAPERS: readonly {
  testNumber: number;
  title: string;
  subtitle: string;
}[] = [];

export function findOfficialPaper(slug: string): OfficialPaper | undefined {
  return OFFICIAL_PAPERS.find((p) => p.slug === slug);
}
