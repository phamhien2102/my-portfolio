import type { Viewport } from "next";

export const viewport: Viewport = {
  themeColor: "#f7f7f5",
  colorScheme: "light",
};

export default function BookmarksLayout({ children }: LayoutProps<"/bookmarks">) {
  return children;
}
