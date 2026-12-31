import type { ReactNode } from "react";

import { JsonLd } from "@/components/common/json-ld";
import { RobotProvider, RobotView } from "@/components/common/robot-view";
import type { RoutePath } from "@/lib/routes";
import { getBreadcrumbStructuredData, jsonLdGraph, type JsonLdNode } from "@/utils/seo/structured-data";

import { Footer } from "./footer";

/** What every page view accepts: `robot` is the form crawlers get, at rest. */
export interface ViewProps {
  robot?: boolean;
}

export interface PageShellProps extends ViewProps {
  path: RoutePath;
  children: ReactNode;
  /** Structured data beside the breadcrumb: a service, an article, questions. */
  nodes?: readonly JsonLdNode[];
}

/** The frame of every page but the home page: structured data, main, footer. */
export const PageShell = ({ path, robot = false, nodes = [], children }: PageShellProps) => {
  const breadcrumb = getBreadcrumbStructuredData(path);
  const graph = [...(breadcrumb ? [breadcrumb] : []), ...nodes];
  return (
    <RobotProvider robot={robot}>
      {robot && <RobotView />}
      {graph.length > 0 && <JsonLd data={jsonLdGraph(...graph)} />}
      <main>{children}</main>
      <Footer />
    </RobotProvider>
  );
};
