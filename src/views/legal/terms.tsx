import type { Metadata } from "next";

import type { ViewProps } from "@/components/site/page-shell";
import { LEGAL_UPDATED, terms } from "@/data/mocks/legal";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

import { LegalDocument } from "./legal-document";

const PATH = "/terms-and-conditions";

/** Kept out of search while two sections still wait for a lawyer. */
export const termsMetadata: Metadata = generateMetadata({
  title: terms.title,
  description: terms.description,
  url: PATH,
  noIndex: true,
});

export const TermsView = ({ robot }: ViewProps) => (
  <LegalDocument {...terms} path={PATH} robot={robot} updated={LEGAL_UPDATED} />
);
