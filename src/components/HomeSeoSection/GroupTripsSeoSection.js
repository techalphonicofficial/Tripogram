"use client";

import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faChevronDown,
  faChevronUp,
} from "@fortawesome/free-solid-svg-icons";
import { getPagewithSection } from "@/services/pageSection";
import "./GroupTripsSeoSection.css";

const DEFAULT_SEO_DATA = {
  is_visible: true,
  kicker: "Tripogram Club",
  title: "Group Trips from Delhi – Explore More with Tripogram Club",
  overview:
    "Discover budget-friendly weekend trips from Delhi, Himalayan adventures, and unforgettable group trips from Delhi with like-minded travellers. Choose your destination and travel beyond the ordinary. We provide affordable, safe, and expertly planned group tour packages across multiple locations in India.",
  cta_tagline: "Explore Upcoming Trips - Find Your Next Adventure",
  cta_button_label: "Book Now!",
  cta_button_link: "/trips/upcoming-trips/all/",
  read_more_label: "Read More",
  read_less_label: "Read Less",
  content_blocks: [
    {
      heading: "Upcoming Group Trips from Delhi",
      body: "<p>Planning your next escape? Our upcoming group trips from Delhi show live departure dates, prices and seat availability in one place. Pick a date that suits your calendar, check how many seats are left and book in minutes. New group trips from Delhi are added regularly as fixed departure tours, so there is always another weekend or holiday to look forward to.</p>",
    },
    {
      heading: "Explore Our Most Popular Travel Experiences",
      body: '<p>Tripogram Club is a <a href="/about/">travel community in Delhi</a> that turns busy calendars into real journeys. Our group tour packages from Delhi cover short weekend breaks, mountain getaways, backpacking trips and long Himalayan expeditions. Every one of our group trips from Delhi is planned, led by a trip captain, and designed so you can simply show up and enjoy the road.</p><ul><li><a href="/trips/weekend-trips/">Weekend Trips from Delhi</a>: Quick escapes for Friday-night departures</li><li><strong>Himachal Group Tours from Delhi:</strong> Valleys, villages and mountain cafes</li><li><strong>Solo &amp; Stranger Group Trips:</strong> Travel alone, return with friends</li><li><strong>Spiti Valley Tour Packages:</strong> High-altitude desert landscapes</li><li><strong>Leh Ladakh Group Tours:</strong> Passes, lakes and monasteries</li><li><strong>Leh Ladakh Bike Trips:</strong> A classic ride for motorcycle lovers</li><li><strong>Trekking &amp; Adventure Trips:</strong> Trails for every fitness level</li><li><strong>Christmas &amp; New Year Trips:</strong> Celebrate the season in the hills</li></ul>',
    },
    {
      heading: "Budget-Friendly Weekend Trips from Delhi",
      body: '<p>You do not need a long leave application or a big budget to travel. Our budget weekend trips from Delhi are built for people who want maximum experience at a fair price. Each package covers transport, stay and planned activities, so there are no surprise costs on the way. Share rooms with fellow travellers, split the fun and keep your wallet happy.</p><p>Whether you want river camping, a short trek or a quiet village stay, our <a href="/trips/weekend-trips/">weekend trips from Delhi</a> leave on Friday evening and bring you back before Monday morning. These affordable holidays are perfect for a quick reset, and each departure is a ready-made group trip from Delhi where you will never feel like an outsider.</p>',
    },
    {
      heading: "Explore Himachal with Our Group Tours",
      body: '<p>Himachal Pradesh is the heart of our group trips from Delhi, and our Himachal group tour from Delhi lets you see its best corners without planning a single detail.</p><ul><li><strong>Jibhi:</strong> Wooden cottages, forest walks and waterfalls make Jibhi a calm favourite. Our <a href="/jibhi-tirthan-valley/">Jibhi trip from Delhi</a> is ideal for slow mornings and cosy evenings with your group.</li><li><strong>Tirthan Valley:</strong> Crystal-clear river, pine forests and trails toward the Great Himalayan National Park. A Tirthan Valley trip from Delhi suits nature lovers who want peace over crowds.</li><li><strong>Manali:</strong> Snow-capped views, cafes and adventure sports in one destination. Our <a href="/manali-sissu/">Manali group trip from Delhi</a> combines sightseeing with shared evenings by the bonfire.</li><li><strong>Kasol:</strong> Riverside cafes, Parvati Valley views and easy treks. A Kasol trip from Delhi is a favourite among backpackers and friend groups.</li><li><strong>McLeodganj:</strong> Tibetan culture, mountain cafes and Triund trails make McLeodganj a lively addition to any Himachal group tour.</li></ul>',
    },
    {
      heading: "Himalayan Road Trips and Adventures",
      body: '<p>If the mountains keep calling, step beyond weekend getaways with longer group trips from Delhi. Our high-altitude journeys are built for travellers who want long roads, thin air and big stories.</p><p>Our <a href="/trips/spiti-valley-group-tour/">Spiti Valley tour package from Delhi</a> takes you through ancient monasteries, cold-desert villages and dramatic landscapes that feel like another planet. It is a journey for people who love silence, stargazing and scenery that stays with you.</p><p>Our <a href="/trips/leh-ladakh-group-tour-packages/">Ladakh tour package from Delhi</a> covers Leh, Nubra Valley and Pangong Lake with an experienced captain and a comfortable pace for acclimatisation. If you would rather ride, the Leh Ladakh bike trip package offers a classic motorcycle expedition with a support plan and a riding group, so you can focus on the road ahead.</p>',
    },
    {
      heading: "No Travel Partner? Join Our Group Trips",
      body: "<p>Waiting for friends to match your leave dates is the biggest reason good group trips from Delhi never happen. That is why stranger group trips from Delhi are at the centre of what we do. You book your seat, join a scheduled departure and meet your fellow travellers at the start point. By the second day, strangers are sharing playlists, snacks and stories.</p><p>Our group trips for solo travellers from Delhi are open to anyone comfortable travelling with a group, whether it is your first trip or your fifteenth. You can book a single seat, share accommodation with travellers of the same gender and rely on a trip captain who coordinates the group and supports you from departure to drop-off. Solo does not mean alone on a Tripogram trip.</p>",
    },
    {
      heading: "Group Trips for Every Kind of Traveller",
      body: "<ul><li><strong>Stranger Group Trips from Delhi:</strong> Meet new people, join scheduled departures and share travel experiences with fellow group members. Most travellers arrive as strangers and leave as friends. See how stranger departures work.</li><li><strong>Group Trips for Solo Travellers:</strong> Book a single seat, share accommodation and travel with the group coordinated by your trip captain. Support is available from booking to return. Browse solo traveller departures.</li><li><strong>Weekend Trips for Friends:</strong> Bring your gang and book together. Weekend trips for friends include adventure activities, shared stays and affordable itineraries, with easy group booking for the whole crew.</li><li><strong>Group Trips for Working Professionals:</strong> Short on leave? Group trips for working professionals depart on Friday evenings, require minimal time off and return at planned times so you are ready for Monday.</li></ul>",
    },
    {
      heading: "Why Travel with Tripogram Club?",
      body: "<p>Choosing a travel partner is about trust. Here is what you can expect when you join our group trips from Delhi:</p><ul><li><strong>Trip captains on every departure:</strong> A dedicated leader who looks after the schedule, the group and the little things. Meet our trip captains.</li><li><strong>Fixed departure tours:</strong> Confirmed dates, clear itineraries and no endless back-and-forth planning.</li><li><strong>Transparent pricing:</strong> You know what is included before you pay.</li><li><strong>Like-minded community:</strong> A Delhi travel community made up of working professionals, students, solo travellers and friend groups. Learn more about us.</li><li><strong>Safety and support:</strong> Planned stays, vetted routes and help available throughout the journey.</li><li><strong>Affordable holidays:</strong> Well-planned trips that respect your budget without cutting the experience.</li></ul><p>From weekend breaks to long Himalayan expeditions, our group trips from Delhi are built around real traveller needs.</p>",
    },
    {
      heading: "Why Choose Group Trips from Delhi Over Solo Planning?",
      body: "<p>Planning alone means hours of research, bookings and coordination. Group trips from Delhi remove that burden. You pay a clear price, split transport costs with others and travel with a trip captain who knows the route. Compared with a private holiday, group trips from Delhi are cheaper, safer and far more social. They also suit women travellers, first-timers and anyone short on time. If you want hassle-free travel, group trips from Delhi are the smartest way to explore the hills.</p>",
    },
    {
      heading: "What to Expect on Our Group Trips from Delhi",
      body: "<p>Every one of our group trips from Delhi follows a simple rhythm. You meet at a fixed point, travel together, and spend your days exploring instead of worrying. Our group trips from Delhi include planned stays, local experiences and free time to wander on your own. Beginners feel at home because group trips from Delhi with Tripogram Club are paced for comfort, not a rush. Seasoned backpackers enjoy them for the people, the routes and the unplanned moments. Whatever your style, group trips from Delhi work best when the planning is shared and the memories are too.</p>",
    },
    {
      heading: "How to Join Your Next Group Trip",
      body: "<p>Booking a group trip from Delhi with Tripogram Club takes four simple steps:</p><ol><li><strong>Choose your trip:</strong> Browse upcoming departures and pick a destination and date.</li><li><strong>Reserve your seat:</strong> pay the booking amount to confirm your spot.</li><li><strong>Get trip details:</strong> receive the itinerary, packing list and meeting point.</li><li><strong>Meet your group and go:</strong> join your trip captain and fellow travellers at departure.</li></ol>",
    },
    {
      heading: "Real Experiences from Our Travel Community",
      body: "<p>Nothing explains a trip better than the people who took it. Read honest reviews, browse photographs and watch stories from travellers who joined our group trips from Delhi. Their experiences show what a Tripogram journey really feels like, from first hello to last goodbye.</p>",
    },
    {
      heading: "Travel Guides and Weekend Inspiration",
      body: "<p>Still deciding? Our travel guides cover the best weekend trips from Delhi, packing tips, budget planning and destination ideas for Himachal, Spiti and Ladakh. Read a guide, shortlist a place and pick your group trip from Delhi.</p>",
    },
  ],
  banner_heading: "Plan Your Next Group Adventure",
  banner_description:
    "Your next story is only a booking away. Join one of our group trips from Delhi, meet your people and travel more than you ever planned. Explore upcoming trips today and take the first step toward your next adventure.",
  banner_button_label: "Explore Upcoming Trips",
  banner_button_link: "/trips/upcoming-trips/all/",
  faq_heading: "Frequently Asked Questions",
  faqs: [
    {
      question: "1. What are the best group trips from Delhi for a weekend?",
      answer:
        "The most popular group trips from Delhi for a weekend include Jibhi, Kasol, Tirthan Valley and Manali. These destinations offer scenic stays, light adventure and easy Friday-night departures. Explore all weekend departures.",
    },
    {
      question: "2. Can I join a Tripogram group trip as a solo traveller?",
      answer:
        "Yes. Our group trips for solo travellers from Delhi allow single bookings. You share accommodation with fellow travellers and are supported by a trip captain throughout.",
    },
    {
      question: "3. How much do budget weekend trips from Delhi cost?",
      answer:
        "Prices of group trips from Delhi depend on the destination, season and stay type. Our budget weekend trips from Delhi list the full price on each trip page, along with what is included.",
    },
    {
      question: "4. How do stranger group trips from Delhi work?",
      answer:
        "You book a seat on a scheduled departure and meet fellow travellers at the start point. Your trip captain coordinates the journey, activities and group plans. Read more about stranger group trips from Delhi.",
    },
    {
      question: "5. Which Himachal group tours can I book from Delhi?",
      answer:
        "You can choose a Jibhi trip, Tirthan Valley trip, Kasol trip or Manali group trip from Delhi, along with other Himachal group tours, depending on current departures.",
    },
    {
      question: "6. Are weekend group trips suitable for working professionals?",
      answer:
        "Yes. Group trips for working professionals depart on Friday evenings and return at planned times, so you need minimal leave and can resume work on Monday.",
    },
    {
      question: "7. Can I book a weekend trip with my group of friends?",
      answer:
        "Absolutely. Weekend trips for friends can be booked together, with shared stays, activities and group booking support for the whole crew.",
    },
    {
      question: "8. Does Tripogram Club organise Spiti and Leh Ladakh group tours?",
      answer:
        "Yes. We offer a Spiti Valley tour package from Delhi and a Ladakh tour package from Delhi, including a Leh Ladakh bike trip package. Check the trip pages for live dates.",
    },
    {
      question: "9. What is included in a group trip package?",
      answer:
        "Inclusions in our group trips from Delhi vary by trip but usually cover transport, stay, planned activities and a trip captain. Each trip page lists exactly what is and is not included. See all group tour packages from Delhi.",
    },
    {
      question: "10. Is it safe to travel with strangers?",
      answer:
        "Our group tour packages from Delhi are led by trip captains, use planned stays and follow set itineraries. Travellers share rooms with the same gender, and support is available throughout.",
    },
    {
      question: "11. What is the cancellation and refund policy?",
      answer:
        "Cancellation terms for group trips from Delhi depend on how close the departure date is. The cancellation policy is shown on each trip page before you pay, so you can book with clarity.",
    },
    {
      question: "12. How do I book my next group trip from Delhi?",
      answer:
        "Browse upcoming departures, choose a destination, reserve your seat with the booking amount, and receive your itinerary. It takes only a few minutes.",
    },
  ],
};

function toRelativeHref(url, fallback = "/trips/upcoming-trips/all/") {
  if (!url || typeof url !== "string") return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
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

function normalizeRichHtml(html) {
  if (!html || typeof html !== "string") return "";
  return html.replace(
    /href=(["'])https?:\/\/(?:www\.)?tripogram(?:club)?\.com([^"']*)\1/gi,
    (_, quote, path) => `href=${quote}${path || "/"}${quote}`
  );
}

function parseSeoSectionData(sectionRecord) {
  if (!sectionRecord) return DEFAULT_SEO_DATA;

  let blocks = sectionRecord.section;
  if (typeof blocks === "string") {
    try {
      blocks = JSON.parse(blocks);
    } catch {
      return DEFAULT_SEO_DATA;
    }
  }

  if (!Array.isArray(blocks) || blocks.length === 0) {
    return DEFAULT_SEO_DATA;
  }

  const seoBlock = blocks.find((item) => item?.type === "seo_section")?.data;
  if (!seoBlock || typeof seoBlock !== "object") {
    return DEFAULT_SEO_DATA;
  }

  return {
    ...DEFAULT_SEO_DATA,
    ...seoBlock,
    content_blocks: Array.isArray(seoBlock.content_blocks)
      ? seoBlock.content_blocks
      : DEFAULT_SEO_DATA.content_blocks,
    faqs: Array.isArray(seoBlock.faqs) ? seoBlock.faqs : DEFAULT_SEO_DATA.faqs,
  };
}

export default function GroupTripsSeoSection({ initialSection = null }) {
  const [sectionRecord, setSectionRecord] = useState(initialSection);
  const [phase, setPhase] = useState("closed"); // "closed" | "opening" | "open" | "closing"
  const [settled, setSettled] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  useEffect(() => {
    if (initialSection) {
      setSectionRecord(initialSection);
    }
  }, [initialSection]);

  useEffect(() => {
    let active = true;
    getPagewithSection(1, "group_trips_seo")
      .then((res) => {
        if (active && res) {
          setSectionRecord(res);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const seoData = useMemo(
    () => parseSeoSectionData(sectionRecord),
    [sectionRecord]
  );

  const handleFaqToggle = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const sectionRef = useRef(null);
  const collapseRef = useRef(null);
  const innerRef = useRef(null);
  const curtainRef = useRef(null);
  const rafRef = useRef(null);
  const settleTimerRef = useRef(null);
  const savedScrollBehaviorRef = useRef(null);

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
      setOpenFaqIndex(null);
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
      // Bypass Bootstrap / globals.css `scroll-behavior: smooth` so rAF stays locked at 60/120fps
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

      // Keep content gracefully visible during most of the fold so no empty white box appears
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
        setOpenFaqIndex(null);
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

  const handleToggle = () => {
    if (expanded) {
      startCollapse(false);
    } else {
      startExpand();
    }
  };

  const handleCollapseBottom = () => {
    startCollapse(true);
  };

  if (
    seoData.is_visible === false ||
    seoData.is_visible === 0 ||
    seoData.is_visible === "0"
  ) {
    return null;
  }

  const readMoreLabel = seoData.read_more_label || "Read More";
  const readLessLabel = seoData.read_less_label || "Read Less";
  const contentBlocks = Array.isArray(seoData.content_blocks)
    ? seoData.content_blocks
    : [];
  const faqs = Array.isArray(seoData.faqs) ? seoData.faqs : [];
  const hasBanner =
    seoData.banner_heading ||
    seoData.banner_description ||
    seoData.banner_button_label;

  return (
    <section
      ref={sectionRef}
      className="home-seo-section"
      id="group-trips-from-delhi"
      aria-labelledby="group-trips-from-delhi-heading"
    >
      <div className="container">
        <div
          className={`home-seo-card ${expanded ? "is-expanded" : ""} ${
            isAnimating ? "is-animating" : ""
          } ${settled ? "is-settled" : ""}`}
        >
          {seoData.kicker ? (
            <span className="home-seo-kicker">
              <span className="home-seo-kicker-dot" aria-hidden="true" />
              {seoData.kicker}
            </span>
          ) : null}

          <h2 id="group-trips-from-delhi-heading" className="home-seo-title">
            {seoData.title}
          </h2>

          {seoData.overview ? (
            <p className="home-seo-overview">{seoData.overview}</p>
          ) : null}

          {seoData.cta_tagline ? (
            <p className="home-seo-cta-tagline">{seoData.cta_tagline}</p>
          ) : null}

          <div className="home-seo-actions">
            {seoData.cta_button_label ? (
              <Link
                href={toRelativeHref(seoData.cta_button_link)}
                className="home-seo-cta-btn"
              >
                {seoData.cta_button_label} <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            ) : null}
            <button
              type="button"
              className="home-seo-toggle-btn"
              aria-expanded={expanded}
              aria-controls="home-seo-full-content"
              onClick={handleToggle}
            >
              <span>{expanded ? readLessLabel : readMoreLabel}</span>
              <span className="home-seo-chevron-badge" aria-hidden="true">
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`home-seo-chevron ${expanded ? "is-rotated" : ""}`}
                />
              </span>
            </button>
          </div>

          <div
            ref={collapseRef}
            id="home-seo-full-content"
            className={`home-seo-collapse ${expanded ? "is-expanded" : ""} ${
              phase === "opening" ? "is-opening" : ""
            } ${phase === "closing" ? "is-closing" : ""}`}
            aria-hidden={!expanded}
          >
            <div ref={innerRef} className="home-seo-collapse-inner">
              <div className="home-seo-body">
                {contentBlocks.map((block, idx) => (
                  <div
                    className="home-seo-block"
                    key={`${idx}-${block?.heading || "block"}`}
                  >
                    {block?.heading ? (
                      <h3 className="home-seo-subheading">{block.heading}</h3>
                    ) : null}
                    {block?.body ? (
                      <div
                        className="home-seo-block-body"
                        dangerouslySetInnerHTML={{
                          __html: normalizeRichHtml(block.body),
                        }}
                      />
                    ) : null}
                  </div>
                ))}

                {hasBanner ? (
                  <div className="home-seo-banner">
                    {seoData.banner_heading ? (
                      <h3 className="home-seo-subheading">
                        {seoData.banner_heading}
                      </h3>
                    ) : null}
                    {seoData.banner_description ? (
                      <p>{seoData.banner_description}</p>
                    ) : null}
                    {seoData.banner_button_label ? (
                      <Link
                        href={toRelativeHref(seoData.banner_button_link)}
                        className="home-seo-cta-btn"
                      >
                        {seoData.banner_button_label}{" "}
                        <FontAwesomeIcon icon={faArrowRight} />
                      </Link>
                    ) : null}
                  </div>
                ) : null}

                {faqs.length > 0 ? (
                  <div className="home-seo-block">
                    <h3 className="home-seo-subheading">
                      {seoData.faq_heading || "Frequently Asked Questions"}
                    </h3>
                    <div className="home-seo-faq-grid">
                      {faqs.map((faq, idx) => {
                        const questionText = faq?.question || faq?.q || "";
                        const answerText = faq?.answer || faq?.a || "";
                        const isFaqOpen = openFaqIndex === idx;
                        const answerId = `home-seo-faq-answer-${idx}`;
                        return (
                          <div
                            className={`home-seo-faq-item ${
                              isFaqOpen ? "is-open" : ""
                            }`}
                            key={`${idx}-${questionText}`}
                          >
                            <h4 className="home-seo-faq-heading">
                              <button
                                type="button"
                                className="home-seo-faq-trigger"
                                aria-expanded={isFaqOpen}
                                aria-controls={answerId}
                                onClick={() => handleFaqToggle(idx)}
                              >
                                <span className="home-seo-faq-question">
                                  {questionText}
                                </span>
                                <span className="home-seo-faq-pill">
                                  <span>
                                    {isFaqOpen ? readLessLabel : readMoreLabel}
                                  </span>
                                  <FontAwesomeIcon
                                    icon={faChevronDown}
                                    className={`home-seo-faq-chevron ${
                                      isFaqOpen ? "is-rotated" : ""
                                    }`}
                                  />
                                </span>
                              </button>
                            </h4>
                            <div
                              id={answerId}
                              className={`home-seo-faq-answer ${
                                isFaqOpen ? "is-open" : ""
                              }`}
                              aria-hidden={!isFaqOpen}
                            >
                              <div className="home-seo-faq-answer-inner">
                                <p>{answerText}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                <div className="home-seo-bottom-toggle">
                  <button
                    type="button"
                    className="home-seo-toggle-btn is-bottom-btn"
                    onClick={handleCollapseBottom}
                  >
                    <span>{readLessLabel}</span>
                    <span className="home-seo-chevron-badge" aria-hidden="true">
                      <FontAwesomeIcon icon={faChevronUp} />
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div ref={curtainRef} className="home-seo-curtain" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
