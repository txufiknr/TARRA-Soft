import type { Metadata } from "next";
import ImmersiveHome from "@/components/immersive-home";

export const metadata: Metadata = {
  title: "Engineering What's Next",
  description: "An independent technology studio building intelligent software, AI-powered products, and digital infrastructure.",
};

export default function HomePage() {
  return <ImmersiveHome />;
}
