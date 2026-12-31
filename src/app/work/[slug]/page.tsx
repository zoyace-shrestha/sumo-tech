import type { Metadata } from "next";

import { PROJECT_SLUGS, ProjectView, projectMetadata } from "@/views/work/project";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Only the listed pages exist; anything else is a 404. */
export const dynamicParams = false;

export const generateStaticParams = () => PROJECT_SLUGS.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return projectMetadata((await params).slug);
}

export default async function ProjectPage({ params }: Props) {
  return <ProjectView slug={(await params).slug} />;
}
