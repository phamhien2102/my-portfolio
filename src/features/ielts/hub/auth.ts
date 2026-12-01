/** Re-export shared hub unlock helpers (also used by `src/proxy.ts` via `@/lib`). */
export {
  cookieMatchesIeltsHubToken,
  deriveIeltsHubToken,
  getIeltsHubPassword,
  IELTS_HUB_COOKIE,
  IELTS_HUB_COOKIE_MAX_AGE,
  isIeltsHubCookieValid,
  sanitizeIeltsHubNext,
} from "@/lib/ielts-hub-auth";
