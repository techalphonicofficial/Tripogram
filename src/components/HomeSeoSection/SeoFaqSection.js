"use client";

import React, { useState, useEffect, useMemo } from "react";
import { getPagewithSection } from "@/services/pageSection";
import FaqAccordionList from "./FaqAccordionList";
import { parseSeoSectionData } from "./seoSectionUtils";
import "./GroupTripsSeoSection.css";

export default function SeoFaqSection({
  initialSection = null,
  pageId,
  sectionKey,
  defaultData,
  sectionId = "page-faqs",
  faqsProp = null,
  faqHeading = "",
  emitSchema = true,
}) {
  const [sectionRecord, setSectionRecord] = useState(initialSection);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    if (initialSection) {
      setSectionRecord(initialSection);
    }
  }, [initialSection]);

  useEffect(() => {
    if (Array.isArray(faqsProp) || !pageId || !sectionKey) return;
    let active = true;
    getPagewithSection(pageId, sectionKey)
      .then((res) => {
        if (active && res) {
          setSectionRecord(res);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [faqsProp, pageId, sectionKey]);

  const seoData = useMemo(
    () => parseSeoSectionData(sectionRecord, defaultData || {}),
    [sectionRecord, defaultData]
  );

  if (
    !Array.isArray(faqsProp) &&
    (seoData?.is_visible === false ||
      seoData?.is_visible === 0 ||
      seoData?.is_visible === "0")
  ) {
    return null;
  }

  const faqs = Array.isArray(faqsProp)
    ? faqsProp
    : Array.isArray(seoData?.faqs)
    ? seoData.faqs
    : [];
  if (faqs.length === 0) return null;

  const resolvedHeading =
    faqHeading || seoData?.faq_heading || "Frequently Asked Questions";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .map((item) => ({
        "@type": "Question",
        name: item?.question || item?.q || "",
        acceptedAnswer: {
          "@type": "Answer",
          text: String(item?.answer || item?.a || "")
            .replace(/<[^>]*>/g, "")
            .trim(),
        },
      }))
      .filter((item) => item.name && item.acceptedAnswer.text),
  };

  return (
    <section
      className="home-seo-section is-faq-bottom"
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
    >
      {emitSchema && faqSchema.mainEntity.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}

      <div className="container">
        <div className="home-seo-card is-faq-card">
          <h2 id={`${sectionId}-heading`} className="home-seo-title is-faq-title">
            {resolvedHeading}
          </h2>

          <FaqAccordionList
            faqs={faqs}
            openFaqIndex={openFaqIndex}
            onToggle={(idx) =>
              setOpenFaqIndex((prev) => (prev === idx ? null : idx))
            }
            idPrefix={sectionId}
            headingLevel="h3"
          />
        </div>
      </div>
    </section>
  );
}
