"use client";

import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faChevronDown,
  faChevronUp,
} from "@fortawesome/free-solid-svg-icons";
import {
  normalizeRichHtml,
  smoothScrollToTarget,
  splitHtmlIntro,
} from "../HomeSeoSection/seoSectionUtils";
import "../HomeSeoSection/GroupTripsSeoSection.css";

export default function TripContent({
  content,
  kicker = "Tripogram Club",
  ctaLabel = "Check Trip Dates",
  ctaHref = "#service-sec",
  bottomCtaHeading = "",
  bottomCtaDescription = "",
  bottomCtaLabel = "",
  sectionId = "trip-about-section",
}) {
  const [phase, setPhase] = useState("closed");
  const [settled, setSettled] = useState(false);

  const sectionRef = useRef(null);
  const collapseRef = useRef(null);
  const innerRef = useRef(null);
  const curtainRef = useRef(null);
  const rafRef = useRef(null);
  const settleTimerRef = useRef(null);
  const savedScrollBehaviorRef = useRef(null);

  const { heading, overviewHtml, restHtml } = useMemo(
    () => splitHtmlIntro(content),
    [content]
  );

  const normalizedOverview = useMemo(
    () => normalizeRichHtml(overviewHtml),
    [overviewHtml]
  );
  const normalizedRest = useMemo(() => normalizeRichHtml(restHtml), [restHtml]);
  const hasExpandableBody = Boolean(normalizedRest);

  const expanded = phase === "opening" || phase === "open";
  const isAnimating = phase === "opening" || phase === "closing";

  const restoreScrollBehavior = useCallback(() => {
    if (
      typeof document !== "undefined" &&
      savedScrollBehaviorRef.current !== null
    ) {
      document.documentElement.style.scrollBehavior =
        savedScrollBehaviorRef.current;
      savedScrollBehaviorRef.current = null;
    }
  }, []);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    restoreScrollBehavior();
  }, [restoreScrollBehavior]);

  useEffect(() => {
    return () => stopAnimation();
  }, [stopAnimation]);

  const startExpand = () => {
    stopAnimation();
    setSettled(false);

    const collapseEl = collapseRef.current;
    const innerEl = innerRef.current;
    const curtainEl = curtainRef.current;
    if (!collapseEl || !innerEl) {
      setPhase("open");
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (prefersReducedMotion) {
      collapseEl.style.height = "auto";
      innerEl.style.opacity = "1";
      innerEl.style.transform = "";
      if (curtainEl) curtainEl.style.opacity = "0";
      setPhase("open");
      return;
    }

    const startHeight = collapseEl.getBoundingClientRect().height;
    const endHeight = innerEl.scrollHeight;
    const duration = 700;
    const startTime = performance.now();
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    setPhase("opening");
    collapseEl.style.height = `${startHeight}px`;

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const e = easeOutQuart(t);

      const currentH = startHeight + (endHeight - startHeight) * e;
      collapseEl.style.height = `${currentH.toFixed(2)}px`;
      innerEl.style.opacity = `${Math.min(1, 0.25 + e * 0.75).toFixed(3)}`;
      innerEl.style.transform = `translateY(${((1 - e) * -10).toFixed(2)}px) scale(${(
        0.986 +
        0.014 * e
      ).toFixed(4)})`;
      if (curtainEl) {
        curtainEl.style.opacity = `${Math.max(0, (1 - e) * 0.9).toFixed(3)}`;
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        collapseEl.style.height = "auto";
        innerEl.style.opacity = "1";
        innerEl.style.transform = "";
        if (curtainEl) curtainEl.style.opacity = "0";
        setPhase("open");
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const startCollapse = (syncScroll = false) => {
    stopAnimation();
    setSettled(false);

    const collapseEl = collapseRef.current;
    const innerEl = innerRef.current;
    const curtainEl = curtainRef.current;
    if (!collapseEl || !innerEl || typeof window === "undefined") {
      setPhase("closed");
      return;
    }

    const headerOffset = window.innerWidth <= 991 ? 76 : 100;
    const targetY = sectionRef.current
      ? Math.max(
          0,
          sectionRef.current.getBoundingClientRect().top +
            window.scrollY -
            headerOffset
        )
      : window.scrollY;
    const startY = window.scrollY;
    const shouldScroll = syncScroll && startY > targetY + 6;

    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    if (prefersReducedMotion) {
      collapseEl.style.height = "0px";
      innerEl.style.opacity = "0";
      innerEl.style.transform = "";
      if (curtainEl) curtainEl.style.opacity = "0";
      if (shouldScroll) {
        window.scrollTo({ top: targetY, behavior: "instant" });
      }
      setPhase("closed");
      return;
    }

    const startHeight =
      collapseEl.getBoundingClientRect().height || innerEl.scrollHeight;
    const duration = shouldScroll ? 780 : 580;
    const startTime = performance.now();
    const easeInOutQuart = (t) =>
      t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

    if (shouldScroll) {
      savedScrollBehaviorRef.current =
        document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
    }

    setPhase("closing");
    collapseEl.style.height = `${startHeight}px`;

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const e = easeInOutQuart(t);

      const nextHeight = Math.max(0, startHeight * (1 - e));
      collapseEl.style.height = `${nextHeight.toFixed(2)}px`;

      if (shouldScroll) {
        const nextY = startY + (targetY - startY) * e;
        window.scrollTo({ top: nextY, behavior: "instant" });
      }

      const nextOpacity = Math.max(0, 1 - Math.pow(e, 1.85));
      innerEl.style.opacity = `${nextOpacity.toFixed(3)}`;
      innerEl.style.transform = `translateY(${(-18 * e).toFixed(2)}px) scale(${(
        1 -
        0.022 * e
      ).toFixed(4)})`;

      if (curtainEl) {
        curtainEl.style.opacity = `${(Math.sin(Math.PI * t) * 0.95).toFixed(3)}`;
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        if (shouldScroll) {
          window.scrollTo({ top: targetY, behavior: "instant" });
        }
        restoreScrollBehavior();
        collapseEl.style.height = "0px";
        innerEl.style.opacity = "0";
        innerEl.style.transform = "";
        if (curtainEl) curtainEl.style.opacity = "0";
        setPhase("closed");
        setSettled(true);
        settleTimerRef.current = setTimeout(() => {
          settleTimerRef.current = null;
          setSettled(false);
        }, 720);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  if (!content || typeof content !== "string" || !content.trim()) {
    return null;
  }

  const drawerId = `${sectionId}-full-content`;

  return (
    <section
      ref={sectionRef}
      className="home-seo-section is-upcoming-top"
      id={sectionId}
    >
      <div className="container">
        <div
          className={`home-seo-card ${expanded ? "is-expanded" : ""} ${
            isAnimating ? "is-animating" : ""
          } ${settled ? "is-settled" : ""}`}
        >
          {kicker ? (
            <span className="home-seo-kicker">
              <span className="home-seo-kicker-dot" aria-hidden="true" />
              {kicker}
            </span>
          ) : null}

          {heading ? <h2 className="home-seo-title">{heading}</h2> : null}

          {normalizedOverview ? (
            <div
              className={`home-seo-overview ${
                !expanded ? "is-clamped" : ""
              }`}
              dangerouslySetInnerHTML={{ __html: normalizedOverview }}
            />
          ) : null}

          <div className="home-seo-actions">
            {ctaLabel && ctaHref ? (
              <a
                href={ctaHref}
                className="home-seo-cta-btn"
                onClick={(e) => {
                  if (ctaHref.startsWith("#")) {
                    e.preventDefault();
                    smoothScrollToTarget(ctaHref);
                  }
                }}
              >
                {ctaLabel} <FontAwesomeIcon icon={faArrowRight} />
              </a>
            ) : null}

            {hasExpandableBody ? (
              <button
                type="button"
                className="home-seo-toggle-btn"
                aria-expanded={expanded}
                aria-controls={drawerId}
                onClick={() =>
                  expanded ? startCollapse(false) : startExpand()
                }
              >
                <span>{expanded ? "Read Less" : "Read More"}</span>
                <span className="home-seo-chevron-badge" aria-hidden="true">
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className={`home-seo-chevron ${
                      expanded ? "is-rotated" : ""
                    }`}
                  />
                </span>
              </button>
            ) : null}
          </div>

          {hasExpandableBody ? (
            <div
              ref={collapseRef}
              id={drawerId}
              className={`home-seo-collapse ${expanded ? "is-expanded" : ""} ${
                phase === "opening" ? "is-opening" : ""
              } ${phase === "closing" ? "is-closing" : ""}`}
              aria-hidden={!expanded}
            >
              <div ref={innerRef} className="home-seo-collapse-inner">
                <div className="home-seo-body">
                  <div className="home-seo-block">
                    <div
                      className="home-seo-block-body"
                      dangerouslySetInnerHTML={{ __html: normalizedRest }}
                    />
                  </div>

                  {bottomCtaHeading ? (
                    <div className="home-seo-banner">
                      <h3 className="home-seo-subheading">
                        {bottomCtaHeading}
                      </h3>
                      {bottomCtaDescription ? (
                        <p>{bottomCtaDescription}</p>
                      ) : null}
                      {bottomCtaLabel && ctaHref ? (
                        <a
                          href={ctaHref}
                          className="home-seo-cta-btn"
                          onClick={(e) => {
                            if (ctaHref.startsWith("#")) {
                              e.preventDefault();
                              smoothScrollToTarget(ctaHref);
                            }
                          }}
                        >
                          {bottomCtaLabel}{" "}
                          <FontAwesomeIcon icon={faArrowRight} />
                        </a>
                      ) : null}
                    </div>
                  ) : null}

                  <div className="home-seo-bottom-toggle">
                    <button
                      type="button"
                      className="home-seo-toggle-btn is-bottom-btn"
                      onClick={() => startCollapse(true)}
                    >
                      <span>Read Less</span>
                      <span className="home-seo-chevron-badge" aria-hidden="true">
                        <FontAwesomeIcon icon={faChevronUp} />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
              <div
                ref={curtainRef}
                className="home-seo-curtain"
                aria-hidden="true"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
