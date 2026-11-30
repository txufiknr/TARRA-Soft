import type { Metadata } from "next";
import AfterimageHome from "@/components/afterimage-home";

export const metadata: Metadata = {
  title: "Afterimage — Alternate Brand Direction",
  description: "An alternate editorial direction for TARRA Soft: warm, precise, and radically typographic.",
  robots: { index: false, follow: false },
};

export default function AfterimageConceptPage() {
  return <AfterimageHome />;
}
