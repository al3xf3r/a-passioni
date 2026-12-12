import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import GalleriaView from "@/components/pages/GalleriaView";

export const metadata: Metadata = {
  alternates: pageAlternates("/galleria", "en"),
  title: "Photo Archive",
  description: "The photographic archive of the A Passioni Association: four decades of the Sacred Representation of the Passion of Christ in Francavilla di Sicilia.",
};

export default function GalleriaPageEN() {
  return <GalleriaView lang="en" />;
}
