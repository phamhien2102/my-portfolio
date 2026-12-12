export type LinkMetadata = {
  title: string;
  description: string;
  favicon: string;
  thumbnail: string | null;
};

function normalizeUrl(raw: string): URL {
  const trimmed = raw.trim();
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  return new URL(withProtocol);
}

export function faviconFor(url: string): string {
  try {
    const host = normalizeUrl(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`;
  } catch {
    return "";
  }
}

/** Free page-preview CDN — used when the page has no og:image. */
export function pagePreviewFor(url: string): string {
  try {
    const href = normalizeUrl(url).href;
    return `https://s0.wp.com/mshots/v1/${encodeURIComponent(href)}?w=960`;
  } catch {
    return "";
  }
}

function mediaUrl(value: unknown): string | null {
  if (typeof value === "string" && /^https?:\/\//i.test(value)) return value;
  if (value && typeof value === "object" && "url" in value) {
    const url = (value as { url?: unknown }).url;
    if (typeof url === "string" && /^https?:\/\//i.test(url)) return url;
  }
  return null;
}

function fallbackMeta(url: string): LinkMetadata {
  let host = url;
  let path = "";
  try {
    const parsed = normalizeUrl(url);
    host = parsed.hostname.replace(/^www\./, "");
    path = parsed.pathname.replace(/\/$/, "");
  } catch {
    // keep raw
  }
  const slug = path.split("/").filter(Boolean).pop()?.replace(/[-_]/g, " ");
  const title = slug
    ? slug.replace(/\b\w/g, (c) => c.toUpperCase())
    : host.charAt(0).toUpperCase() + host.slice(1);
  return {
    title,
    description: host,
    favicon: faviconFor(url),
    thumbnail: pagePreviewFor(url) || null,
  };
}

type MicrolinkPayload = {
  status?: string;
  data?: {
    title?: string;
    description?: string;
    image?: unknown;
    logo?: unknown;
    screenshot?: unknown;
  };
};

async function fetchMicrolink(canonical: string, withScreenshot: boolean): Promise<MicrolinkPayload | null> {
  const params = new URLSearchParams({
    url: canonical,
    palette: "false",
    audio: "false",
    video: "false",
    iframe: "false",
  });
  if (withScreenshot) params.set("screenshot", "true");

  const res = await fetch(`https://api.microlink.io/?${params}`, {
    signal: AbortSignal.timeout(withScreenshot ? 12000 : 6000),
  });
  if (!res.ok) return null;
  return (await res.json()) as MicrolinkPayload;
}

/**
 * Best-effort metadata. Prefers Microlink og:image, then Microlink screenshot,
 * then WordPress mShots so cards are rarely blank.
 */
export async function fetchLinkMetadata(rawUrl: string): Promise<LinkMetadata> {
  let canonical = rawUrl.trim();
  try {
    canonical = normalizeUrl(rawUrl).href;
  } catch {
    return fallbackMeta(rawUrl);
  }

  const base = fallbackMeta(canonical);

  try {
    let json = await fetchMicrolink(canonical, false);
    if (!json || json.status !== "success" || !json.data) return base;

    let thumbnail =
      mediaUrl(json.data.image) || mediaUrl(json.data.screenshot) || null;

    // Many sites omit og:image — one more Microlink pass with a screenshot.
    if (!thumbnail) {
      const shot = await fetchMicrolink(canonical, true);
      if (shot?.status === "success" && shot.data) {
        thumbnail = mediaUrl(shot.data.screenshot) || mediaUrl(shot.data.image);
        json = shot;
      }
    }

    return {
      title: json.data.title?.trim() || base.title,
      description: json.data.description?.trim() || base.description,
      favicon: mediaUrl(json.data.logo) || base.favicon,
      thumbnail: thumbnail || base.thumbnail,
    };
  } catch {
    return base;
  }
}

export function canonicalizeUrl(raw: string): string | null {
  try {
    return normalizeUrl(raw).href;
  } catch {
    return null;
  }
}
