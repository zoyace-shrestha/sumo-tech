import { PageShell, type ViewProps } from "@/components/site/page-shell";
import { PageTop } from "@/components/site/page-top";
import { SideNav } from "@/components/site/side-nav";
import type { HeadlineText } from "@/components/ui/headline";
import type { RoutePath } from "@/lib/routes";

export interface LegalSection {
  heading: string;
  /** Each entry is a paragraph. */
  body: readonly string[];
}

export interface LegalDocumentProps extends ViewProps {
  path: RoutePath;
  headline: HeadlineText;
  intro: string;
  updated: string;
  /** Shown above the text while it is unfinished. */
  notice?: string;
  sections: readonly LegalSection[];
}

const idOf = (heading: string) => heading.toLowerCase().replace(/[^a-z]+/g, "-");

/** The shared shape of a legal page: contents on the left, plain text on the right. */
export const LegalDocument = ({ path, robot, headline, intro, updated, notice, sections }: LegalDocumentProps) => (
  <PageShell path={path} robot={robot}>
    <PageTop current={path} headline={headline} lead={intro}>
      <p className="mt-4 text-small text-soft">{updated}</p>
    </PageTop>
    <div className="flex flex-col gap-12 px-gutter pb-20 md:pb-28 lg:flex-row lg:gap-20">
      <SideNav label="On this page" items={sections.map(({ heading }) => ({ id: idOf(heading), title: heading }))} />
      <div className="lg:max-w-215 lg:flex-1">
        {notice && <p className="mb-10 rounded-box-md bg-surface-notice px-5 py-4 text-on-notice">{notice}</p>}
        {sections.map(({ heading, body }) => (
          <section key={heading} id={idOf(heading)} className="scroll-mt-8 not-first:mt-10">
            <h2 className="font-heading text-subtitle leading-tight tracking-tight text-foreground">{heading}</h2>
            {body.map((paragraph) => <p key={paragraph} className="mt-3 text-pretty text-lg leading-relaxed">{paragraph}</p>)}
          </section>
        ))}
      </div>
    </div>
  </PageShell>
);
