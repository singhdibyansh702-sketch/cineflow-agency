import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cineflow.agency";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "CineFlow | Premium Digital Creative Agency",
  description:
    "CineFlow helps creators and businesses grow through professional video editing, website development, thumbnail design and social media management.",
  keywords: [
    "CineFlow",
    "digital creative agency",
    "video editing",
    "website development",
    "thumbnail design",
    "social media management",
    "luxury minimalist agency",
  ],
  authors: [{ name: "CineFlow" }],
  creator: "CineFlow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "CineFlow",
    title: "CineFlow | Premium Digital Creative Agency",
    description:
      "Your Vision. Our Edit. Video editing, website development, thumbnail design, and social media management for creators and brands.",
    images: [
      {
        url: "/images/hero-studio.svg",
        width: 1200,
        height: 750,
        alt: "CineFlow — Luxury Minimalist Digital Creative Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CineFlow | Premium Digital Creative Agency",
    description:
      "Your Vision. Our Edit. Video editing, website development, thumbnail design, and social media management.",
    images: ["/images/hero-studio.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){document.querySelector('meta[name="color-scheme"]').content=s}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-ink">
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-50 rounded-full bg-ink px-4 py-2 text-sm font-medium text-surface shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
