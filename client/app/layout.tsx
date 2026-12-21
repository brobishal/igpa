// import type { Metadata } from "next";
// import { Noto_Sans, Noto_Sans_Devanagari, Noto_Serif, Noto_Serif_Devanagari } from "next/font/google";
// import { Footer } from "@/components/site/footer";
// import { Header } from "@/components/site/header";
// import { PageMotion } from "@/components/site/page-motion";
// import { SmoothScroll } from "@/components/site/smooth-scroll";
// import { SITE } from "@/content/site";
// import "./globals.css";

// const sans = Noto_Sans({ variable: "--font-noto-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
// const serif = Noto_Serif({ variable: "--font-noto-serif", subsets: ["latin"], weight: ["400", "600", "700"] });
// const sansNe = Noto_Sans_Devanagari({ variable: "--font-noto-sans-ne", subsets: ["devanagari"], weight: ["400", "600"], preload: false });
// const serifNe = Noto_Serif_Devanagari({ variable: "--font-noto-serif-ne", subsets: ["devanagari"], weight: ["400", "600"], preload: false });

// export const metadata: Metadata = {
//   metadataBase: new URL(SITE.url),
//   title: { default: `${SITE.name}, Kathmandu`, template: `%s — ${SITE.name}` },
//   description: SITE.description,
//   openGraph: { siteName: SITE.name, type: "website" },
// };

// const organisation = {
//   "@context": "https://schema.org",
//   "@type": "Organization",
//   name: SITE.name,
//   url: SITE.url,
//   logo: `${SITE.url}/brand/logo.png`,
//   email: SITE.email,
//   address: { "@type": "PostalAddress", streetAddress: "Lainchaur", addressLocality: "Kathmandu", addressCountry: "NP" },
// };

// export default function RootLayout({ children }: LayoutProps<"/">) {
//   return (
//     <html lang="en" className={`${sans.variable} ${serif.variable} ${sansNe.variable} ${serifNe.variable} antialiased`}>
//       <body className="flex min-h-svh flex-col">
//         <a href="#main" className="sr-only z-50 rounded-md bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
//         <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
//         <Header />
//         <main id="main" className="flex-1">{children}</main>
//         <Footer />
//         <PageMotion />
//         <SmoothScroll />
//       </body>
//     </html>
//   );
// }



import type { Metadata } from "next";
import {
  DM_Sans,
  Noto_Sans_Devanagari,
} from "next/font/google";
import localFont from "next/font/local";

import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { PageMotion } from "@/components/site/page-motion";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { SITE } from "@/content/site";

import "./globals.css";

// English body and navigation
const sans = DM_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  display: "swap",
});

// English headings and hero
const display = localFont({
  variable: "--font-display-src",
  src: [
    { path: "./fonts/Captura-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/Captura-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Captura-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/Captura-Heavy.ttf", weight: "800", style: "normal" },
    { path: "./fonts/Captura-Black.ttf", weight: "900", style: "normal" },
  ],
  display: "swap",
});

// Nepali body
const sansNe = Noto_Sans_Devanagari({
  variable: "--font-noto-sans-ne",
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}, Kathmandu`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  alternates: { canonical: "./" },
  openGraph: {
    siteName: SITE.name,
    type: "website",
  },
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/brand/logo.png`,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lainchaur",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${sansNe.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organisation),
          }}
        />

        <Header />

        <main id="main" className="flex-1">
          {children}
        </main>

        <Footer />
        <PageMotion />
        <SmoothScroll />
      </body>
    </html>
  );
}
