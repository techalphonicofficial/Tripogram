export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

import { API_KEY, API_URL } from "@/services/config";
import { canonicalUrl } from "@/utils/siteUrl";

const DISALLOWED_PATHS = [
  "terms-and-conditions",
  "admin",
  "login",
  "dashboard",
  "checkout",
  "cart",
];

function isAllowedSitemapPath(path = "") {
  const normalized = String(path || "").replace(/^\/+|\/+$/g, "").toLowerCase();
  if (!normalized) return true;
  return !DISALLOWED_PATHS.some(
    (blocked) => normalized === blocked || normalized.startsWith(`${blocked}/`)
  );
}

export async function GET() {
  const apiHeaders = {
    "Content-Type": "application/json",
    ...(API_KEY ? { "x-api-key": API_KEY } : {}),
  };
  const today = new Date().toISOString().split("T")[0];

  // Static pages
  const staticUrls = [
    { url: canonicalUrl(), lastmod: today, changefreq: "weekly", priority: "1.0" },
    { url: canonicalUrl("about"), lastmod: today, changefreq: "weekly", priority: "0.8" },
    { url: canonicalUrl("contact"), lastmod: today, changefreq: "weekly", priority: "0.8" },
    { url: canonicalUrl("blog"), lastmod: today, changefreq: "weekly", priority: "0.8" },
    { url: canonicalUrl("offers"), lastmod: today, changefreq: "weekly", priority: "0.8" },
    { url: canonicalUrl("careers"), lastmod: today, changefreq: "weekly", priority: "0.8" },
    { url: canonicalUrl("trips/upcoming-trips/all"), lastmod: today, changefreq: "weekly", priority: "0.8" },
    { url: canonicalUrl("privacy-policy"), lastmod: today, changefreq: "weekly", priority: "0.6" },
    { url: canonicalUrl("cancellation-policy"), lastmod: today, changefreq: "weekly", priority: "0.6" },
    { url: canonicalUrl("feedback"), lastmod: today, changefreq: "weekly", priority: "0.6" },
  ];

  try {
    const fetchAllSitemapPackages = async () => {
      const PAGE_LIMIT = 100;
      const MAX_PAGES = 50;
      const allPackages = [];
      const seenSlugs = new Set();

      for (let page = 1; page <= MAX_PAGES; page++) {
        const res = await fetch(`${API_URL}/packages?page=${page}&limit=${PAGE_LIMIT}`, {
          headers: apiHeaders,
          cache: "no-store",
        });
        if (!res.ok) break;
        const raw = await res.json();
        const batch = Array.isArray(raw) ? raw : raw?.data || [];
        if (!Array.isArray(batch) || batch.length === 0) break;

        let added = 0;
        for (const pkg of batch) {
          if (pkg?.slug && !seenSlugs.has(pkg.slug)) {
            seenSlugs.add(pkg.slug);
            allPackages.push(pkg);
            added++;
          }
        }
        if (batch.length < PAGE_LIMIT || added === 0) break;
      }
      return allPackages;
    };

    // Fetch both APIs in parallel
    const [sitemapRes, packagesRes] = await Promise.allSettled([
      fetch(`${API_URL}/sitemap-xml`, {
        headers: apiHeaders,
        cache: "no-store"
      }),
      fetchAllSitemapPackages(),
    ]);

    // --- sitemap-xml API (blogs, destinations, trip categories, packages) ---
    let sitemapUrls = [];
    if (sitemapRes.status === "fulfilled" && sitemapRes.value.ok) {
      const data = await sitemapRes.value.json();
      sitemapUrls = data
        .filter((page) => isAllowedSitemapPath(page.url))
        .map((page) => ({
          key: String(page.url || "").replace(/^\/+|\/+$/g, ""),
          url: canonicalUrl(page.url),
          lastmod: page.lastmod ? page.lastmod.split("T")[0] : today,
          changefreq: page.changefreq || "weekly",
          priority: page.priority || "0.8",
        }));
    }

    // --- /packages API — direct paginated package list (ensures nothing is missed) ---
    let packageUrls = [];
    if (packagesRes.status === "fulfilled" && Array.isArray(packagesRes.value)) {
      const packages = packagesRes.value;
      packageUrls = packages
        .filter((pkg) => pkg.slug && isAllowedSitemapPath(pkg.slug))
        .map((pkg) => ({
          key: pkg.slug,
          url: canonicalUrl(pkg.slug),
          lastmod: pkg.updated_at
            ? pkg.updated_at.split("T")[0]
            : pkg.created_at
              ? pkg.created_at.split("T")[0]
              : today,
          changefreq: "weekly",
          priority: "0.8",
        }));
    }

    // Merge — add packages that are NOT already in sitemapUrls (dedup by slug key)
    const sitemapKeys = new Set(sitemapUrls.map((u) => u.key));
    const extraPackages = packageUrls.filter((p) => !sitemapKeys.has(p.key));
    const allDynamicUrls = [...sitemapUrls, ...extraPackages];

    const allUrls = [...staticUrls, ...allDynamicUrls];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
        .map(
          (u) => `  <url>
    <loc>${u.url}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
        )
        .join("\n")}
</urlset>`;

    return new Response(sitemap, {
      headers: {
        "Content-Type": "application/xml",
        "Cache-Control": "no-store",
      },
    });

  } catch (error) {
    console.error("Sitemap generation error:", error);

    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticUrls
        .map(
          (u) => `  <url>
    <loc>${u.url}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
        )
        .join("\n")}
</urlset>`;

    return new Response(fallbackSitemap, {
      headers: {
        "Content-Type": "application/xml",
        "Cache-Control": "no-cache",
      },
    });
  }
}
