import { IeltsHubLoading } from "@/features/ielts";

/** Shown while the test streams in; it also gives the dynamic route its static shell. */
export default function Loading() {
  return <IeltsHubLoading label="Opening mock test" />;
}
