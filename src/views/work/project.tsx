import type { Metadata } from "next";

import { NextBand } from "@/components/site/next-band";
import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { SkyTop } from "@/components/site/page-top";
import { AwardTag } from "@/components/ui/award-tag";
import { Tag } from "@/components/ui/tag";
import { TextLink } from "@/components/ui/text-link";
import { PROJECTS, workPage, type Project } from "@/data/projects";
import type { RoutePath } from "@/lib/routes";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

import { ProjectFeature, ProjectHero, ProjectPhones } from "./project-pictures";

type ProjectPath = Extract<RoutePath, `/work/${string}`>;

export const PROJECT_SLUGS = PROJECTS.map(({ slug }) => slug);

const find = (slug: string): { project: Project; next: Project } => {
  const index = PROJECTS.findIndex((entry) => entry.slug === slug);
  const project = PROJECTS[index];
  if (!project) throw new Error(`No project "${slug}"`);
  return { project, next: PROJECTS[(index + 1) % PROJECTS.length] };
};

const pathOf = (slug: string) => `/work/${slug}` as ProjectPath;
const siteName = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export const projectMetadata = (slug: string): Metadata => {
  const { project } = find(slug);
  return generateMetadata({ title: `${project.name} project`, description: project.does, url: pathOf(slug) });
};

const Brief = ({ project }: { project: Project }) => {
  const { labels } = workPage;
  const rows = [
    { label: labels.audience, text: project.audience },
    { label: labels.does, text: project.does },
    ...(project.result ? [{ label: labels.result, text: project.result }] : []),
  ];
  return (
    <section aria-label="About the project" className="px-gutter pt-10 md:pt-14">
      <div className={`grid gap-x-12 gap-y-8 ${rows.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {rows.map(({ label, text }) => (
          <div key={label}>
            <h2 className="text-small font-medium text-accent">{label}</h2>
            <p className="mt-2 max-w-130 text-pretty text-lg leading-relaxed text-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export const ProjectView = ({ slug, robot }: ViewProps & { slug: string }) => {
  const { project, next } = find(slug);
  const { name, text, industry, kinds, award, url, facts } = project;
  return (
    <PageShell path={pathOf(slug)} robot={robot}>
      <SkyTop current={pathOf(slug)}>
        <section aria-label="Introduction" className="px-gutter pt-6 md:pt-10">
          <TextLink href="/work" kind="back">{workPage.back}</TextLink>
          <ul className="mt-4 flex flex-wrap gap-2">
            {award && <li><AwardTag>{award}</AwardTag></li>}
            {[industry, ...kinds].map((tag) => <li key={tag}><Tag>{tag}</Tag></li>)}
          </ul>
          <h1 className="mt-4 text-pretty font-heading text-display leading-[1.18] tracking-tight text-foreground">{name}</h1>
          <p className="mt-2 max-w-155 text-pretty font-heading text-quote leading-snug text-soft">{text}</p>
          <TextLink href={url} kind="out" className="mt-3">{`Visit ${siteName(url)}`}</TextLink>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line-chip pt-6 md:mt-9 md:grid-cols-4">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-small text-soft">{label}</dt>
                <dd className="font-medium text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
          <ProjectHero {...project} />
        </section>
      </SkyTop>
      <Brief project={project} />
      <ProjectFeature {...project} />
      <ProjectPhones {...project} />
      <NextBand label={workPage.next} title={next.name} href={pathOf(next.slug)} />
    </PageShell>
  );
};
