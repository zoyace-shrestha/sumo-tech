import Image from "next/image";

import { Reveal } from "@/components/ui/reveal";
import { TEAM_PHOTOS } from "@/data/home";

/** The overlapping row of round photos. Phones show three of the five. */
export const Portraits = ({ stagger = false }: { stagger?: boolean }) => {
  const lower = (i: number) => {
    if (i % 2) return `hidden md:block ${stagger ? "md:mt-11" : ""}`;
    return stagger && i === 2 ? "mt-7 md:mt-0" : "";
  };
  return (
    <div className="mt-12 flex justify-center md:mt-18">
      {TEAM_PHOTOS.map((photo, i) => (
        <Reveal key={photo} order={i} className={`-mx-2 w-37 shrink md:w-62.5 ${lower(i)}`}>
          <Image src={photo} alt="" width={384} height={384} sizes="(max-width: 767px) 148px, 250px" className="aspect-square w-full rounded-full border-4 border-background object-cover md:border-6" />
        </Reveal>
      ))}
    </div>
  );
};
