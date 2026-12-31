import type { Metadata } from "next";

import { ARTICLE_SLUGS, ArticleView, articleMetadata } from "@/views/insights/article";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Only the listed pages exist; anything else is a 404. */
export const dynamicParams = false;

export const generateStaticParams = () => ARTICLE_SLUGS.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return articleMetadata((await params).slug);
}

export default async function ArticlePage({ params }: Props) {
  return <ArticleView slug={(await params).slug} />;
}
