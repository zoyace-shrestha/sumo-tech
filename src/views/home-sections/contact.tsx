import { ContactForm } from "@/components/site/contact-form";
import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { contact } from "@/data/home";

export const Contact = () => (
  <Section id="contact" labelledBy="contact-title" className="bg-(image:--ground-mist) py-20 md:py-24 lg:py-30">
    <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-20">
      <div className="lg:w-[40%]">
        <Headline id="contact-title" text={contact.headline} className="max-w-90" />
        <Reveal tag="p" className="mt-4 text-lead">{contact.lead}</Reveal>
      </div>
      <Reveal className="rounded-box-lg bg-background px-5 py-7 text-foreground md:p-11 lg:w-165">
        <ContactForm kinds={contact.kinds} />
      </Reveal>
    </div>
  </Section>
);
