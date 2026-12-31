import Image from "next/image";

import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { story } from "@/data/about";

export const Story = () => (
  <Section labelledBy="story-title">
    <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
      <Headline id="story-title" text={story.headline} className="lg:w-110 lg:shrink-0" />
      <Reveal>
        <p className="text-pretty font-heading text-quote leading-normal text-foreground">{story.text}</p>
        <div className="mt-8 flex items-center gap-4">
          <Image src={story.photo} alt="" width={384} height={384} sizes="60px" className="size-15 rounded-full object-cover" />
          <p>
            <span className="block font-medium text-foreground">{story.name}</span>
            {story.role}
          </p>
        </div>
      </Reveal>
    </div>
  </Section>
);
