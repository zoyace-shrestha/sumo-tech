import type { Metadata } from "next";
import Image from "next/image";

import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { SkyTop } from "@/components/site/page-top";
import { Accent, Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { insightsPage, POSTS, type Article, type Post } from "@/data/insights";
import type { RoutePath } from "@/lib/routes";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";
import { getArticleStructuredData, ORGANIZATION_ID } from "@/utils/seo/structured-data";

import { PostCard } from "./post-card";

type ArticlePath = Extract<RoutePath, `/insights/${string}`>;
type WrittenPost = Post & { article: Article };

const COLUMN = "mx-auto max-w-190";
const pathOf = (slug: string) => `/insights/${slug}` as ArticlePath;
const isWritten = (post: Post): post is WrittenPost => Boolean(post.article);

export const ARTICLE_SLUGS = POSTS.filter(isWritten).map(({ slug }) => slug);

const find = (slug: string): WrittenPost => {
  const post = POSTS.find((entry) => entry.slug === slug);
  if (!post || !isWritten(post)) throw new Error(`No article "${slug}"`);
  return post;
};

export const articleMetadata = (slug: string): Metadata => {
  const { shortTitle, title, summary } = find(slug);
  return generateMetadata({ title: shortTitle ?? title, description: summary, url: pathOf(slug) });
};

const Body = ({ article }: { article: Article }) => (
  <div className={COLUMN}>
    <p className="text-pretty font-heading text-quote leading-snug text-foreground">{article.lead}</p>
    {article.sections.map(({ heading, text }) => (
      <section key={heading} className="mt-10 md:mt-12">
        <h2 className="font-heading text-subtitle leading-tight tracking-tight text-foreground">{heading}</h2>
        <p className="mt-3 text-pretty text-lg leading-relaxed">{text}</p>
      </section>
    ))}
    {article.checklist && (
      <section className="mt-12 rounded-box-lg bg-surface-haze px-6 py-7 md:p-10">
        <h2 className="text-item font-medium leading-snug text-foreground">{article.checklist.title}</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-foreground">
          {article.checklist.items.map((item) => <li key={item} className="pl-1.5">{item}</li>)}
        </ol>
      </section>
    )}
    {article.end && <p className="mt-10 text-pretty text-lg leading-relaxed">{article.end}</p>}
  </div>
);

export const ArticleView = ({ slug, robot }: ViewProps & { slug: string }) => {
  const { title, summary, article } = find(slug);
  const path = pathOf(slug);
  const others = POSTS.filter((post) => post.slug !== slug).slice(0, 3);
  const node = {
    ...getArticleStructuredData({ path, headline: title, description: summary, image: "/open-graph.png", datePublished: article.published, author: { name: article.author } }),
    // Written by the studio, not by one named person.
    author: { "@id": ORGANIZATION_ID },
  };
  return (
    <PageShell path={path} robot={robot} nodes={[node]}>
      <article>
        <SkyTop current={path}>
          <header className="px-gutter pt-6 md:pt-14">
            <div className={COLUMN}>
              <TextLink href="/insights" kind="back">{insightsPage.back}</TextLink>
              <h1 className="mt-3 text-pretty font-heading text-display leading-[1.18] tracking-tight text-foreground">{article.headline.start} <Accent>{article.headline.accent}</Accent></h1>
              <p className="mt-5 flex flex-wrap gap-x-5 text-small text-soft">
                <span>{article.author}</span>
                <time dateTime={article.published}>{article.publishedLabel}</time>
              </p>
            </div>
            <div className="mt-10 grid h-62 place-items-center rounded-box-lg bg-(image:--ground-post-1) md:mt-14 md:h-120 lg:rounded-box-xl">
              <Image src="/assets/brand/mark.svg" alt="" width={170} height={170} loading="eager" className="size-24 md:size-42" />
            </div>
          </header>
        </SkyTop>
        <div className="px-gutter pb-20 pt-12 md:pb-28 md:pt-18">
          <Body article={article} />
        </div>
      </article>
      <Section labelledBy="next-title" className="bg-surface-haze py-20 md:py-24 lg:py-30">
        <Headline id="next-title" text={insightsPage.next} />
        <ul className="mt-9 grid gap-6 md:mt-12 lg:grid-cols-3">
          {others.map((post, i) => (
            <Reveal key={post.slug} tag="li" order={i} className="rounded-box-lg bg-background px-4 pb-5 pt-4">
              <PostCard post={post} order={i} />
            </Reveal>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
};
