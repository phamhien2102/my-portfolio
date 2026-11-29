import type { OfficialPaper } from "../types";
import { cam21Test1Listening } from "./cam21-test1-listening";
import { cam21Test1Reading } from "./cam21-test1-reading";
import { cam21Test1Speaking, cam21Test1Writing } from "./cam21-test1-writing-speaking";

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

export const OFFICIAL_PAPERS: readonly OfficialPaper[] = [cam21Test1];

export const UPCOMING_PAPERS: readonly {
  testNumber: number;
  title: string;
  subtitle: string;
}[] = [
  {
    testNumber: 2,
    title: "Cambridge 21 · Test 2",
    subtitle: "Steynford College & Melby Coal Mine · Animal dreams, Mapungubwe & AI solutionism",
  },
  {
    testNumber: 3,
    title: "Cambridge 21 · Test 3",
    subtitle:
      "Northern Ferries & invasive species · Saiga antelope, Dar es Salaam BRT & human evolution",
  },
  {
    testNumber: 4,
    title: "Cambridge 21 · Test 4",
    subtitle:
      "Broadbeach survey & music therapy · Water hyacinth biofuel, multilingualism & globemakers",
  },
];

export function findOfficialPaper(slug: string): OfficialPaper | undefined {
  return OFFICIAL_PAPERS.find((p) => p.slug === slug);
}
