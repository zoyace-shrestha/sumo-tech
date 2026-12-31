import type { Metadata } from "next";

import type { ViewProps } from "@/components/site/page-shell";
import { LEGAL_UPDATED, privacyPolicy } from "@/data/mocks/legal";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";

import { LegalDocument } from "./legal-document";

const PATH = "/privacy-policy";

export const privacyPolicyMetadata: Metadata = generateMetadata({
  title: privacyPolicy.title,
  description: privacyPolicy.description,
  url: PATH,
});

export const PrivacyPolicyView = ({ robot }: ViewProps) => (
  <LegalDocument {...privacyPolicy} path={PATH} robot={robot} updated={LEGAL_UPDATED} />
);
