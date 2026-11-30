import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IssueView } from "@/components/newsletter-views";
import { neighbours } from "@/components/reader-shell";
import { ISSUES } from "@/lib/newsletter";
import { socialCard } from "@/lib/social-card";

const CARD = socialCard("https://newsletter.bookchaowalit.com");

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ISSUES.map((issue) => ({ id: issue.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const issue = ISSUES.find((entry) => entry.id === id);
  if (!issue) return {};
  const title = `${issue.title} | The Letter`;
  const url = `/issues/${issue.id}`;
  // Without its own openGraph an issue would share the archive's title, text and url.
  return {
    title,
    description: issue.dek,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description: issue.dek, siteName: "Bookchaowalit", ...CARD.openGraph },
    twitter: CARD.twitter,
  };
}

export default async function IssuePage({ params }: Props) {
  const { id } = await params;
  const index = ISSUES.findIndex((entry) => entry.id === id);
  if (index < 0) notFound();
  const { previous, next } = neighbours(ISSUES, index);
  return <IssueView issue={ISSUES[index]} previous={previous} next={next} />;
}
