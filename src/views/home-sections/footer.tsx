import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "@/components/ui/icons";
import { Accent } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { SectionLink } from "@/components/ui/section-link";
import { footer } from "@/data/home";

const LINK = "block py-1.5 underline-offset-4 hover:text-on-action hover:underline";

const FooterLink = ({ label, href }: { label: string; href: string }) =>
  href.startsWith("/") ? (
    <Link href={href} className={LINK}>{label}</Link>
  ) : (
    <SectionLink href={href} className={LINK}>{label}</SectionLink>
  );

export const Footer = () => (
  <footer data-night="" className="bg-night px-gutter pb-7 pt-16 text-footer-text md:pt-24">
    <div className="flex flex-wrap justify-between gap-12">
      <p className="font-heading text-subtitle leading-tight tracking-tight text-on-action md:max-w-85">
        {footer.headline.start} <Accent>{footer.headline.accent}</Accent>
      </p>
      <nav aria-label="Footer" className="grid w-full grid-cols-2 gap-x-5 gap-y-9 rounded-box-lg bg-night-raised px-6 py-7 text-small md:flex md:w-auto md:gap-x-11 md:px-10 md:py-9">
        {footer.lists.map(({ title, links }) => (
          <div key={title}>
            <h2 className="font-semibold text-on-action">{title}</h2>
            <ul className="mt-2">
              {links.map((link) => <li key={link.label}><FooterLink {...link} /></li>)}
            </ul>
          </div>
        ))}
      </nav>
    </div>
    <Reveal className="mt-16 flex flex-col items-start gap-4.5 md:mt-28 md:flex-row md:items-end md:gap-[0.6%]">
      <Image src="/assets/brand/word-sum.svg" alt="SumoTech" width={512} height={163} className="h-auto w-full md:w-0 md:grow-512" />
      <Image src="/assets/brand/word-tech.svg" alt="" width={412} height={163} className="h-auto w-[80.4%] md:w-0 md:grow-412" />
    </Reveal>
    <div className="mt-11 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-night-line pt-4 text-small">
      <p>© {new Date().getFullYear()} {footer.owner}</p>
      <p>{footer.place}</p>
      <SectionLink href="#top" className="inline-flex min-h-11 items-center gap-2.5 hover:text-on-action">
        Back to top <ArrowRight className="size-4 -rotate-90" />
      </SectionLink>
    </div>
  </footer>
);
