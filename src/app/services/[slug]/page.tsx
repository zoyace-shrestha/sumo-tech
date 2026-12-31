import type { Metadata } from "next";

import { SERVICE_SLUGS, ServiceView, serviceMetadata } from "@/views/services/service";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Only the listed pages exist; anything else is a 404. */
export const dynamicParams = false;

export const generateStaticParams = () => SERVICE_SLUGS.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return serviceMetadata((await params).slug);
}

export default async function ServicePage({ params }: Props) {
  return <ServiceView slug={(await params).slug} />;
}
