import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import InfoUtiliView from "@/components/pages/InfoUtiliView";

export const metadata: Metadata = {
  alternates: pageAlternates("/info-utili", "en"), title: "Useful Info", description: "Where to eat and sleep in Francavilla di Sicilia during the Sacred Representation. Recommended restaurants, bars and accommodation." };

export default function InfoUtiliPageEN() {
  return <InfoUtiliView lang="en" />;
}
