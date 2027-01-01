/** The two mega menus. Only `MegaPanel` reads this, so it loads with the open menu, not with the page. */
import { SEE_WORK, START_PROJECT } from "./navigation";
import { PROJECTS } from "./projects";
import { SERVICES } from "./services";

export interface MegaItem {
  title: string;
  href: string;
  text: string;
  /** What is in it, as a short list. */
  points: readonly string[];
  more: string;
  image?: { src: string; width: number; height: number };
}

export interface MegaMenuData {
  items: readonly MegaItem[];
  quick: readonly { label: string; href: string }[];
}

const QUICK = [
  { label: START_PROJECT.label, href: START_PROJECT.href },
  { label: "Our people", href: "/our-people" },
  { label: "Clients", href: "/clients" },
  { label: "FAQ", href: "/faq" },
] as const;

/** By the address of the menu item that opens it. */
export const MEGA_MENUS: Readonly<Record<string, MegaMenuData>> = {
  "/services": {
    items: SERVICES.map(({ title, href, text, linkLabel, detail }) => ({
      title,
      href,
      text,
      points: detail
        ? detail.included.map((item) => item.title)
        : ["One specialist", "A small team", "A whole project"],
      more: linkLabel,
    })),
    quick: [...QUICK, { label: "All services", href: "/services" }],
  },
  "/work": {
    items: PROJECTS.map(({ name, slug, text, kinds, industry, image }) => ({
      title: name,
      href: `/work/${slug}`,
      text,
      points: [industry, ...kinds],
      more: "View project",
      image,
    })),
    quick: [...QUICK, { label: "All our work", href: SEE_WORK.href }],
  },
};
