// import styles from "./page.module.css";
import Hero from "@/components/Hero/Hero";
import TourCategories from "@/components/TourCategories/TourCategories";
import PopularDestination from "@/components/PopularDestination/PopularDestination";
import TestimonialSection from "@/components/TestimonialSection/TestimonialSection";
import BlogSection from "@/components/BlogSection/BlogSection";
import PopularTour from "@/components/PopularTour/PopularTour";
import WhyUs from "@/components/WhyChooseUs/WhyUs";
import PartnershipSection from "@/components/PartnershipSection/PartnershipSection";
import AdvertisementSectionCard from "@/components/AdvertisementSection/AdvertisementSectionCard";
import { getPagewithSection } from "@/services/pageSection";
import { canonicalUrl } from "@/utils/siteUrl";




import { cache } from "react";

const OLD_HOME_META_TITLE = "Tripogram Club | Group Tours & Weekend Trips from Delhi";
const OLD_HOME_META_DESCRIPTION =
  "Explore group tour packages from Delhi with Tripogram Club. Book Himalayan treks, weekend getaways, Char Dham Yatra and custom holidays across India today.";

const HOME_META_TITLE = "Weekend Trips & Group Tours from Delhi | Tripogram Club";
const HOME_META_DESCRIPTION =
  "Book group tours & weekend trips from Delhi with Tripogram Club. Explore Spiti, Ladakh, Char Dham & more with handpicked itineraries. Join us today!";
const HOME_CANONICAL = canonicalUrl();

const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": "https://tripogramclub.com/#travelagency",
      name: "Tripogram Club",
      legalName: "Tripogram Club OPC Pvt Ltd",
      url: "https://tripogramclub.com/",
      description:
        "Book group tours & weekend trips from Delhi with Tripogram Club. Explore Spiti, Ladakh, Char Dham & more with handpicked itineraries. Join us today!",
      telephone: "+918287876816",
      address: {
        "@type": "PostalAddress",
        streetAddress: "2-A Kundan Mansion, Asaf Ali Rd",
        addressLocality: "New Delhi",
        addressRegion: "Delhi",
        postalCode: "110002",
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      knowsAbout: [
        "Group Tour Packages",
        "Weekend Trips",
        "Domestic Tour Packages",
        "Trekking Adventures",
        "Backpacking Trips",
        "Customized Holiday Packages",
        "Adventure Travel",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://tripogramclub.com/#website",
      url: "https://tripogramclub.com/",
      name: "Tripogram Club",
      publisher: {
        "@id": "https://tripogramclub.com/#travelagency",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://tripogramclub.com/#webpage",
      url: "https://tripogramclub.com/",
      name: "Weekend Trips & Group Tours from Delhi | Tripogram Club",
      isPartOf: {
        "@id": "https://tripogramclub.com/#website",
      },
      about: {
        "@id": "https://tripogramclub.com/#travelagency",
      },
      publisher: {
        "@id": "https://tripogramclub.com/#travelagency",
      },
      inLanguage: "en-IN",
    },
  ],
};

function isCurrentBrandSchema(schema) {
  const raw = schema?.schema || "";
  if (/enlive|enlivetrips/i.test(raw)) return false;
  if (raw.includes("https://tripogramclub.com/#travelagency")) return false;
  return true;
}

const getHomeData = cache(async () => {
  try {
    const data = await getPagewithSection(1);
    return { data };
  } catch (err) {
    console.warn("Failed to fetch home page data:", err.message);
    return { data: null };
  }
});

export async function generateMetadata() {
  const { data } = await getHomeData();

  const metaTitle =
    data?.meta_title && data.meta_title.trim() !== OLD_HOME_META_TITLE
      ? data.meta_title.trim()
      : HOME_META_TITLE;

  const metaDescription =
    data?.meta_description && data.meta_description.trim() !== OLD_HOME_META_DESCRIPTION
      ? data.meta_description.trim()
      : HOME_META_DESCRIPTION;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: data?.meta_keywords || metaDescription,
    alternates: {
      canonical: HOME_CANONICAL,
    },
    openGraph: {
      type: "website",
      url: HOME_CANONICAL,
      title: metaTitle,
      description: metaDescription,
      siteName: "Tripogram Club",
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
    },
  };
}

export default async function Home() {
  const { data } = await getHomeData();
  // console.log("data", data);
  return (
    <>
      <script
        id="home-schema-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_SCHEMA) }}
      />
      {data?.addon_schemas?.filter(isCurrentBrandSchema).map((schema) => (
        <script
          key={schema.id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schema.schema }}
        />
      ))}
      <main className="home-page">
        <Hero />
        <AdvertisementSectionCard />
        <div className="bg-top-center" style={{ backgroundImage: "url(/img/bg/about_bg_1.jpg)" }}>
          <TourCategories />
          <PopularDestination />
        </div>
        <div style={{ backgroundImage: "url(/img/bg/partnership-bg.png)", backgroundSize: "cover", backgroundPosition: "center bottom", backgroundRepeat: "no-repeat" }}>
          <PopularTour />
          <PartnershipSection />
        </div>
        <TestimonialSection />
        <BlogSection />
        <WhyUs />
      </main>
    </>
  );
}

export const revalidate = 60;


