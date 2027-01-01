import Image from "next/image";

import { Reveal } from "@/components/ui/reveal";
import { founders } from "@/data/about";

/** One photo and no words, at the owner's request. */
export const Founders = () => (
  <div className="px-gutter py-20 md:py-24 lg:py-30">
    <Reveal className="mx-auto max-w-150 overflow-clip rounded-box-lg">
      <Image src={founders.src} alt={founders.alt} width={founders.width} height={founders.height} sizes="(max-width: 767px) 90vw, 600px" className="h-auto w-full" />
    </Reveal>
  </div>
);
