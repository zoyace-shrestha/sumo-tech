"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { TextLink } from "@/components/ui/text-link";
import type { Post } from "@/data/insights";

export interface PostExplorerProps {
  /** The menu, server-rendered. */
  header: ReactNode;
  intro: ReactNode;
  posts: readonly Post[];
  labels: { latest: string; listTitle: string; read: string; soon: string };
}

const ALL = "All";
const CHIP =
  "min-h-11 rounded-full border px-4.5 text-small transition-colors duration-[var(--duration-fast)] ease-entrance";

const Written = ({ post, read }: { post: Post; read: string }) => (
  <article className="flex flex-col gap-7 md:flex-row md:items-center md:gap-16">
    <div className="grid h-62 shrink-0 place-items-center rounded-box-lg bg-(image:--ground-post-1) md:h-90 md:w-[48%] lg:h-110 lg:w-160">
      <Image src="/assets/brand/mark.svg" alt="" width={150} height={150} className="size-24 md:size-37" />
    </div>
    <div>
      <Tag>{post.topic}</Tag>
      <h3 className="mt-4 text-pretty font-heading text-title leading-tight tracking-tight text-foreground">{post.title}</h3>
      <p className="mt-3 text-pretty text-lead">{post.summary}</p>
      <TextLink href={`/insights/${post.slug}`} className="mt-3">{read}</TextLink>
    </div>
  </article>
);

/** The insights page: topic buttons on the sky, the articles below. */
export const PostExplorer = ({ header, intro, posts, labels }: PostExplorerProps) => {
  const [topic, setTopic] = useState(ALL);
  const topics = [ALL, ...new Set(posts.map((post) => post.topic))];
  const shown = posts.filter((post) => topic === ALL || post.topic === topic);
  const written = shown.filter(({ article }) => article);
  const planned = shown.filter(({ article }) => !article);
  return (
    <>
      <div id="top" className="bg-(image:--ground-sky)">
        {header}
        <section aria-label="Introduction" className="px-gutter pb-16 pt-10 md:pb-24 md:pt-[clamp(2.5rem,6vw,5.5rem)]">
          {intro}
          <div role="group" aria-label="Show articles about" className="mt-7 flex flex-wrap gap-2.5">
            {topics.map((name) => (
              <button key={name} type="button" onClick={() => setTopic(name)} aria-pressed={name === topic} className={`${CHIP} ${name === topic ? "border-foreground bg-foreground text-on-action" : "border-line-chip bg-background/60 text-foreground hover:border-foreground"}`}>
                {name}
              </button>
            ))}
          </div>
        </section>
      </div>
      <p role="status" className="sr-only">{`${shown.length} articles shown`}</p>
      {written.length > 0 && (
        <Section labelledBy="latest-title" className="pb-16 md:pb-22">
          <h2 id="latest-title" className="sr-only">{labels.latest}</h2>
          {written.map((post) => <Written key={post.slug} post={post} read={labels.read} />)}
        </Section>
      )}
      {planned.length > 0 && (
        <Section labelledBy="planned-title" className="pb-20 md:pb-24 lg:pb-30">
          <h2 id="planned-title" className="font-heading text-subtitle leading-tight tracking-tight text-foreground">{labels.listTitle}</h2>
          <ul className="mt-5 border-t border-line">
            {planned.map((post) => (
              <li key={post.slug} className="flex flex-col gap-1 border-b border-line py-5 md:flex-row md:items-baseline md:gap-6">
                <span className="text-small md:w-48 md:shrink-0">{post.topic}</span>
                <h3 className="text-pretty text-item font-medium leading-snug text-foreground md:flex-1">{post.title}</h3>
                <span className="text-small">{labels.soon}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
};
