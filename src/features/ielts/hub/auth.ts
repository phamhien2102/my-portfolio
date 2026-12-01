/** Re-export shared hub unlock helpers (also used by `src/proxy.ts` via `@/lib`). */
export {
  cookieMatchesIeltsHubToken,
  deriveIeltsHubToken,
  getIeltsHubPassword,
  IELTS_HUB_COOKIE,
  isIeltsHubCookieValid,
  sanitizeIeltsHubNext,
} from "@/lib/ielts-hub-auth";
