import Link from "next/link";
import { getPagewithSection } from "@/services/pageSection";
import { tripsWithPackagecount } from "@/services/tripsApi";
import UpcomingTripMain from "@/components/UpcomingTripSection/UpcomingTripMain";
import GroupTripsSeoSection from "@/components/HomeSeoSection/GroupTripsSeoSection";
import SeoFaqSection from "@/components/HomeSeoSection/SeoFaqSection";
import {
  UPCOMING_TRIPS_META_DESCRIPTION,
  UPCOMING_TRIPS_META_TITLE,
  UPCOMING_TRIPS_SEO_DEFAULT,
} from "@/data/upcomingTripsSeoData";
import { canonicalUrl } from "@/utils/siteUrl";

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function getUpcomingData() {
  try {
    const data = await getPagewithSection(4);
    return { data, error: null };
  } catch (err) {
    console.error("Failed to fetch upcoming page data:", err);
    return { data: null, error: "Failed to load content" };
  }
}

export async function generateMetadata() {
  const { data } = await getUpcomingData();
  const title = data?.meta_title || UPCOMING_TRIPS_META_TITLE;
  const description = data?.meta_description || UPCOMING_TRIPS_META_DESCRIPTION;

  return {
    title,
    description,
    keywords: data?.meta_keywords || description,
    alternates: {
      canonical: canonicalUrl("trips/upcoming-trips/all"),
    },
    openGraph: {
      type: "website",
      url: canonicalUrl("trips/upcoming-trips/all"),
      title,
      description,
      keywords: data?.meta_keywords || description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function UpcomingTrips() {
  const [mainpage, tripsWithcount] = await Promise.all([
    getPagewithSection(4),
    tripsWithPackagecount(),
  ]);

  const sections = Array.isArray(mainpage?.sections) ? mainpage.sections : [];
  const heroSection =
    sections.find((s) => s?.section_key === "hero") || sections[0] || null;
  const seoSection =
    sections.find((s) => s?.section_key === "upcoming_trips_seo") || null;

  const heroImage = heroSection?.section?.[0]?.data?.image;
  const heroTitle = heroSection?.section?.[1]?.data?.Text || "Upcoming Trips";
  const heroBgUrl = heroImage
    ? /^https?:\/\//i.test(heroImage)
      ? heroImage
      : `${process.env.NEXT_PUBLIC_MEDIA_PATH || ""}${heroImage}`
    : "/img/hero/hero_bg_1_1.jpg";

  return (
    <>
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: `url('${heroBgUrl}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">{heroTitle}</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>{heroTitle}</li>
            </ul>
          </div>
        </div>
      </div>

      <GroupTripsSeoSection
        initialSection={seoSection}
        pageId={4}
        sectionKey="upcoming_trips_seo"
        defaultData={UPCOMING_TRIPS_SEO_DEFAULT}
        sectionId="upcoming-trips-from-delhi"
        compactOverviewLines={true}
        showInlineFaqs={false}
        extraClassName="is-upcoming-top"
      />

      <div
        id="upcoming-trips-cards"
        className="container th-container space"
        style={{ paddingTop: "24px", paddingBottom: "36px" }}
      >
        <UpcomingTripMain tripsWithcount={tripsWithcount} />
      </div>

      <SeoFaqSection
        initialSection={seoSection}
        pageId={4}
        sectionKey="upcoming_trips_seo"
        defaultData={UPCOMING_TRIPS_SEO_DEFAULT}
        sectionId="upcoming-trips-faqs"
      />
    </>
  );
}


