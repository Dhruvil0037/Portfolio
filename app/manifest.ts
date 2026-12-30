import type { MetadataRoute } from "next";
import { person } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${person.name}, ${person.role}`,
    short_name: "Dhruvil",
    start_url: "/",
    display: "browser",
    background_color: "#f6f5fd",
    theme_color: "#503ef0",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
