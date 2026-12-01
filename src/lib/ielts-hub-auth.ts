import { createHmac, timingSafeEqual } from "node:crypto";

/** httpOnly cookie that unlocks the whole `/ielts-hub/*` tree for ~30 days. */
export const IELTS_HUB_COOKIE = "ielts-hub";

export const IELTS_HUB_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

const TOKEN_MESSAGE = "ielts-hub-ok";

/** Password only lives on the server — never ship it to the client. */
export function getIeltsHubPassword(): string | null {
  const value = process.env.IELTS_HUB_PASSWORD;
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/** Opaque cookie value derived from the password so rotating the env secret invalidates sessions. */
export function deriveIeltsHubToken(password: string): string {
  return createHmac("sha256", password).update(TOKEN_MESSAGE).digest("base64url");
}

export function cookieMatchesIeltsHubToken(
  cookieValue: string | undefined,
  expectedToken: string,
): boolean {
  if (!cookieValue) return false;
  const given = Buffer.from(cookieValue);
  const expected = Buffer.from(expectedToken);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** True when the request cookie unlocks the hub for the current `IELTS_HUB_PASSWORD`. */
export function isIeltsHubCookieValid(cookieValue: string | undefined): boolean {
  const password = getIeltsHubPassword();
  if (!password) return false;
  return cookieMatchesIeltsHubToken(cookieValue, deriveIeltsHubToken(password));
}

/**
 * Only same-tree paths may be used as post-login redirects. Anything else falls back to the hub.
 */
export function sanitizeIeltsHubNext(next: string | null | undefined): string {
  if (typeof next !== "string" || !next.startsWith("/")) return "/ielts-hub";
  if (next.startsWith("//")) return "/ielts-hub";
  try {
    const url = new URL(next, "http://ielts.local");
    if (url.origin !== "http://ielts.local") return "/ielts-hub";
    const path = `${url.pathname}${url.search}${url.hash}`;
    if (path === "/ielts-hub" || path.startsWith("/ielts-hub/")) return path;
  } catch {
    return "/ielts-hub";
  }
  return "/ielts-hub";
}
