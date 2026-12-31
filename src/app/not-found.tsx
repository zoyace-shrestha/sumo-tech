import type { Metadata } from "next";

import { NotFoundView } from "@/views/not-found";

export const metadata: Metadata = { title: "Page not found" };

/** Unmatched routes and `notFound()`; Next serves it with a 404 status. */
export default function NotFound() {
  return <NotFoundView />;
}
