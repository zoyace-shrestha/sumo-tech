import { getImageProps } from "next/image";

const SHARED = { alt: "", quality: 90, sizes: "100vw" } as const;

/** The first frame of the turning petals: upright for phones, wide for the rest. */
export const HeroPicture = () => {
  const { props: upright } = getImageProps({ ...SHARED, src: "/assets/hero/hero-phone.webp", width: 1320, height: 2762 });
  const { props: wide } = getImageProps({ ...SHARED, src: "/assets/hero/hero-desktop.webp", width: 1920, height: 1360, loading: "eager", fetchPriority: "high" });
  return (
    <picture>
      <source media="(max-aspect-ratio: 2999/4000)" srcSet={upright.srcSet} sizes="100vw" />
      <img {...wide} alt="" className="absolute inset-0 size-full object-cover object-bottom intro:invisible" />
    </picture>
  );
};
