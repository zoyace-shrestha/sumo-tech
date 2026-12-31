import Image from "next/image";

import { Footer } from "@/components/site/footer";
import { SkyTop } from "@/components/site/page-top";
import { ButtonLink } from "@/components/ui/button-link";
import { Accent } from "@/components/ui/headline";
import { missingPage } from "@/data/support";

const FOUR = "font-sans text-giant font-bold leading-none tracking-tighter";

/** The 404. The big number is a picture of the headline, so readers skip it. */
export const NotFoundView = () => (
  <>
    <main>
      <SkyTop current={null}>
        <section aria-label={missingPage.code} className="px-gutter pb-20 pt-6 text-center md:pb-32">
          <div aria-hidden="true" className="flex items-center justify-center gap-[2%] text-foreground">
            <span className={FOUR}>4</span>
            <Image src="/assets/brand/mark.svg" alt="" width={300} height={300} loading="eager" className="h-auto w-[22%] max-w-75" />
            <span className={FOUR}>4</span>
          </div>
          <h1 className="mt-6 text-pretty font-heading text-title leading-tight tracking-tight text-foreground">
            {missingPage.headline.start} <Accent>{missingPage.headline.accent}</Accent>
          </h1>
          <p className="mt-3 text-pretty text-lead text-soft">{missingPage.lead}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 md:flex-row">
            <ButtonLink href={missingPage.primary.href}>{missingPage.primary.label}</ButtonLink>
            <ButtonLink href={missingPage.secondary.href} variant="secondary">{missingPage.secondary.label}</ButtonLink>
          </div>
        </section>
      </SkyTop>
    </main>
    <Footer />
  </>
);
