import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { insights } from "@/data/home";

import { PostCard } from "../insights/post-card";

export const Insights = () => (
  <Section id="insights" labelledBy="insights-title" className="bg-surface-haze py-20 md:py-24 lg:py-30">
    <Headline id="insights-title" text={insights.headline} />
    <ul className="mt-10 flex flex-col gap-6 md:mt-14 md:flex-row">
      {insights.posts.map((post, i) => (
        <Reveal key={post.slug} tag="li" order={i} className="flex-1 rounded-box-lg bg-background px-4 pb-5 pt-4">
          <PostCard post={post} order={i} />
        </Reveal>
      ))}
    </ul>
  </Section>
);
