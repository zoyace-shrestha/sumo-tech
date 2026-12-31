import type { Metadata } from "next";

import { ROBOT_PARAMS, robotPage } from "@/views/robot-pages";

interface Props {
  params: Promise<{ path: string[] }>;
}

/** Every inner page as robots get it, through the rewrite in `src/proxy.ts`. */
export const dynamicParams = false;

export const generateStaticParams = () => ROBOT_PARAMS;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return robotPage((await params).path).metadata;
}

export default async function RobotPage({ params }: Props) {
  return robotPage((await params).path).view;
}
