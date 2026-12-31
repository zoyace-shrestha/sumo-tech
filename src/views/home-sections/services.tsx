import { Headline } from "@/components/ui/headline";
import { Section } from "@/components/ui/section";
import { services } from "@/data/home";

import { SERVICE_DRAWINGS } from "./service-drawings";
import { ServicePicker } from "./service-picker";

export const Services = () => (
  <Section id="services" labelledBy="services-title">
    <Headline id="services-title" text={services.headline} />
    <ServicePicker items={services.items} drawings={SERVICE_DRAWINGS} />
  </Section>
);
