import Image from "next/image";

import type { Testimonial } from "@/data/testimonials";

/** Who said it, with their company's small grey logo at the card's lower right. */
export const TestimonialAuthor = ({ name, role, photo, logo }: Omit<Testimonial, "text">) => (
  <div className="flex items-center gap-4">
    <Image src={photo} alt="" width={320} height={320} sizes="56px" className="size-14 shrink-0 rounded-full object-cover" />
    <p>
      <span className="block font-medium text-foreground">{name}</span>
      {role}
    </p>
    <Image {...logo} alt="" sizes="96px" className="ml-auto h-12 w-auto shrink-0 self-end opacity-25 grayscale md:h-14" />
  </div>
);
