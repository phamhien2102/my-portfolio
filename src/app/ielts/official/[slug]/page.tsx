import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { findOfficialPaper, OFFICIAL_PAPERS, OfficialExam } from "@/features/ielts";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return OFFICIAL_PAPERS.map((paper) => ({ slug: paper.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const paper = findOfficialPaper(slug);
  return {
    title: paper ? `${paper.title} · IELTS Practice` : "IELTS Academic Practice",
    description: paper?.subtitle,
    robots: { index: false, follow: false },
  };
}

export default async function OfficialIeltsExamPage({ params }: Props) {
  const { slug } = await params;
  const legacyMatch = /^cam\d+-test(\d+)$/.exec(slug);
  if (legacyMatch) redirect(`/ielts/official/test-${legacyMatch[1]}`);
  const paper = findOfficialPaper(slug);
  if (!paper) notFound();
  return <OfficialExam paper={paper} />;
}
