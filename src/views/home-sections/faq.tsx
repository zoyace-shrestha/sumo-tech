import { FaqList } from "@/components/site/faq-list";
import { Headline } from "@/components/ui/headline";
import { Section } from "@/components/ui/section";
import { faq } from "@/data/home";

export const Faq = () => (
  <Section id="faq" labelledBy="faq-title">
    <Headline id="faq-title" text={faq.headline} />
    <FaqList items={faq.items} />
  </Section>
);
