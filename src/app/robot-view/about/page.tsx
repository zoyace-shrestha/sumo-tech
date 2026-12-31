import { AboutView, aboutMetadata } from "@/views/about";

/** `/about` as robots get it, through the rewrite in `src/proxy.ts`. Same metadata. */
export const metadata = aboutMetadata;

export default function RobotAbout() {
  return <AboutView robot />;
}
