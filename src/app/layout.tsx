import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "../components/SmoothScroll";

export const metadata: Metadata = {
  title: "Arete — Freelance Creative Developer",
  description:
    "Empowering creative brands and studios with story-driven, results-focused websites that deliver an edge. Based in Accra, Ghana, collaborating with clients worldwide.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased bg-black select-none">
      <body className="min-h-full flex flex-col bg-black text-white font-generalSans">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

