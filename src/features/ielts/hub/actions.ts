"use server";

import { timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";

import { deriveIeltsHubToken, getIeltsHubPassword, IELTS_HUB_COOKIE } from "./auth";

const MAX_PASSWORD_LENGTH = 128;

/**
 * Unlock `/ielts-hub/*`. Password stays on the server; success sets a persistent httpOnly cookie
 * (no max-age — lasts until the browser clears it or the password rotates).
 * Anyone can POST this action, so the input is type-checked before compare.
 */
export async function verifyIeltsHubPassword(password: unknown): Promise<boolean> {
  if (typeof password !== "string" || password.length > MAX_PASSWORD_LENGTH) {
    return false;
  }

  const submitted = password.trim();
  if (submitted.length === 0) return false;

  const expectedPassword = getIeltsHubPassword();
  if (!expectedPassword) return false;

  const given = Buffer.from(submitted);
  const expected = Buffer.from(expectedPassword);
  const ok = given.length === expected.length && timingSafeEqual(given, expected);
  if (!ok) return false;

  const jar = await cookies();
  jar.set(IELTS_HUB_COOKIE, deriveIeltsHubToken(expectedPassword), {
    httpOnly: true,
    sameSite: "lax",
    path: "/ielts-hub",
    // Far-future expiry so unlock is not time-capped; browsers may still cap long-lived cookies.
    expires: new Date("9999-12-31T00:00:00.000Z"),
    secure: process.env.NODE_ENV === "production",
  });

  return true;
}
