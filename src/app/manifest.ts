import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arete — Freelance Creative Developer",
    short_name: "Arete",
    description:
      "Empowering creative brands and studios with story-driven, results-focused websites that deliver an edge. Based in Accra, Ghana.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
