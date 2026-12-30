import type { Metadata } from "next";
import Lost from "@/components/lost";

export const metadata: Metadata = { title: "Page not found | Dhruvil Dhamecha", robots: { index: false } };

export default function NotFound() {
  return <Lost />;
}
