"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faPhone, faTags } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import HeaderMob from "./HeaderMob";
import Popup from "../HelpingCompnents/Popup";
import { companyInfo } from "@/constants/companyInfo";
import { getPagewithSection } from "@/services/pageSection";
import { tripsWithPackagecount } from "@/services/tripsApi";
import { getOffersHero } from "@/services/offersApi";

export default function HeaderClient({
  mainpage: initialMainpage = null,
  tripsWithcount: initialTripsWithcount = [],
  popup: initialPopup = null,
}) {
  const [mainpage, setMainpage] = useState(initialMainpage);
  const [tripsWithcount, setTripsWithcount] = useState(initialTripsWithcount);
  const [popup, setPopup] = useState(initialPopup);
  const [offersHero, setOffersHero] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const needsMainpage = !initialMainpage;
    const needsTrips = !Array.isArray(initialTripsWithcount) || initialTripsWithcount.length === 0;

    Promise.allSettled([
      needsMainpage ? getPagewithSection(6) : Promise.resolve(initialMainpage),
      needsTrips ? tripsWithPackagecount() : Promise.resolve(initialTripsWithcount),
      getOffersHero(),
    ]).then(([mainResult, tripsResult, offersHeroResult]) => {
      if (!isMounted) return;

      if (needsMainpage && mainResult.status === "fulfilled" && mainResult.value) {
        setMainpage(mainResult.value);
      }

      if (needsTrips && tripsResult.status === "fulfilled" && Array.isArray(tripsResult.value)) {
        setTripsWithcount(tripsResult.value);
      }

      if (offersHeroResult.status === "fulfilled" && offersHeroResult.value) {
        setOffersHero(offersHeroResult.value);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [initialMainpage, initialTripsWithcount]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logo = companyInfo.logo;
  const phone = companyInfo.phone;
  const email = companyInfo.email;
  const topTrips = mainpage?.sections?.find(s => s.section_key === "top_header")?.section?.find(item => item.type === "menu")?.data?.trip_items || [];
  const menuTrips = mainpage?.sections?.find(s => s.section_key === "header")?.section?.find(item => item.type === "menu")?.data?.trip_items || [];

  return (
    <>
      <header className={`th-header header-layout1 ${scrolled ? "scrolled" : ""}`}>
        <div className="header-top d-none d-lg-block" data-weblogo={companyInfo.icon}>
          <div className="container th-container">
            <div className="row justify-content-between align-items-center">
              <div className="col-auto">
                <ul className="header-links d-flex align-items-center m-0 p-0">
                  <li>
                    <FontAwesomeIcon icon={faPhone} />{" "}
                    <Link href={companyInfo.phoneHref}>{phone}</Link>
                  </li>
                  <li>
                    <FontAwesomeIcon icon={faEnvelope} />{" "}
                    <Link href={companyInfo.emailHref}>{email}</Link>
                  </li>
                </ul>
              </div>

              <div className="col-auto">
                <ul className="header-links d-flex align-items-center m-0 p-0">
                  {topTrips.map((item, i) => (
                    <li key={i}>
                      <Link href={`/trips/${item.slug}`}>{item.heading}</Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/contact">Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky-wrapper">
          <div className="menu-area">
            <div className="container th-container">
              <div className="d-flex align-items-center justify-content-between header-main-row position-relative">
                {/* Logo - Left Aligned with balanced desktop spacing */}
                <div className="logo-custom-margin flex-shrink-0">
                  <Link href="/">
                    {logo && (
                      <Image
                        src={logo}
                        alt="Tripogram"
                        width={135}
                        height={60}
                        priority
                        style={{ objectFit: "contain", margin: "8px 0" }}
                      />
                    )}
                  </Link>
                </div>

                {/* Responsive Flex Navigation for Desktop (equal spacing on left of logo, between logo & nav, and right) */}
                <div className="d-none d-xl-flex align-items-center justify-content-center min-w-0 header-nav-wrap">
                  <nav className="main-menu header-desktop-nav">
                    <ul className="grid-nav-list m-0 p-0">
                      {menuTrips.map((item, i) => (
                        <li key={i}>
                          <Link href={`/trips/${item.slug}`} style={{ whiteSpace: 'nowrap' }}>{item.heading}</Link>
                        </li>
                      ))}

                      {(() => {
                        const weekendTripItem = tripsWithcount.find(item => item.heading.toLowerCase().includes("weekend"));
                        const domesticTripsFiltered = tripsWithcount.filter(item => !item.heading.toLowerCase().includes("weekend"));
                        return (
                          <>
                            <li>
                              <Link href="/trips/upcoming-trips/all" style={{ whiteSpace: 'nowrap' }}>Upcoming Trips</Link>
                            </li>

                            <li className="menu-item-has-children">
                              <span style={{ whiteSpace: 'nowrap' }}>Domestic Trips</span>
                              <ul className="sub-menu">
                                {domesticTripsFiltered.map((item) => (
                                  <li key={item.id}>
                                    <Link href={`/trips/${item.slug}`}>{item.heading}</Link>
                                  </li>
                                ))}
                              </ul>
                            </li>

                            {weekendTripItem && (
                              <li>
                                <Link href={`/trips/${weekendTripItem.slug}`} style={{ whiteSpace: 'nowrap' }}>{weekendTripItem.heading}</Link>
                              </li>
                            )}
                          </>
                        );
                      })()}

                      <li>
                        <Link href="/blog">Blogs</Link>
                      </li>
                      <li>
                        <Link href="/careers">Careers</Link>
                      </li>
                      {Boolean(offersHero && offersHero.website_visible !== false && offersHero.is_visible !== false && offersHero.navbar_text) && (
                        <li>
                          <Link href="/offers" className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-pill px-3 py-1 shadow-sm position-relative ms-2" style={{ fontSize: "14px", fontWeight: "600", transition: "all 0.3s ease", border: "1px solid rgba(255,255,255,0.2)", whiteSpace: 'nowrap' }}>
                            <FontAwesomeIcon icon={faTags} className="me-2" style={{ fontSize: "12px" }} />
                            {offersHero.navbar_text}
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-light" style={{ fontSize: '9px', padding: '3px 6px' }}>
                              NEW
                            </span>
                          </Link>
                        </li>
                      )}
                    </ul>
                  </nav>
                </div>

                {/* Mobile Menu Toggle - Right aligned */}
                <div className="d-xl-none ms-auto flex-shrink-0">
                  <button
                    className="th-menu-toggle"
                    onClick={() => setMenuOpen(true)}
                    type="button"
                    aria-label="Open menu"
                  >
                    <FontAwesomeIcon icon={faBars} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <HeaderMob
        mainpage={mainpage}
        tripsWithcount={tripsWithcount}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        offersVisible={Boolean(offersHero && offersHero.website_visible !== false && offersHero.is_visible !== false && offersHero.navbar_text)}
        offersNavText={offersHero?.navbar_text || ""}
      />

      {/* <Popup initialPopup={popup} /> Disabled in favor of LeadPopup */}
    </>
  );
}
