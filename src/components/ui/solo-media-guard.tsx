"use client";

import { useEffect } from "react";

import { installSoloMedia } from "@/lib/solo-media";

/** Keeps only one `<audio>` / `<video>` (or registered off-DOM player) playing. */
export function SoloMediaGuard() {
  useEffect(() => installSoloMedia(), []);
  return null;
}
