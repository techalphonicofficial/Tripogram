const rawEnvSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";

export const SITE_URL =
  rawEnvSiteUrl && !/admin\.tripogramclub\.com/i.test(rawEnvSiteUrl)
    ? rawEnvSiteUrl.replace(/\/+$/, "")
    : "https://www.tripogramclub.com";

export function canonicalUrl(path = "") {
  const cleanPath = String(path || "").replace(/^\/+|\/+$/g, "");
  return cleanPath ? `${SITE_URL}/${cleanPath}/` : `${SITE_URL}/`;
}
