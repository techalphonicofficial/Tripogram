import AvailableTrips from "@/components/TripDetail/AvailableTrips";
import SeoFaqSection from "@/components/HomeSeoSection/SeoFaqSection";
import TripContent from "@/components/Trips/TripContent";
import { getFaqSchema, getPageFaqs } from "@/data/pageFaqData";
import { singleTrips, tripsWithPackagecount } from "@/services/tripsApi";
import { allPackage } from "@/services/packageApi";
import { canonicalUrl } from "@/utils/siteUrl";
import Link from "next/link";
// import TripContent from "@/components/TripContent"; // import client component

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const dynamicParams = true;

const fallbackTripSlugs = [
  "weekend-trips",
  "weekend-trips-from-delhi",
  "spiti-valley",
  "backpacking-trips",
  "himalayan-trekking-trips",
  "treks-trails",
  "Best-char-dham-Packages",
  "xmas-new-year-trips-from-delhi",
  "holi-special-trip-from-delhi",
];

const TRIP_PAGE_CONFIG = {
  "weekend-trips": {
    ctaLabel: "Check Weekend Trip Dates",
    bottomCtaHeading: "Book Your Weekend Escape",
    bottomCtaDescription:
      "Pick a weekend departure below, compare dates and room-sharing options, and reserve your seat online in minutes.",
    bottomCtaLabel: "Check Weekend Trip Dates",
    faqHeading: "Weekend Trips from Delhi – Frequently Asked Questions",
  },
  "backpacking-trips": {
    ctaLabel: "Explore Backpacking Trips",
    bottomCtaHeading: "View Upcoming Backpacking Batches",
    bottomCtaDescription:
      "Compare live route dates, shared stays, and itineraries across our backpacking departures below, or reach out to customise your route.",
    bottomCtaLabel: "View Upcoming Backpacking Batches",
    faqHeading: "Backpacking Trips in India – Frequently Asked Questions",
  },
  "himalayan-trekking-trips": {
    ctaLabel: "Explore Trekking Trips",
    bottomCtaHeading: "Check Trek Dates and Book Your Seat",
    bottomCtaDescription:
      "Compare beginner and moderate Himalayan trails below, check departure dates, and reserve your trek seat online with Tripogram Club.",
    bottomCtaLabel: "Check Trek Dates and Book Your Seat",
    faqHeading: "Himalayan Trekking Trips – Frequently Asked Questions",
  },
};

const getTrips = async (slug) => {
  return await singleTrips(slug);
};

export async function generateStaticParams() {
  try {
    const trips = await tripsWithPackagecount();
    const apiSlugs = (Array.isArray(trips) ? trips : [])
      .map((trip) => trip?.slug)
      .filter(Boolean);

    return Array.from(new Set([...apiSlugs, ...fallbackTripSlugs]))
      .map((slug) => ({ slug }));
  } catch (error) {
    console.error("Failed to generate trip static params:", error);
    return fallbackTripSlugs.map((slug) => ({ slug }));
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const trips = await getTrips(slug);
  return {
    title: trips.trip.meta_title,
    description: trips.trip.meta_description,
    // keywords: trips.trip.meta_description,
    keywords: trips.trip.meta_keywords,
    // meta_schema is rendered as JSON-LD in the page body below.
    alternates: {
      canonical: canonicalUrl(`trips/${slug}`),
    },
    openGraph: {
      type: "website",
      url: canonicalUrl(`trips/${slug}`),
      title: trips.trip.meta_title,
      description: trips.trip.meta_description,
      images: [{ url: trips.trip.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: trips.trip.meta_title,
      description: trips.trip.meta_description,
      images: [trips.trip.thumbnail],
    },
  };
}

export default async function Trips({ params }) {
  const { slug } = await params;
  const trips = await getTrips(slug);
  const fetchedPackages = await allPackage(slug);
  const packagesList = Array.isArray(fetchedPackages)
    ? fetchedPackages
    : Array.isArray(fetchedPackages?.data)
    ? fetchedPackages.data
    : Array.isArray(trips?.packages)
    ? trips.packages
    : [];
  const faqs = getPageFaqs("trip", slug, trips.trip.faq);
  const fallbackFaqSchema = getFaqSchema(faqs);
  const pageSchema = trips.trip.meta_schema || fallbackFaqSchema;
  const pageConfig = TRIP_PAGE_CONFIG[slug] || {
    ctaLabel: "Explore Available Trips",
    bottomCtaHeading: "",
    bottomCtaDescription: "",
    bottomCtaLabel: "",
    faqHeading: "Frequently Asked Questions",
  };

  return (
    <>
      {pageSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              typeof pageSchema === "string"
                ? pageSchema
                : JSON.stringify(pageSchema),
          }}
        />
      )}

      {/* Breadcrumb */}
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: `url('${trips.trip.banner}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">{trips.trip.heading}</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>{trips.trip.heading}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* About Trip with toggle */}
      <TripContent
        content={trips.trip.content}
        ctaLabel={pageConfig.ctaLabel}
        ctaHref="#service-sec"
        bottomCtaHeading={pageConfig.bottomCtaHeading}
        bottomCtaDescription={pageConfig.bottomCtaDescription}
        bottomCtaLabel={pageConfig.bottomCtaLabel}
        sectionId={`trip-${slug}-overview`}
      />

      {/* Trips Section */}
      {packagesList.length > 0 && (
        <section
          className="tour-area position-relative bg-top-center overflow-hidden"
          id="service-sec"
        >
          <div className="slider-area tour-slider">
            <div className="container th-container my-5">
              <h2 className="fw-bold mb-4 text-center">Available Trips</h2>
              <AvailableTrips trips={packagesList} />
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <SeoFaqSection
          faqsProp={faqs}
          faqHeading={pageConfig.faqHeading}
          sectionId={`trip-${slug}-faqs`}
          emitSchema={false}
        />
      )}
    </>
  );
}
