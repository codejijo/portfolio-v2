import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "../components/SmoothScroll";

const siteUrl = "https://jijojohn.com";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jijo - Freelance Creative Developer",
    template: "%s | Jijo - Freelance Creative Developer",
  },
  description:
    "Empowering creative brands and studios with story-driven, results-focused websites that deliver an edge. Based in Trivandrum, Kerala, India. collaborating with clients worldwide.",
  keywords: [
    "Creative Developer",
    "Freelance Web Developer",
    "Accra Ghana Developer",
    "Next.js Portfolio",
    "React Developer",
    "GSAP Animations",
    "UI/UX Designer",
    "Frontend Engineer",
    "Web Design Studio",
  ],
  authors: [{ name: "Jijo", url: siteUrl }],
  creator: "Jijo",
  publisher: "Jijo",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "Jijo — Freelance Creative Developer",
    description:
      "Empowering creative brands and studios with story-driven, results-focused websites that deliver an edge. Based in Accra, Ghana, collaborating with clients worldwide.",
    url: siteUrl,
    siteName: "Jijo's Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/portrait.png",
        width: 1200,
        height: 630,
        alt: "Jijo — Freelance Creative Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arete — Freelance Creative Developer",
    description:
      "Empowering creative brands and studios with story-driven, results-focused websites that deliver an edge. Based in Accra, Ghana, collaborating with clients worldwide.",
    creator: "@arete",
    images: ["/images/portrait.png"],
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Schema.org Structured Data
  const jsonLdPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Arete",
    jobTitle: "Freelance Creative Developer",
    url: siteUrl,
    sameAs: [
      "https://twitter.com",
      "https://github.com",
      "https://linkedin.com",
      "https://dribbble.com",
      "https://instagram.com",
    ],
    knowsAbout: [
      "Web Development",
      "Web Design",
      "App Design",
      "Next.js",
      "React",
      "GSAP Animations",
      "Tailwind CSS",
      "TypeScript",
      "Search Engine Optimization (SEO)",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Accra",
      addressCountry: "Ghana",
    },
    description:
      "Empowering creative brands and studios with story-driven, results-focused websites that deliver an edge.",
  };

  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Arete — Freelance Creative Developer",
    url: siteUrl,
    author: {
      "@type": "Person",
      name: "Arete",
    },
    description:
      "Story-driven, results-focused websites and web applications built with Next.js, React, and GSAP.",
  };

  return (
    <html lang="en" className="dark h-full antialiased bg-black select-none">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-black text-white font-generalSans">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
