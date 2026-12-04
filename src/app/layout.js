import { Poppins } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import 'swiper/css';

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

// Disable auto CSS injection
config.autoAddCss = false;

import Header from "@/components/Partials/Header";
import Footer from "@/components/Partials/Footer";
import LeadPopup from "@/components/HelpingCompnents/LeadPopup";
import { getPagewithSection } from "@/services/pageSection";
import { tripsWithPackagecount } from "@/services/tripsApi";
import { SITE_URL, canonicalUrl } from "@/utils/siteUrl";

const siteUrl = SITE_URL;

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";



// ✅ Poppins font
const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});



export const viewport = {
  themeColor: "#ffffff",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Group Trips from Delhi & Weekend Tours Packages | Tripogram Club",
  description:
    "Join affordable group trips from Delhi with Tripogram Club. Explore weekend and adventure trips, countrywide tour packages for solo travellers, friends, families.",
  authors: [{ name: "Tripogram" }],
  keywords: [
    "Travel",
    "Tour Booking",
    "Tripogram",
    "Travel Agency",
    "Holiday Booking"
  ],
  robots: "index, follow",

  // 🔹 Open Graph (Facebook, LinkedIn, WhatsApp, etc.)
  openGraph: {
    title: "Group Trips from Delhi & Weekend Tours Packages | Tripogram Club",
    description:
      "Join affordable group trips from Delhi with Tripogram Club. Explore weekend and adventure trips, countrywide tour packages for solo travellers, friends, families.",
    url: canonicalUrl(),
    siteName: "Tripogram",
    images: [
      {
        url: "/tripogramLogo.png",
        width: 1200,
        height: 630,
        alt: "Tripogram",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // 🔹 Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Group Trips from Delhi & Weekend Tours Packages | Tripogram Club",
    description:
      "Join affordable group trips from Delhi with Tripogram Club. Explore weekend and adventure trips, countrywide tour packages for solo travellers, friends, families.",
    creator: "@yourtwitterhandle",
    images: ["/tripogramLogo.png"],
  },

  // 🔹 Favicons
  icons: {
    icon: [
      { url: "/tripogramIcon.jpg", sizes: "16x16", type: "image/jpeg" },
      { url: "/tripogramIcon.jpg", sizes: "32x32", type: "image/jpeg" },
      { url: "/tripogramIcon.jpg", sizes: "96x96", type: "image/jpeg" },
    ],
    apple: [
      { url: "/tripogramIcon.jpg", sizes: "57x57" },
      { url: "/tripogramIcon.jpg", sizes: "60x60" },
      { url: "/tripogramIcon.jpg", sizes: "72x72" },
      { url: "/tripogramIcon.jpg", sizes: "76x76" },
      { url: "/tripogramIcon.jpg", sizes: "114x114" },
      { url: "/tripogramIcon.jpg", sizes: "120x120" },
      { url: "/tripogramIcon.jpg", sizes: "144x144" },
      { url: "/tripogramIcon.jpg", sizes: "152x152" },
      { url: "/tripogramIcon.jpg", sizes: "180x180" },
    ],
    other: [
      { rel: "msapplication-TileImage", url: "/tripogramIcon.jpg" },
    ],
  },
};

export default async function RootLayout({ children }) {
  const [page6Res, tripsRes] = await Promise.allSettled([
    getPagewithSection(6),
    tripsWithPackagecount(),
  ]);
  const layoutPage6 = page6Res.status === "fulfilled" ? page6Res.value : null;
  const layoutFooter =
    layoutPage6?.sections?.find((s) => s.section_key === "footer") || null;
  const layoutTrips =
    tripsRes.status === "fulfilled" && Array.isArray(tripsRes.value)
      ? tripsRes.value
      : [];

  return (
    <html lang="en" className={`${poppins.variable}`}>
      <head>
        <meta
          name="google-site-verification"
          content="yUkU1p85sicyWJYD5tnM26d1Bj1JONhT0gzy3Rnwc0o"
        />
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WRGSRX8P"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body>
        <Header mainpage={layoutPage6} tripsWithcount={layoutTrips} />
        {children}
        <Footer initialFooter={layoutFooter} initialTripsWithcount={layoutTrips} />
        <LeadPopup />
      </body>
    </html>
  );
}
