"use client";

import React from "react";
import { normalizeRichHtml } from "./seoSectionUtils";

export default function FaqAccordionList({
  faqs = [],
  openFaqIndex = 0,
  onToggle,
  idPrefix = "seo-faq",
  headingLevel = "h3",
}) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  const HeadingTag = headingLevel === "h4" ? "h4" : "h3";

  return (
    <div className="home-seo-faq-grid">
      {faqs.map((faq, idx) => {
        const questionText = faq?.question || faq?.q || "";
        const answerText = faq?.answer || faq?.a || "";
        const isFaqOpen = openFaqIndex === idx;
        const answerId = `${idPrefix}-answer-${idx}`;

        return (
          <div
            className={`home-seo-faq-item ${isFaqOpen ? "is-open" : ""}`}
            key={`${idx}-${questionText}`}
          >
            <HeadingTag className="home-seo-faq-heading">
              <button
                type="button"
                className="home-seo-faq-trigger"
                aria-expanded={isFaqOpen}
                aria-controls={answerId}
                onClick={() => onToggle?.(idx)}
              >
                <span className="home-seo-faq-question">{questionText}</span>
                <svg
                  className={`home-seo-faq-chevron ${
                    isFaqOpen ? "is-rotated" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </HeadingTag>

            <div
              id={answerId}
              className={`home-seo-faq-answer ${isFaqOpen ? "is-open" : ""}`}
              aria-hidden={!isFaqOpen}
            >
              <div className="home-seo-faq-answer-inner">
                {answerText.includes("<") ? (
                  <div
                    className="home-seo-faq-rich"
                    dangerouslySetInnerHTML={{
                      __html: normalizeRichHtml(answerText),
                    }}
                  />
                ) : (
                  <p>{answerText}</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
