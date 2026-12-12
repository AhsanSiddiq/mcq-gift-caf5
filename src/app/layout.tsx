import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/ThemeProvider";
import CommandMenu from "@/components/CommandMenu";
import { AdsLoader } from "@/components/AdSlot";
import BodyThemeSync from "@/components/BodyThemeSync";
import { BODY_THEME_SCRIPT } from "@/lib/bodyTheme";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const BASE_URL = "https://www.thecahub.com";

export const viewport: Viewport = {
  themeColor: "#3DB371",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  verification: { other: { "ezoic-site-verification": "CHozLdmUye1zEdElWn1AuccIhhd0Fe" } },

  title: {
    default: "The CA Hub – Free CA MCQs & Past Papers: CA India, CA Pakistan, ACCA, ICAEW",
    template: "%s – The CA Hub",
  },
  description:
    "Free chapter-wise MCQs with explanations, mock exams and past paper analysis for ICAI CA Foundation and Inter, ICAP PRC and CAF, ACCA and ICAEW. Built by ICAP's first six-paper CFAP Gold Medalist.",

  keywords: [
    "ICAP MCQ practice",
    "CA Foundation MCQs",
    "CA Inter MCQs",
    "ICAI MCQ practice",
    "CA MCQ",
    "PRC MCQs",
    "CAF MCQs",
    "CA induction CV",
    "ICAP scheme 2025",
    "ICAP scheme 2021",
    "chartered accountancy Pakistan",
    "CA Pakistan",
    "ICAP audit internship CV",
    "Big 4 CV Pakistan",
    "CAF-5 management accounting MCQ",
    "ICAP gold medalist",
    "Muhammad Ahsan Siddiq",
    "free CA study resources",
    "ICAP past papers",
    "CFAP strategy",
  ],

  authors: [{ name: "Muhammad Ahsan Siddiq", url: BASE_URL }],
  creator: "Muhammad Ahsan Siddiq",
  publisher: "The CA Hub",

  openGraph: {
    type: "website",
    locale: "en_GB",
    url: BASE_URL,
    siteName: "The CA Hub",
    title: "The CA Hub – Free CA MCQs & Past Papers: CA India, CA Pakistan, ACCA, ICAEW",
    description:
      "Free chapter-wise MCQs, mock exams and past paper analysis for CA Foundation, CA Inter, ICAP CAF, ACCA and ICAEW students.",
    images: [
      {
        url: "/CAHub.png",
        width: 1200,
        height: 630,
        alt: "The CA Hub – free practice for CA, ACCA and ICAEW students",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "The CA Hub – Free CA MCQs & Past Papers: CA India, CA Pakistan, ACCA, ICAEW",
    description:
      "Free chapter-wise MCQs, mock exams and past paper analysis for CA Foundation, CA Inter, ICAP CAF, ACCA and ICAEW students.",
    images: ["/CAHub.png"],
    creator: "@ahsansiddiq",
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png",    type: "image/png", sizes: "32x32" },
      { url: "/icon-512.png",type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },

  manifest: "/site.webmanifest",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },


  category: "education",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-theme="dark" suppressHydrationWarning>
      <head>
        {/* Qualification accent colour (data-body) before first paint */}
        <script dangerouslySetInnerHTML={{ __html: BODY_THEME_SCRIPT }} />
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* AdSense site ownership (lets Google verify the site even though the ad script loads client-side) */}
        <meta name="google-adsense-account" content="ca-pub-1174752834339259" />

        {/* Google Analytics (AdSense is loaded by <AdsLoader /> for non-Pro visitors only) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-N3ENZXNP07" />
        <script dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-N3ENZXNP07');
        `}} />

        {/* Microsoft Clarity */}
        <script type="text/javascript" dangerouslySetInnerHTML={{ __html: `
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "w022n0zrgb");
        `}} />

        {/* Structured Data – Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "The CA Hub",
              url: BASE_URL,
              logo: `${BASE_URL}/CAHub.png`,
              description:
                "Free ICAP MCQ practice, CA induction CV builder, and CA study roadmap for Pakistani CA students.",
              founder: {
                "@type": "Person",
                name: "Muhammad Ahsan Siddiq",
                jobTitle: "Chartered Accountant (ICAP), ACCA Member, CFAP Gold Medalist",
                url: BASE_URL,
              },
              sameAs: [
                "https://www.thecahub.com",
              ],
            }),
          }}
        />

        {/* Structured Data – WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "The CA Hub",
              url: BASE_URL,
              description:
                "Free ICAP MCQ practice, CA induction CV builder, and CA roadmap for CA students in Pakistan.",
            }),
          }}
        />
      </head>
      <body
        className={cn(
          inter.variable,
          spaceGrotesk.variable,
          playfair.variable,
          "min-h-screen antialiased flex flex-col overflow-x-hidden"
        )}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <AdsLoader />
          <CommandMenu />
          <BodyThemeSync />
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
