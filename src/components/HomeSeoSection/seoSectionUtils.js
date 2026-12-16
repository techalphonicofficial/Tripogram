export function toRelativeHref(url, fallback = "/trips/upcoming-trips/all/") {
  if (!url || typeof url !== "string") return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith("#") || trimmed.startsWith("/")) return trimmed;

  try {
    const parsed = new URL(trimmed);
    if (
      parsed.hostname.includes("tripogramclub.com") ||
      parsed.hostname.includes("tripogram.com")
    ) {
      return `${parsed.pathname}${parsed.search}${parsed.hash}` || "/";
    }
    return trimmed;
  } catch {
    return trimmed;
  }
}

export function normalizeRichHtml(html) {
  if (!html || typeof html !== "string") return "";

  let normalized = html.replace(
    /href=(["'])https?:\/\/(?:www\.)?tripogram(?:club)?\.com([^"']*)\1/gi,
    (_, quote, path) => `href=${quote}${path || "/"}${quote}`
  );

  // Ensure external links open safely in a new tab without altering internal relative links.
  normalized = normalized.replace(
    /<a\b([^>]*\bhref=(["'])https?:\/\/[^"']+\2[^>]*)>/gi,
    (fullMatch, attrs) => {
      const hasTarget = /\btarget=/i.test(attrs);
      const hasRel = /\brel=/i.test(attrs);
      return `<a${attrs}${hasTarget ? "" : ' target="_blank"'}${
        hasRel ? "" : ' rel="noopener noreferrer"'
      }>`;
    }
  );

  return normalized;
}

export function parseSeoSectionData(sectionRecord, fallbackData) {
  if (!sectionRecord) return fallbackData;

  let blocks = sectionRecord.section;
  if (typeof blocks === "string") {
    try {
      blocks = JSON.parse(blocks);
    } catch {
      return fallbackData;
    }
  }

  if (!Array.isArray(blocks) || blocks.length === 0) {
    return fallbackData;
  }

  const seoBlock = blocks.find((item) => item?.type === "seo_section")?.data;
  if (!seoBlock || typeof seoBlock !== "object") {
    return fallbackData;
  }

  return {
    ...fallbackData,
    ...seoBlock,
    content_blocks: Array.isArray(seoBlock.content_blocks)
      ? seoBlock.content_blocks
      : fallbackData.content_blocks,
    faqs: Array.isArray(seoBlock.faqs) ? seoBlock.faqs : fallbackData.faqs,
  };
}

export function smoothScrollToTarget(href) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (!href || !href.startsWith("#")) return;

  const target = document.getElementById(href.slice(1));
  if (!target) return;

  const headerOffset = window.innerWidth <= 991 ? 76 : 100;
  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - headerOffset
  );
  window.scrollTo({ top, behavior: "smooth" });
}

const NAMED_HTML_ENTITIES = {
  nbsp: " ",
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  ndash: "–",
  mdash: "—",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  hellip: "…",
};

export function decodeHtmlEntities(text = "") {
  if (!text || typeof text !== "string") return "";

  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isNaN(code) ? _ : String.fromCodePoint(code);
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = parseInt(dec, 10);
      return Number.isNaN(code) ? _ : String.fromCodePoint(code);
    })
    .replace(/&([a-z]+);/gi, (match, name) => {
      const key = name.toLowerCase();
      return Object.prototype.hasOwnProperty.call(NAMED_HTML_ENTITIES, key)
        ? NAMED_HTML_ENTITIES[key]
        : match;
    })
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function splitHtmlIntro(html = "") {
  if (!html || typeof html !== "string") {
    return { heading: "", overviewHtml: "", restHtml: "" };
  }

  let remaining = html.trim();
  let heading = "";

  const headingMatch = remaining.match(/^<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>\s*/i);
  if (headingMatch) {
    heading = decodeHtmlEntities(headingMatch[2].replace(/<[^>]*>/g, ""));
    remaining = remaining.slice(headingMatch[0].length).trim();
  }

  const firstParagraphMatch = remaining.match(/^<p\b[^>]*>[\s\S]*?<\/p>\s*/i);
  if (firstParagraphMatch) {
    return {
      heading,
      overviewHtml: firstParagraphMatch[0].trim(),
      restHtml: remaining.slice(firstParagraphMatch[0].length).trim(),
    };
  }

  return {
    heading,
    overviewHtml: "",
    restHtml: remaining,
  };
}
