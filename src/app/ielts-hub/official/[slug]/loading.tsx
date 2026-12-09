import { IeltsHubLoading } from "@/features/ielts";

/** Shown while the official test streams in; gives the dynamic route its static shell. */
export default function Loading() {
  return <IeltsHubLoading label="Opening official test" />;
}
