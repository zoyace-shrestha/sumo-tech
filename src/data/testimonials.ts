/**
 * Real words of real people: each is one unbroken stretch of what they wrote,
 * never reworded. Both wrote about Zoyace Shrestha in person, so the line above
 * the cards says so. Quotes that name SumoTech need their approval first:
 * sumo-studio/design/clients/testimonial-requests.md.
 */
export interface Testimonial {
  text: string;
  name: string;
  role: string;
  /** Square, 320 px. */
  photo: string;
  /** Their company's mark, shown small and grey at the card's lower right. */
  logo: { src: string; width: number; height: number };
}

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    // LinkedIn recommendation, 12 May 2025.
    text: "Tackled complex tasks rapidly and accurately and consistently delivered high-quality results.",
    name: "Brian Harris",
    role: "Owner and CEO, Dogwood",
    photo: "/assets/people/brian-harris.webp",
    logo: { src: "/assets/clients/dogwood-mark.webp", width: 866, height: 591 },
  },
  {
    // Letter of recommendation, 12 December 2023. Retired in December 2025.
    text: "Design thinking at work, ensuring optimal user experiences through accessible and responsive design, custom modules, and rigorous testing.",
    name: "Bob Crisler",
    role: "Former Director, Digital Experience Group, University of Nebraska–Lincoln",
    photo: "/assets/people/bob-crisler.webp",
    logo: { src: "/assets/clients/nebraska-mark.webp", width: 433, height: 433 },
  },
];
