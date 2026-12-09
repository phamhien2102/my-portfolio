import type { Viewport } from "next";
import { Suspense } from "react";

import { IeltsHubLoading } from "@/features/ielts";

// A light page, like /ielts/*: the phone browser chrome follows the paper colour.
export const viewport: Viewport = {
  themeColor: "#f4ebe0",
  colorScheme: "light",
};

export default function IeltsHubLayout({ children }: LayoutProps<"/ielts-hub">) {
  return <Suspense fallback={<IeltsHubLoading />}>{children}</Suspense>;
}
