import { ButtonLink } from "@/components/ui/button-link";
import { Headline } from "@/components/ui/headline";
import { Section } from "@/components/ui/section";
import { services } from "@/data/home";

import { ServicePicker } from "./service-picker";

export const Services = () => (
  <Section id="services" labelledBy="services-title" className="">
    <ServicePicker title={<Headline id="services-title" text={services.headline} />} items={services.items}>
      <ButtonLink href="/services" variant="secondary" className="mt-8 w-full md:w-auto">{services.all}</ButtonLink>
    </ServicePicker>
  </Section>
);
