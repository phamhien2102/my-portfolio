"use server";

import { timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";

import {
  deriveIeltsHubToken,
  getIeltsHubPassword,
  IELTS_HUB_COOKIE,
  IELTS_HUB_COOKIE_MAX_AGE,
} from "./auth";

const MAX_PASSWORD_LENGTH = 128;

/**
 * Unlock `/ielts-hub/*`. Password stays on the server; success sets a 30-day httpOnly cookie.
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
    maxAge: IELTS_HUB_COOKIE_MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });

  return true;
}
