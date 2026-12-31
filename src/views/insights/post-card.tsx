import Image from "next/image";

import { Tag } from "@/components/ui/tag";
import { TextLink } from "@/components/ui/text-link";
import { insightsPage, type Post } from "@/data/insights";

const GROUNDS = ["bg-(image:--ground-post-1)", "bg-(image:--ground-post-2)", "bg-(image:--ground-post-3)"];

/** One article in a row of three. It links only when the article is written. */
export const PostCard = ({ post, order }: { post: Post; order: number }) => (
  <>
    <div className={`grid h-52 place-items-center rounded-box-md ${GROUNDS[order % GROUNDS.length]}`}>
      <Image src="/assets/brand/mark.svg" alt="" width={72} height={72} />
    </div>
    <p className="mt-5"><Tag>{post.topic}</Tag></p>
    <h3 className="mt-3.5 text-pretty text-item font-medium leading-snug text-foreground">{post.title}</h3>
    {post.article ? (
      <TextLink href={`/insights/${post.slug}`} className="mt-1">{insightsPage.read}</TextLink>
    ) : (
      <p className="mt-1 flex min-h-11 items-center text-small">{insightsPage.soon}</p>
    )}
  </>
);
